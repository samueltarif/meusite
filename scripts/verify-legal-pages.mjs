import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:3000'

const legalRoutes = [
  { path: '/termos-de-uso', h1: 'Termos de Uso' },
  { path: '/politica-de-privacidade', h1: 'Política de Privacidade' },
  { path: '/exclusao-de-dados', h1: 'Exclusão de Dados' },
]

for (const item of legalRoutes) {
  const res = await fetch(`${base}${item.path}`)
  assert.equal(res.status, 200, `Expected HTTP 200 on ${item.path}`)
  const html = await res.text()

  assert.equal((html.match(/<h1\b/g) || []).length, 1, `Expected single H1 on ${item.path}`)
  assert.ok(html.includes(item.h1), `Missing heading text on ${item.path}`)
  assert.ok(html.includes(`href="https://www.avyro.com.br${item.path}"`), `Missing canonical on ${item.path}`)
  assert.ok(!html.includes('name="robots" content="noindex'), `Unexpected noindex on ${item.path}`)
  assert.ok(html.includes('z0y9ky79tm'), `Missing Microsoft Clarity on ${item.path}`)

  for (const token of [
    'Avyro Growth Company',
    '63.224.466 RAQUEL BARRETOS TARIF',
    '63.224.466/0001-90',
    'São Paulo – SP',
    'samuel.tarif@gmail.com',
    '(11) 95137-2631',
    '09 de dezembro de 2026',
  ]) {
    assert.ok(html.includes(token), `Missing "${token}" on ${item.path}`)
  }
  assert.ok(!html.includes('66.818.617/0001-27'), `Legacy CNPJ still present on ${item.path}`)

  for (const secret of ['SUPABASE_SERVICE_ROLE_KEY', 'STRIPE_SECRET_KEY', 'R2_SECRET_ACCESS_KEY']) {
    assert.ok(!html.includes(secret), `Secret identifier exposed on ${item.path}`)
  }

  for (const route of legalRoutes) {
    assert.ok(html.includes(`href="${route.path}"`), `Missing cross-link ${route.path} on ${item.path}`)
  }
}

const privRes = await fetch(`${base}/politica-de-privacidade`)
const privHtml = await privRes.text()
assert.ok(!privHtml.includes('processados de forma segura e tokenizada via parceiros homologados (Stripe e Mercado Pago)'), 'Old Mercado Pago claim still present')
assert.ok(privHtml.includes('Microsoft Clarity'), 'Privacy policy must disclose Microsoft Clarity')

const redirectRes = await fetch(`${base}/termos-de-servico`, { redirect: 'manual' })
assert.equal(redirectRes.status, 301, 'Expected 301 redirect from /termos-de-servico')
assert.ok((redirectRes.headers.get('location') || '').endsWith('/termos-de-uso'), 'Expected redirect location /termos-de-uso')

for (const publicPath of ['/', '/criacao-de-sites', '/modelos-site', '/login', '/register']) {
  const res = await fetch(`${base}${publicPath}`)
  assert.equal(res.status, 200, `Expected HTTP 200 on ${publicPath}`)
  const html = await res.text()
  for (const route of legalRoutes) {
    assert.ok(html.includes(`href="${route.path}"`), `Missing legal link ${route.path} on ${publicPath}`)
  }
  assert.ok(!html.includes('66.818.617/0001-27'), `Legacy CNPJ still present on ${publicPath}`)
}

for (const campPath of [
  '/campanha/telas-mosquiteiras',
  '/campanha/telas-mosquiteiras/politica-de-privacidade',
  '/campanha/telas-mosquiteiras/termos-de-servico',
  '/campanha/telas-mosquiteiras-antiga',
]) {
  const res = await fetch(`${base}${campPath}`)
  assert.equal(res.status, 404, `Expected HTTP 404 on discontinued route ${campPath}`)
}

const dashRes = await fetch(`${base}/campanha/dashboard`)
assert.equal(dashRes.status, 200, 'Expected HTTP 200 shell on /campanha/dashboard')
const leadsUnauthRes = await fetch(`${base}/api/campanha/leads`)
assert.equal(leadsUnauthRes.status, 401, 'Expected HTTP 401 on unauthenticated /api/campanha/leads')

