import { createHmac, timingSafeEqual } from 'node:crypto'

export const ADMIN_COOKIE_NAME = 'hifu_admin_session'
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8

export function shouldUseSecureAdminCookie(request: Request) {
  const override = process.env.ADMIN_COOKIE_SECURE?.trim().toLowerCase()
  if (override === 'true') return true
  if (override === 'false') return false

  const forwardedProtocol = request.headers
    .get('x-forwarded-proto')
    ?.split(',')[0]
    ?.trim()
    .toLowerCase()
  if (forwardedProtocol) return forwardedProtocol === 'https'

  try {
    return new URL(request.url).protocol === 'https:'
  } catch {
    return false
  }
}

function getSessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!secret || secret.length < 32) throw new Error('ADMIN_SESSION_SECRET is not configured securely')
  return secret
}

function sign(payload: string) {
  return createHmac('sha256', getSessionSecret()).update(payload).digest('base64url')
}

export function createAdminSession() {
  const payload = Buffer.from(JSON.stringify({
    role: 'admin',
    expiresAt: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
  })).toString('base64url')
  return { token: `${payload}.${sign(payload)}`, maxAge: SESSION_MAX_AGE_SECONDS }
}

export function verifyAdminSession(token?: string) {
  if (!token) return false
  const [payload, signature] = token.split('.')
  if (!payload || !signature) return false

  const expected = Buffer.from(sign(payload))
  const received = Buffer.from(signature)
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return false

  try {
    const value = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string
      expiresAt?: number
    }
    return value.role === 'admin' && typeof value.expiresAt === 'number' && value.expiresAt > Date.now()
  } catch {
    return false
  }
}

export function verifyAdminPassword(candidate: string) {
  const password = process.env.ADMIN_PASSWORD
  if (!password || password.length < 12) throw new Error('ADMIN_PASSWORD is not configured securely')
  const expected = Buffer.from(password)
  const received = Buffer.from(candidate)
  return expected.length === received.length && timingSafeEqual(expected, received)
}
