import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

/** Valida assinatura HMAC-SHA256 do Webhook Meta em modo fail-closed. */
export function verifyMetaWebhookSignature(
  rawBody: string,
  signatureHeader?: string,
  appSecret?: string
): boolean {
  if (!appSecret || !signatureHeader || !signatureHeader.startsWith('sha256=')) {
    return false
  }
  try {
    const expected = 'sha256=' + createHmac('sha256', appSecret).update(rawBody, 'utf8').digest('hex')
    const sigBuf = Buffer.from(signatureHeader, 'utf8')
    const expBuf = Buffer.from(expected, 'utf8')
    if (sigBuf.length !== expBuf.length) return false
    return timingSafeEqual(sigBuf, expBuf)
  } catch {
    return false
  }
}

/** Gera token `state` OAuth assinado com HMAC-SHA256 e nonce criptográfico. */
export function signOAuthState(userId: string, secret: string): string {
  const payload = Buffer.from(JSON.stringify({
    userId,
    ts: Date.now(),
    nonce: randomBytes(12).toString('hex'),
  })).toString('base64url')
  const sig = createHmac('sha256', secret).update(payload).digest('base64url')
  return `${payload}.${sig}`
}

/** Valida assinatura HMAC-SHA256 e janela de expiração do `state` OAuth. */
export function verifyOAuthState(
  stateRaw: string,
  secret: string,
  maxAgeMs = 15 * 60 * 1000
): string | null {
  if (!stateRaw || !secret || !stateRaw.includes('.')) return null
  const [payload, sig] = stateRaw.split('.', 2)
  if (!payload || !sig) return null
  try {
    const expectedSig = createHmac('sha256', secret).update(payload).digest('base64url')
    const a = Buffer.from(sig, 'utf8')
    const b = Buffer.from(expectedSig, 'utf8')
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8'))
    if (!decoded?.userId || typeof decoded.ts !== 'number') return null
    if (Date.now() - decoded.ts > maxAgeMs) return null
    return String(decoded.userId)
  } catch {
    return null
  }
}
