'use client'

import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { FormEvent, useState } from 'react'
import Reveal from './reveal'
import { CONTACT_EMAIL, HOURS, CLINIC_ADDRESS, MAP_URL, DIRECTIONS_URL, CONTACT_PHONE_DISPLAY, WHATSAPP_URL } from '@/lib/contact'

export default function ContactFooter() {
  const [formState, setFormState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'error'
    message: string
  }>({ status: 'idle', message: '' })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    setFormState({ status: 'submitting', message: '' })

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: formData.get('firstName'),
          lastName: formData.get('lastName'),
          phone: formData.get('phone'),
          email: formData.get('email'),
          service: formData.get('service'),
          message: formData.get('message'),
          website: formData.get('website'),
          consent: formData.get('consent') === 'on',
        }),
      })
      if (!response.headers.get('content-type')?.includes('application/json')) {
        throw new Error('Unable to confirm your request. Please contact the centre by phone.')
      }
      const result = await response.json() as { reference?: string; error?: string }
      if (!response.ok || !result.reference) throw new Error(result.error || 'Unable to submit your request.')

      form.reset()
      setFormState({
        status: 'success',
        message: `Request received. Your reference is ${result.reference}. Our care team will contact you shortly.`,
      })
    } catch (error) {
      setFormState({
        status: 'error',
        message: error instanceof Error ? error.message : 'Unable to submit your request.',
      })
    }
  }

  return (
    <>
      {/* Contact / Appointment */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[var(--brand-navy)] py-24"
      >
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[var(--brand-peach)]/10 blur-[120px]" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Info */}
            <Reveal className="text-white">
              <span className="inline-block text-orange-300 font-semibold text-sm tracking-widest uppercase mb-3">
                Get In Touch
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
                Book Your Appointment Today
              </h2>
              <p className="text-white/75 text-base leading-relaxed mb-8">
                Ready to explore non-invasive treatment for fibroids or adenomyosis?
                Contact our team to schedule a consultation. We&apos;re here to help you
                every step of the way.
              </p>

              <div className="space-y-5">
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex items-start gap-4 rounded-xl transition-colors hover:text-orange-200">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-orange-300" aria-hidden />
                  </div>
                  <div>
                    <p className="text-[13px] text-white/75 uppercase tracking-wider">WhatsApp</p>
                    <p className="text-white font-medium">{CONTACT_PHONE_DISPLAY}</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <p className="text-[13px] text-white/75 uppercase tracking-wider">Email</p>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-white transition-colors hover:text-orange-200">{CONTACT_EMAIL}</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-[13px] text-white/75 uppercase tracking-wider">Location</p>
                    <a className="font-medium text-white hover:underline" href={MAP_URL} target="_blank" rel="noreferrer">{CLINIC_ADDRESS}</a>
                    <a className="mt-2 block font-medium text-orange-200 underline underline-offset-4 hover:text-white" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">Get directions to Landmark Plaza <span aria-hidden>↗</span></a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-[13px] text-white/75 uppercase tracking-wider">Working Hours</p>
                    {HOURS.map(({ label, opens, closes }) => (
                      <p key={label} className="text-white font-medium">{label}: {opens} – {closes}</p>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right - Form */}
            <Reveal variant="scale" className="bg-white rounded-3xl p-8 shadow-2xl ring-1 ring-black/5">
              <h3 className="text-xl font-bold text-[var(--brand-navy)] mb-6">Request an Appointment</h3>
              <form className="space-y-4" method="post" action="/api/appointments" onSubmit={handleSubmit}>
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-[13px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">First Name</label>
                    <input
                      id="firstName" name="firstName"
                      type="text"
                      placeholder="Jane"
                      autoComplete="given-name"
                      required
                      maxLength={80}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-[13px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">Last Name</label>
                    <input
                      id="lastName" name="lastName"
                      type="text"
                      placeholder="Doe"
                      autoComplete="family-name"
                      required
                      maxLength={80}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-[13px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">Phone Number</label>
                  <input
                    id="phone" name="phone"
                    type="tel"
                    placeholder="+254 778 930 100"
                    autoComplete="tel"
                    required
                    maxLength={40}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[13px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">Email Address</label>
                  <input
                    id="email" name="email"
                    type="email"
                    placeholder="jane@example.com"
                    autoComplete="email"
                    required
                    maxLength={160}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-[13px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">Service Required</label>
                  <select id="service" name="service" required className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all">
                    <option value="">Select a service</option>
                    <option>HIFU Treatment for Fibroids</option>
                    <option>HIFU Treatment for Adenomyosis</option>
                    <option>CZF Treatment Consultation</option>
                    <option>Initial Consultation</option>
                    <option>MRI Evaluation</option>
                    <option>Post-Treatment Follow-up</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-[13px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">Scheduling note (optional)</label>
                  <textarea
                    id="message" name="message"
                    rows={3}
                    maxLength={1600}
                    placeholder="Preferred days or times only. Please leave out medical details."
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all resize-none"
                  />
                </div>
                <label className="flex items-start gap-3 text-sm leading-relaxed text-gray-600">
                  <input name="consent" type="checkbox" required className="mt-1 size-4 rounded border-gray-300 accent-[#1b3f72]" />
                  <span>
                    I agree that Nairobi HIFU Treatment Centre may process these details on a server outside Kenya to respond to my appointment request, as described in the{' '}
                    <Link href="/privacy" className="font-semibold text-[#1b3f72] underline underline-offset-2">privacy notice</Link>.
                  </span>
                </label>
                {formState.message && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl px-4 py-3 text-sm leading-relaxed ${
                      formState.status === 'success'
                        ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                        : 'bg-red-50 text-red-800 ring-1 ring-red-200'
                    }`}
                  >
                    {formState.message}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={formState.status === 'submitting'}
                  className="w-full bg-[#1b3f72] hover:bg-[#15305a] disabled:cursor-wait disabled:opacity-65 text-white py-3.5 rounded-lg font-semibold text-base transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#1b3f72]/20"
                >
                  {formState.status === 'submitting' ? 'Submitting securely…' : 'Submit Request'}
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
