import { createClient } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  // 1. Autenticar usuário server-side
  const user = await getAuthenticatedUser(event)

  const supabaseUrl = process.env.SUPABASE_URL || 'https://mwrtluebbiyrmjrqwhut.supabase.co'
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''
  const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

  // 2. Desativar conta e limpar token armazenado mantendo histórico de eventos
  const { error } = await supabaseAdmin
    .from('instagram_accounts')
    .update({
      is_active: false,
      connection_status: 'disconnected',
      access_token: null,
      token_expires_at: null,
      updated_at: new Date().toISOString()
    })
    .eq('user_id', user.id)

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Erro ao desconectar conta do Instagram: ' + error.message
    })
  }

  console.log(`[Instagram Disconnect]: Conta do usuário ${user.id} foi desconectada com sucesso.`)

  return {
    success: true,
    message: 'Conta do Instagram desconectada com sucesso.'
  }
})
