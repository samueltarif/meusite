/** Helpers de cálculo de período e classificação de origem para analytics. */

export function resolveAnalyticsStartDate(range: string): string | null {
  const daysByRange: Record<string, number> = { '7d': 7, '30d': 30, '90d': 90 }
  const days = daysByRange[range]
  if (!days) return null
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString()
}

export function classifyAnalyticsPlatform(platform?: string, referrer?: string): string {
  let p = platform || 'Direto'
  const ref = (referrer || '').toLowerCase()
  if (p !== 'Outro Site' && p !== 'Direto') return p
  if (ref.includes('wl.co') || ref.includes('whatsapp') || ref.includes('wa.me') || ref.includes('com.whatsapp')) return 'WhatsApp'
  if (ref.includes('threads') || ref.includes('barcelona')) return 'Threads'
  if (ref.includes('instagram') || ref.includes('com.instagram')) return 'Instagram'
  if (ref.includes('tiktok') || ref.includes('musically') || ref.includes('zhiliaoapp')) return 'TikTok'
  if (ref.includes('facebook') || ref.includes('fb.com')) return 'Facebook'
  if (ref.includes('youtube') || ref.includes('youtu.be')) return 'YouTube'
  return p
}
