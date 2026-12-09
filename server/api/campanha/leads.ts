import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { requireAdminUser } from '../../utils/admin-auth'

/**
 * GET  /api/campanha/leads  -> lista os leads (somente administrador autenticado)
 * POST /api/campanha/leads  -> grava um novo lead (somente administrador autenticado)
 */
export default defineEventHandler(async (event) => {
  await requireAdminUser(event)

  if (event.method === 'GET') {
    setResponseHeader(event, 'Cache-Control', 'no-store')
    return { leads: await listLeads() }
  }

  if (event.method === 'POST') {
    assertLeadRateLimit(event)
    const body = await readBody(event).catch(() => null)
    const parsed = createLeadSchema.safeParse(body)
    if (!parsed.success) {
      throw createError({ statusCode: 400, statusMessage: 'Dados inválidos. Confira os campos e tente novamente.' })
    }
    // Honeypot preenchido = robô. Responde "ok" sem gravar.
    if (parsed.data.website) return { ok: true }

    const phone = normalizeBrPhone(parsed.data.phone)
    if (!phone) {
      throw createError({ statusCode: 400, statusMessage: 'WhatsApp inválido. Informe DDD + número.' })
    }

    const lead = await createLead(parsed.data, phone)
    setResponseStatus(event, 201)
    return { ok: true, id: lead.id }
  }

  throw createError({ statusCode: 405, statusMessage: 'Método não permitido' })
})
