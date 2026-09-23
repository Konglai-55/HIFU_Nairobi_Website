import { NextResponse } from 'next/server'
import {
  ADMIN_COOKIE_NAME,
  createAdminSession,
  shouldUseSecureAdminCookie,
  verifyAdminPassword,
} from '@/lib/server/admin-auth'
import { checkRateLimit, getRequestIdentity } from '@/lib/server/rate-limit'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const rate = checkRateLimit('admin-login', getRequestIdentity(request), 5, 15 * 60 * 1000)
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Too many login attempts. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } },
    )
  }

  try {
    const body = await request.json() as { password?: unknown }
    if (typeof body.password !== 'string' || !verifyAdminPassword(body.password)) {
      return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 })
    }
    const session = createAdminSession()
    const response = NextResponse.json({ ok: true })
    response.cookies.set(ADMIN_COOKIE_NAME, session.token, {
      httpOnly: true,
      secure: shouldUseSecureAdminCookie(request),
      sameSite: 'strict',
      path: '/',
      maxAge: session.maxAge,
    })
    return response
  } catch (error) {
    console.error('Admin login is not configured', error)
    return NextResponse.json({ error: 'Admin access is not configured.' }, { status: 503 })
  }
}
