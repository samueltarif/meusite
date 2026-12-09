import { createClient } from '@supabase/supabase-js'
import { getAuthenticatedUser } from '../../utils/auth'
import { classifyAnalyticsPlatform, resolveAnalyticsStartDate } from '../../utils/analytics-helpers'

export default defineEventHandler(async (event) => {
  const user = await getAuthenticatedUser(event)
  const query = getQuery(event)
  const requestedUserId = (query.userId as string) || user.id
  const range = (query.range as string) || '7d'

  if (requestedUserId !== user.id) {
    throw createError({ statusCode: 403, statusMessage: 'Acesso negado às métricas de outro usuário.' })
  }

  const userId = user.id
  const supabaseUrl = process.env.SUPABASE_URL || 'https://mwrtluebbiyrmjrqwhut.supabase.co'
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

  if (!supabaseServiceKey) {
    throw createError({ statusCode: 500, statusMessage: 'Configuração do servidor incompleta.' })
  }

  const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)
  const startDate = resolveAnalyticsStartDate(range)

  const { data: profile } = await supabaseAdmin
    .from('profiles')
    .select('id, username, display_name, avatar_url, subscription_status, views_count')
    .eq('id', userId)
    .single()

  const profileId = profile?.id || userId
  const { data: links } = await supabaseAdmin
    .from('links')
    .select('*')
    .eq('user_id', userId)
    .order('position', { ascending: true })

  const linkIds = (links || []).map((l: any) => l.id).filter(Boolean)
  const sumLinksCount = (links || []).reduce((sum: number, l: any) => sum + (l.clicks_count || 0), 0)

  let clicksByPlatform: Record<string, number> = {}
  let clicksByDay: { date: string; clicks: number }[] = []
  let clicksByLink: { linkId: string; title: string; icon: string; clicks: number }[] = []
  let topReferrers: { referrer: string; clicks: number }[] = []
  let clicksData: any[] = []
  let pageViewsData: any[] = []
  let hasLinkClicksTable = false

  try {
    let queryByProfile = supabaseAdmin.from('link_clicks').select('*').or(`profile_id.eq.${userId},profile_id.eq.${profileId}`)
    if (startDate) queryByProfile = queryByProfile.gte('created_at', startDate)

    const { data: pData, error: pErr } = await queryByProfile
    if (!pErr) hasLinkClicksTable = true
    if (pData) clicksData = [...pData]

    if (linkIds.length > 0) {
      let queryByLinks = supabaseAdmin.from('link_clicks').select('*').in('link_id', linkIds)
      if (startDate) queryByLinks = queryByLinks.gte('created_at', startDate)
      const { data: lData } = await queryByLinks
      if (lData && lData.length > 0) {
        const existingIds = new Set(clicksData.map(c => c.id))
        lData.forEach(c => { if (!existingIds.has(c.id)) clicksData.push(c) })
      }
    }
  } catch (err: any) {
    console.error('Error fetching link_clicks overview:', err)
  }

  try {
    let pvQuery = supabaseAdmin.from('page_views').select('*').or(`profile_id.eq.${userId},profile_id.eq.${profileId}`)
    if (startDate) pvQuery = pvQuery.gte('created_at', startDate)
    const { data: pvData } = await pvQuery
    if (pvData) pageViewsData = [...pvData]
  } catch {}

  const platformEvents = clicksData.length > 0 ? clicksData : pageViewsData
  if (platformEvents.length > 0) {
    const platformMap: Record<string, number> = {}
    platformEvents.forEach((c: any) => {
      const p = classifyAnalyticsPlatform(c.platform, c.referrer)
      platformMap[p] = (platformMap[p] || 0) + 1
    })
    clicksByPlatform = platformMap
  }

  if (clicksData.length > 0) {
    const dayMap: Record<string, number> = {}
    const linkMap: Record<string, number> = {}
    const refMap: Record<string, number> = {}

    clicksData.forEach((c: any) => {
      if (c.created_at) {
        try {
          const day = new Date(c.created_at).toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' })
          if (day && day !== 'Invalid Date') dayMap[day] = (dayMap[day] || 0) + 1
        } catch {
          const day = c.created_at.split('T')[0]
          if (day) dayMap[day] = (dayMap[day] || 0) + 1
        }
      }
      const lid = c.link_id || 'unknown'
      linkMap[lid] = (linkMap[lid] || 0) + 1
      const ref = c.referrer || 'Direto'
      if (ref) refMap[ref] = (refMap[ref] || 0) + 1
    })

    clicksByDay = Object.entries(dayMap).sort(([a], [b]) => a.localeCompare(b)).map(([date, clicks]) => ({ date, clicks }))
    clicksByLink = Object.entries(linkMap).map(([linkId, clicks]) => {
      const found = (links || []).find((l: any) => l.id === linkId)
      return { linkId, title: found?.title || 'Link Removido', icon: found?.icon || '', clicks }
    }).sort((a, b) => b.clicks - a.clicks)
    topReferrers = Object.entries(refMap).map(([referrer, clicks]) => ({ referrer, clicks })).sort((a, b) => b.clicks - a.clicks).slice(0, 10)
  }

  let totalClicks = (!hasLinkClicksTable || (clicksData.length === 0 && sumLinksCount > 0)) ? sumLinksCount : clicksData.length
  let totalViews = pageViewsData.length
  try {
    let viewsQuery = supabaseAdmin.from('page_views').select('id', { count: 'exact', head: true }).or(`profile_id.eq.${userId},profile_id.eq.${profileId}`)
    if (startDate) viewsQuery = viewsQuery.gte('created_at', startDate)
    const { count: vCount } = await viewsQuery
    if (typeof vCount === 'number' && vCount > 0) totalViews = vCount
  } catch {}

  if (totalViews === 0 && profile?.views_count) totalViews = profile.views_count
  if (totalViews < totalClicks) totalViews = totalClicks

  if (clicksByLink.length === 0 && links && totalClicks > 0) {
    clicksByLink = links
      .filter((l: any) => (l.clicks_count || 0) > 0)
      .map((l: any) => ({ linkId: l.id, title: l.title, icon: l.icon || '', clicks: l.clicks_count || 0 }))
      .sort((a: any, b: any) => b.clicks - a.clicks)
  }

  return {
    success: true,
    profile,
    totalClicks,
    totalViews,
    totalLinks: (links || []).length,
    clicksByPlatform,
    clicksByDay,
    clicksByLink,
    topReferrers,
    hasAnalyticsTable: true,
    range,
  }
})
