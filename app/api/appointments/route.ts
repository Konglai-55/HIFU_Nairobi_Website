import { NextResponse } from 'next/server'
import { createAppointment } from '@/lib/server/appointments'
import { checkRateLimit, getRequestIdentity } from '@/lib/server/rate-limit'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const rate = checkRateLimit('appointments', getRequestIdentity(request), 5, 10 * 60 * 1000)
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again shortly.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } },
    )
  }

  try {
    const input = await request.json()
    const result = await createAppointment(input)
    return NextResponse.json(result, {
      status: 201,
      headers: { 'Cache-Control': 'no-store' },
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to submit appointment'
    const isValidationError = message.startsWith('Please') || message === 'Invalid submission'
    if (!isValidationError) console.error('Appointment submission failed', error)
    return NextResponse.json(
      { error: isValidationError ? message : 'We could not save your request. Please contact us by WhatsApp.' },
      { status: isValidationError ? 400 : 503, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
