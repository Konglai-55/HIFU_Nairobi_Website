import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import SiteFooter from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Privacy Notice | HIFU Nairobi',
  description: 'How Nairobi HIFU handles appointment requests and anonymous website usage data.',
}

const sections = [
  {
    title: 'Appointment information',
    text: 'When you request an appointment, we collect the contact and service details you provide so our care team can respond, assess the appropriate next step and manage your request.',
  },
  {
    title: 'How it is protected',
    text: 'Appointment records are encrypted before they are written to private object storage. Access to the administration area is restricted and protected by a secure server-side session.',
  },
  {
    title: 'Website statistics',
    text: 'We record page paths, a random anonymous visitor identifier, device category and referral domain to understand website usage. We do not add names, contact details, medical messages or IP addresses to these analytics records. Browser Do Not Track is respected.',
  },
  {
    title: 'Sharing and retention',
    text: 'Information is used by authorised Nairobi HIFU personnel for care coordination and website operations. Records should be retained only for as long as needed for those purposes and applicable clinical or legal obligations.',
  },
  {
    title: 'Your choices',
    text: 'You may contact us to ask about, correct or request deletion of information submitted through this website, subject to any applicable record-keeping obligations.',
  },
]

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[var(--brand-cream)]">
      <Navbar />
      <section className="px-6 pb-20 pt-36 md:pt-44">
        <div className="mx-auto max-w-4xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#b85f3d]">Your information</span>
          <h1 className="page-title mt-4 text-4xl font-bold text-[var(--brand-navy)] md:text-6xl">Privacy Notice</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            We collect only what is needed to respond to appointment requests and improve the website, with extra safeguards for health-related information.
          </p>
          <div className="mt-12 grid gap-5">
            {sections.map((section) => (
              <article key={section.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <h2 className="text-xl font-bold text-[var(--brand-navy)]">{section.title}</h2>
                <p className="mt-3 leading-7 text-slate-600">{section.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-[var(--brand-navy)] p-7 text-white">
            <h2 className="text-xl font-bold">Privacy enquiries</h2>
            <p className="mt-2 text-white/75">Email info@nairobihifucentre.com or call +254 778 930 100.</p>
            <p className="mt-4 text-sm text-white/60">Last updated: 28 July 2026</p>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