const sitemapRes = await fetch(`${base}/sitemap.xml`)
assert.equal(sitemapRes.status, 200, 'Expected HTTP 200 on /sitemap.xml')
const sitemapXml = await sitemapRes.text()
assert.ok(!sitemapXml.includes('/campanha/'), 'Sitemap must not include /campanha/ routes')

const termsHtml = await (await fetch(`${base}/termos-de-uso`)).text()
for (const phrase of ['WhatsApp Business Cloud API', 'Embedded Signup', 'Tech Provider', 'Meta App Review']) {
  assert.ok(termsHtml.includes(phrase) || privHtml.includes(phrase), `Missing Meta/WhatsApp provision: ${phrase}`)
}
assert.ok(!termsHtml.includes('Telas Mosquiteiras GMK'), 'Obsolete GMK mention still in /termos-de-uso')
assert.ok(!privHtml.includes('GMK Telas Mosquiteiras') && !privHtml.includes('Campanha GMK'), 'Obsolete GMK mention still in /politica-de-privacidade')

const lineLimits = [
  ['app/types/legal.ts', 200],
  ['app/constants/legal/company.ts', 200],
  ['app/composables/useLegalSeo.ts', 200],
  ['app/constants/legal/termsPart1.ts', 200],
  ['app/constants/legal/termsPart2.ts', 200],
  ['app/constants/legal/termsPart3.ts', 200],
  ['app/constants/legal/terms.ts', 200],
  ['app/constants/legal/privacyPart1.ts', 200],
  ['app/constants/legal/privacyPart2.ts', 200],
  ['app/constants/legal/privacyPart3.ts', 200],
  ['app/constants/legal/privacy.ts', 200],
  ['app/constants/legal/dataDeletionPart1.ts', 200],
  ['app/constants/legal/dataDeletionPart2.ts', 200],
  ['app/constants/legal/dataDeletion.ts', 200],
  ['app/components/legal/LegalTableOfContents.vue', 500],
  ['app/components/legal/LegalSectionCard.vue', 500],
  ['app/components/legal/LegalContactCard.vue', 500],
  ['app/components/legal/LegalDocumentLayout.vue', 500],
  ['app/pages/termos-de-uso.vue', 500],
  ['app/pages/politica-de-privacidade.vue', 500],
  ['app/pages/exclusao-de-dados.vue', 500],
  ['app/pages/termos-de-servico.vue', 500],
  ['app/components/campaign/Footer.vue', 500],
  ['app/components/layout/LayoutFooter.vue', 500],
  ['app/pages/register.vue', 500],
  ['app/pages/login.vue', 500],
  ['app/components/sections/SectionLeadForm.vue', 500],
  ['app/pages/index.vue', 500],
  ['app/pages/campanha/dashboard.vue', 500],
  ['app/pages/dashboard/analytics.vue', 500],
  ['app/pages/prospeccao/login.vue', 500],
  ['app/middleware/dashboard-auth.global.ts', 200],
  ['server/utils/admin-auth.ts', 200],
  ['server/utils/meta-signature.ts', 200],
  ['server/utils/analytics-helpers.ts', 200],
  ['server/api/campanha/leads.ts', 200],
  ['server/api/campanha/leads/[id].ts', 200],
  ['server/api/instagram/auto-replies.post.ts', 200],
  ['server/api/instagram/human-reply.post.ts', 200],
  ['server/api/instagram/disconnect.post.ts', 200],
  ['server/api/instagram/events.get.ts', 200],
  ['server/api/instagram/webhook.ts', 200],
  ['server/utils/instagram-oauth.ts', 200],
  ['server/api/instagram/callback.get.ts', 200],
  ['server/api/analytics/overview.get.ts', 200],
  ['server/api/stripe/webhook.post.ts', 200],
  ['nuxt.config.ts', 200],
]

for (const [file, maxLines] of lineLimits) {
  const content = await readFile(file, 'utf8')
  const count = content.split(/\r?\n/).length
  assert.ok(count <= maxLines, `${file} has ${count} lines (max ${maxLines})`)
}

console.log('Legal pages, redirect, Clarity presence, footer links, and line-count checks passed.')
