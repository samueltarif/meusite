import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import dotenv from 'dotenv'
import { createClient } from '@supabase/supabase-js'

dotenv.config()

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:3000'
const supabaseUrl = process.env.SUPABASE_URL || 'https://mwrtluebbiyrmjrqwhut.supabase.co'
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''
const anonKey = process.env.SUPABASE_ANON_KEY
  || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im13cnRsdWViYml5cm1qcnF3aHV0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUwNzk3MjcsImV4cCI6MjEwMDY1NTcyN30.EV4I4bd00ecgiTutVkhj1CwdO0mHrTv0--sgwVv6Muo'

const sampleId = '00000000-0000-0000-0000-000000000099'
const protectedCases = [
  ['GET', '/api/campanha/leads'],
  ['POST', '/api/campanha/leads', { name: 'Teste Sec', phone: '11999999999' }],
  ['GET', `/api/campanha/leads/${sampleId}`],
  ['PATCH', `/api/campanha/leads/${sampleId}`, { status: 'contato' }],
  ['DELETE', `/api/campanha/leads/${sampleId}`],
  ['GET', '/api/instagram/account'],
  ['GET', '/api/instagram/events'],
  ['GET', '/api/instagram/auto-replies'],
  ['POST', '/api/instagram/auto-replies', { keyword: 'oi', response_message: 'ola' }],
  ['POST', '/api/instagram/disconnect'],
  ['POST', '/api/instagram/human-reply', { event_id: sampleId, reply_text: 'oi' }],
  ['POST', '/api/instagram/test-lead'],
  ['GET', '/api/instagram/connect'],
  ['GET', '/api/prospecting/auth'],
  ['GET', '/api/prospecting/leads'],
  ['GET', '/api/prospecting/settings'],
  ['GET', `/api/analytics/overview?userId=${sampleId}`],
]

