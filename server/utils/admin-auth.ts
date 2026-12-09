import { createClient } from '@supabase/supabase-js'
import { getAuthenticatedUser } from './auth'

/**
 * Exige sessão válida no Supabase Auth e filiação na tabela `prospecting_members`
 * (administradores/operadores autorizados). Retorna 401 sem sessão válida ou 403 se usuário comum.
 */
export async function requireAdminUser(event: any) {
  const user = await getAuthenticatedUser(event)

  const supabaseUrl = process.env.SUPABASE_URL || 'https://mwrtluebbiyrmjrqwhut.supabase.co'
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

  if (!supabaseServiceKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Configuração de autenticação administrativa indisponível.',
    })
  }

  const admin = createClient(supabaseUrl, supabaseServiceKey)
  const { data: member, error } = await admin
    .from('prospecting_members')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle()

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Erro ao verificar permissão administrativa.',
    })
  }

  if (!member) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Acesso restrito a administradores autorizados.',
    })
  }

  return user
}
