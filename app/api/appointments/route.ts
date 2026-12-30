import { NextResponse } from 'next/server'
import { CLINIC_NAME, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_E164 } from '@/lib/contact'
import { createAppointment } from '@/lib/server/appointments'
import { checkRateLimit, getRequestIdentity } from '@/lib/server/rate-limit'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  // The browser can submit a regular form before the client bundle has loaded.
  const nativeForm = request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')
  function respond(status: number, result: { reference?: string; error?: string }, retryAfter?: number) {
    const headers = new Headers({ 'Cache-Control': 'private, no-store' })
    if (retryAfter) headers.set('Retry-After', String(retryAfter))
    if (!nativeForm) return NextResponse.json(result, { status, headers })

    headers.set('Content-Type', 'text/html; charset=utf-8')
    const title = result.reference ? 'Request received' : 'Request not sent'
    // Only a server-generated reference or escaped validation text is displayed.
    const message = result.reference
      ? `Your reference is <strong>${result.reference}</strong>. Our care team will contact you to arrange a time.`
      : result.error?.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    return new Response(`<!doctype html><html lang="en"><meta charset="utf-8">
      <meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | ${CLINIC_NAME}</title>
      <body style="margin:10vh auto;padding:1.5rem;max-width:36rem;color:#102d52;font:18px/1.6 system-ui">
      <main><p>${CLINIC_NAME}</p><h1>${title}</h1><p>${message}</p>
      <p><a href="/contact">Return to the contact page</a> or call <a href="tel:+${CONTACT_PHONE_E164}">${CONTACT_PHONE_DISPLAY}</a>.</p></main></body></html>`, { status, headers })
  }

  const rate = checkRateLimit('appointments', getRequestIdentity(request), 5, 10 * 60 * 1000)
  if (!rate.allowed) return respond(429, { error: 'Too many requests. Please try again shortly.' }, rate.retryAfterSeconds)
  if (request.headers.get('sec-fetch-site') === 'cross-site') return respond(403, { error: 'Please use the appointment form on our website.' })

  const input = nativeForm
    ? await request.formData().then((form) => ({ ...Object.fromEntries(form), consent: form.get('consent') === 'on' })).catch(() => null)
    : await request.json().catch(() => null)
  if (!input || typeof input !== 'object') return respond(400, { error: 'Invalid submission' })
  try {
    return respond(201, await createAppointment(input))
  } catch (error) {
    const message = error instanceof Error ? error.message : ''
    if (message.startsWith('Please') || message === 'Invalid submission') return respond(400, { error: message })
    console.error('Appointment submission failed', error)
    return respond(503, { error: 'We could not save your request. Please contact us by phone or WhatsApp.' })
  }
}