async function req(method, path, token, body) {
  const headers = {}
  if (token) headers.Authorization = `Bearer ${token}`
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  return fetch(`${base}${path}`, {
    method,
    headers,
    redirect: 'manual',
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
}

// 1. Perfil: Sem autenticação & Sessão inválida
for (const [label, token] of [['unauthenticated', null], ['invalid_session', 'invalid.jwt.token']]) {
  for (const [method, path, body] of protectedCases) {
    const res = await req(method, path, token, body)
    assert.equal(res.status, 401, `${label}: ${method} ${path} expected 401, got ${res.status}`)
  }
}

const igWebhookRes = await req('POST', '/api/instagram/webhook', null, { object: 'instagram', entry: [] })
assert.equal(igWebhookRes.status, 401, 'POST /api/instagram/webhook without signature must return 401')

const stripeWebhookRes = await req('POST', '/api/stripe/webhook', null, { type: 'checkout.session.completed' })
assert.ok([400, 500].includes(stripeWebhookRes.status), `Stripe webhook without signature expected 400/500, got ${stripeWebhookRes.status}`)

for (const legalPath of ['/termos-de-uso', '/politica-de-privacidade', '/exclusao-de-dados']) {
  const res = await fetch(`${base}${legalPath}`)
  assert.equal(res.status, 200, `Legal page ${legalPath} must remain public HTTP 200`)
}
console.log('PASS [Profiles 1 & 2]: Unauthenticated, invalid session, webhook sigs, and public legal routes.')

const adminClient = serviceKey ? createClient(supabaseUrl, serviceKey) : null
const anonClient = createClient(supabaseUrl, anonKey)

// 3. Auditoria RLS anônima direta no Supabase PostgREST (apenas HEAD/count, zero leitura de registros)
const rlsTables = [
  'campanha_gmk_leads',
  'prospecting_leads',
  'prospecting_interactions',
  'prospecting_settings',
  'prospecting_members',
  'instagram_accounts',
  'instagram_webhook_events',
  'instagram_auto_replies',
  'page_views',
  'link_clicks',
]
const strictDeniedTables = new Set([
  'campanha_gmk_leads',
  'prospecting_leads',
  'prospecting_interactions',
  'prospecting_settings',
  'prospecting_members',
  'page_views',
  'link_clicks',
])
const rlsReport = []
for (const tbl of rlsTables) {
  const a = await anonClient.from(tbl).select('*', { count: 'exact', head: true })
  if (strictDeniedTables.has(tbl)) {
    assert.equal(a.status, 401, `Supabase anon RLS check: ${tbl} expected 401, got ${a.status}`)
  } else {
    assert.ok(a.status === 401 || (a.status === 200 && (a.count ?? 0) === 0), `Supabase anon RLS check: ${tbl} exposed rows (${a.status}/${a.count})`)
  }
  rlsReport.push({ table: tbl, anonStatus: a.status, anonCount: a.count ?? null })
}

if (!adminClient) {
  console.log('RLS_AUDIT_ANON=' + JSON.stringify(rlsReport))
  console.log('SKIP [Profiles 3 & 4]: SUPABASE_SERVICE_ROLE_KEY not configured locally.')
  process.exit(0)
}

const tempEmail = `sec_audit_${randomUUID().slice(0, 8)}@avyro.internal`
const tempPassword = `Sec!${randomUUID()}9a`
let tempUserId = null

try {
  const { data: created, error: createErr } = await adminClient.auth.admin.createUser({
    email: tempEmail,
    password: tempPassword,
    email_confirm: true,
  })
  assert.ok(!createErr && created.user?.id, `Failed to create ephemeral test user: ${createErr?.message}`)
  tempUserId = created.user.id

  const { data: signedIn, error: signErr } = await anonClient.auth.signInWithPassword({
    email: tempEmail,
    password: tempPassword,
  })
  assert.ok(!signErr && signedIn.session?.access_token, `Failed to sign in ephemeral user: ${signErr?.message}`)
  const userToken = signedIn.session.access_token

  // 2. Perfil: Usuário comum autenticado
  for (const [method, path, body] of [
    ['GET', '/api/campanha/leads'],
    ['POST', '/api/campanha/leads', { name: 'Teste Sec', phone: '11999999999' }],
    ['GET', `/api/campanha/leads/${sampleId}`],
    ['PATCH', `/api/campanha/leads/${sampleId}`, { status: 'contato' }],
    ['DELETE', `/api/campanha/leads/${sampleId}`],
    ['GET', '/api/prospecting/leads'],
    ['GET', '/api/prospecting/settings'],
    ['GET', `/api/analytics/overview?userId=${sampleId}`],
    ['POST', '/api/instagram/auto-replies', { keyword: 'oi', response_message: 'x', instagram_account_id: 'foreign_ig_999' }],
  ]) {
    const res = await req(method, path, userToken, body)
    assert.equal(res.status, 403, `common_user: ${method} ${path} expected 403, got ${res.status}`)
  }

  const pAuthUser = await req('GET', '/api/prospecting/auth', userToken)
  assert.equal(pAuthUser.status, 200)
  assert.equal((await pAuthUser.json()).member, false, 'common_user must have member: false')

  const igAcc = await req('GET', '/api/instagram/account', userToken)
  assert.equal(igAcc.status, 200)
  assert.equal((await igAcc.json()).account, null, 'common_user must see account: null')

  const igEv = await req('GET', '/api/instagram/events', userToken)
  assert.equal(igEv.status, 200)
  assert.deepEqual((await igEv.json()).events, [], 'common_user must see events: []')
  console.log('PASS [Profile 3]: Common authenticated user isolated (403 on admin/IDOR, isolated IG).')

  // 3. Perfil: Administrador autorizado (inserção temporária em prospecting_members)
  const { error: memErr } = await adminClient.from('prospecting_members').insert({ user_id: tempUserId })
  assert.ok(!memErr, `Failed to grant temporary admin membership: ${memErr?.message}`)

  const adminAuth = await req('GET', '/api/prospecting/auth', userToken)
  assert.equal(adminAuth.status, 200)
  assert.equal((await adminAuth.json()).member, true)

  const adminLeads = await req('GET', '/api/campanha/leads', userToken)
  assert.equal(adminLeads.status, 200, `admin_user: GET /api/campanha/leads expected 200, got ${adminLeads.status}`)

  const adminSettings = await req('GET', '/api/prospecting/settings', userToken)
  assert.equal(adminSettings.status, 200)
  console.log('PASS [Profile 4]: Authorized admin allowed (200 on campanha/leads and prospecting).')

  const userClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: `Bearer ${userToken}` } },
  })
  for (const row of rlsReport) {
    const u = await userClient.from(row.table).select('*', { count: 'exact', head: true })
    row.userStatus = u.status
    row.userCount = u.count ?? null
  }
  console.log('RLS_AUDIT_SUMMARY=' + JSON.stringify(rlsReport))
} finally {
  if (tempUserId) {
    await adminClient.from('prospecting_members').delete().eq('user_id', tempUserId)
    await adminClient.auth.admin.deleteUser(tempUserId)
  }
}
