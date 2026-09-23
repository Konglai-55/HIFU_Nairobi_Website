import { NextResponse } from 'next/server'
import { recordPageView } from '@/lib/server/analytics'
import { checkRateLimit, getRequestIdentity } from '@/lib/server/rate-limit'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const rate = checkRateLimit('analytics', getRequestIdentity(request), 180, 60 * 60 * 1000)
  if (!rate.allowed) return new NextResponse(null, { status: 429 })

  try {
    await recordPageView(await request.json())
    return new NextResponse(null, { status: 202, headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('Analytics event was not stored', error)
    return new NextResponse(null, { status: 202, headers: { 'Cache-Control': 'no-store' } })
  }
}
