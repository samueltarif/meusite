import { verifyMetaWebhookSignature } from '../../utils/meta-signature'

export default defineEventHandler(async (event) => {
  const method = getMethod(event)

  // ─── 1. VERIFICAÇÃO DO WEBHOOK META (GET) ──────────────────────────────
  // O GET de verificação deve ser 100% leve, isolado e sem dependência de banco ou Supabase
  if (method === 'GET') {
    const query = getQuery(event)

    const mode = (query['hub.mode'] || query.mode) as string
    const verifyToken = (query['hub.verify_token'] || query.verify_token) as string
    const challenge = (query['hub.challenge'] || query.challenge) as string

    // Ler token configurado no ambiente de forma segura
    const config = useRuntimeConfig()
    const expectedToken = process.env.INSTAGRAM_WEBHOOK_VERIFY_TOKEN || config.instagramWebhookVerifyToken || 'avyro_instagram_webhook_2026'

    // Validação estrita do token e modo 'subscribe'
    if (mode === 'subscribe' && verifyToken === expectedToken) {
      setResponseHeader(event, 'content-type', 'text/plain')
      return challenge
    }

    console.warn('[Instagram Webhook GET Error] Token de verificação incorreto ou modo inválido.')
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden: Invalid verify token'
    })
  }

  // ─── 2. RECEBIMENTO E GRAVAÇÃO DE EVENTOS (POST) ──────────────────────
  if (method === 'POST') {
    const config = useRuntimeConfig()
    const appSecret = config.instagramAppSecret || process.env.INSTAGRAM_APP_SECRET || ''
    const signatureHeader = getRequestHeader(event, 'x-hub-signature-256') || ''
    const rawBody = await readRawBody(event, 'utf-8').catch(() => '') || ''

    if (!verifyMetaWebhookSignature(rawBody, signatureHeader, appSecret)) {
      console.warn('[Instagram Webhook POST Security] Assinatura X-Hub-Signature-256 ausente ou inválida.')
      throw createError({
        statusCode: 401,
        statusMessage: 'Assinatura do webhook ausente ou inválida.'
      })
    }

    try {
      let body: any = null
      try {
        body = JSON.parse(rawBody)
      } catch {
        return {
          received: true,
          saved: false,
          error: 'Invalid JSON body'
        }
      }

      if (!body || typeof body !== 'object') {
        return {
          received: true,
          saved: false,
          error: 'Invalid JSON body'
        }
      }

      // Processar e salvar na tabela `instagram_webhook_events` no Supabase (sem logar payload bruto)
      const processResult = await processIncomingInstagramWebhook(body)

      return {
        received: true,
        saved: processResult?.saved ?? false,
        event_id: processResult?.event_id || null,
        error: processResult?.error || null
      }
    } catch (err: any) {
      console.error('[Instagram Webhook POST Exception]:', err?.message || err)
      return {
        received: true,
        saved: false,
        error: err?.message || 'Erro interno ao processar webhook'
      }
    }
  }

  throw createError({
    statusCode: 405,
    statusMessage: 'Method Not Allowed'
  })
})
