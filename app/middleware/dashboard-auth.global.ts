import { supabase } from '~/composables/useSupabase'

/**
 * Protege rotas administrativas e painéis autenticados no navegador.
 * Nunca bloqueia páginas públicas ou documentos jurídicos.
 */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return

  const path = to.path
  const isCampanhaDashboard = path === '/campanha/dashboard' || path.startsWith('/campanha/dashboard/')
  const isUserDashboard = path === '/dashboard' || path.startsWith('/dashboard/')

  if (!isCampanhaDashboard && !isUserDashboard) return

  const { data: { session } } = await supabase.auth.getSession()

  if (isCampanhaDashboard) {
    if (!session?.access_token) {
      return navigateTo('/prospeccao/login?redirect=/campanha/dashboard')
    }
    try {
      const { member } = await $fetch<{ member: boolean }>('/api/prospecting/auth', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      if (!member) {
        return navigateTo('/prospeccao/login?redirect=/campanha/dashboard')
      }
    } catch {
      return navigateTo('/prospeccao/login?redirect=/campanha/dashboard')
    }
    return
  }

  if (isUserDashboard && !session?.access_token) {
    return navigateTo('/login')
  }
})
