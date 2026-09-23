import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE_NAME, verifyAdminSession } from '@/lib/server/admin-auth'
import { listAppointments, updateAppointment } from '@/lib/server/appointments'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    if (!verifyAdminSession(request.cookies.get(ADMIN_COOKIE_NAME)?.value)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    const appointments = await listAppointments()
    return NextResponse.json({ appointments }, {
      headers: { 'Cache-Control': 'private, no-store, max-age=0' },
    })
  } catch (error) {
    console.error('Appointments could not be loaded', error)
    return NextResponse.json({ error: 'Appointments could not be loaded.' }, { status: 503 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    if (!verifyAdminSession(request.cookies.get(ADMIN_COOKIE_NAME)?.value)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    const appointment = await updateAppointment(await request.json())
    return NextResponse.json({ appointment }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Appointment could not be updated'
    const status = message.startsWith('Invalid') ? 400 : 503
    if (status === 503) console.error('Appointment update failed', error)
    return NextResponse.json({ error: status === 400 ? message : 'Appointment could not be updated.' }, { status })
  }
}
