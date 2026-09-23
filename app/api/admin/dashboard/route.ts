import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE_NAME, verifyAdminSession } from '@/lib/server/admin-auth'
import { getAnalyticsSnapshot } from '@/lib/server/analytics'
import { listAppointments } from '@/lib/server/appointments'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    if (!verifyAdminSession(request.cookies.get(ADMIN_COOKIE_NAME)?.value)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    const [appointments, analytics] = await Promise.all([
      listAppointments(),
      getAnalyticsSnapshot(),
    ])
    return NextResponse.json({ appointments, analytics }, {
      headers: { 'Cache-Control': 'private, no-store, max-age=0' },
    })
  } catch (error) {
    console.error('Admin dashboard data could not be loaded', error)
    return NextResponse.json(
      { error: 'Dashboard data could not be loaded. Check the server configuration.' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
