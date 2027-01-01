import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle } from 'lucide-react'
import CopyrightYear from './copyright-year'
import SocialLinks from './social-links'
import { CONTACT_EMAIL, HOURS, CLINIC_ADDRESS, MAP_URL, CONTACT_PHONE_DISPLAY, WHATSAPP_URL } from '@/lib/contact'
import { assetUrl } from '@/lib/assets'

const links = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'], ['News', '/news'],
  ['Doctors', '/doctors'], ['FAQs', '/faqs'], ['Contact', '/contact'],
]

export default function SiteFooter() {
  return (
    <footer id="site-footer" className="relative mt-[72px] bg-[var(--brand-navy)] text-[var(--background)] md:mt-[104px]">
      <div className="pointer-events-none absolute inset-x-0 bottom-full h-[72px] overflow-hidden md:h-[104px]" aria-hidden>
        <svg className="h-full w-full" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,62 C210,18 430,103 700,54 C930,12 1170,86 1440,34 L1440,120 L0,120 Z" fill="var(--brand-peach)" fillOpacity="0.3" />
          <path d="M0,76 C250,34 470,108 746,67 C1010,28 1215,96 1440,55 L1440,120 L0,120 Z" fill="var(--brand-navy)" fillOpacity="0.48" />
          <path d="M0,86 C235,48 505,114 770,78 C1025,43 1240,102 1440,68 L1440,120 L0,120 Z" fill="var(--brand-navy)" />
        </svg>
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -left-24 top-8 h-64 w-64 rounded-full bg-[var(--brand-peach)]/8 blur-3xl" />
        <div className="absolute -right-28 bottom-0 h-72 w-72 rounded-full bg-[var(--brand-blue)]/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-28 pt-12 md:pb-24 md:pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_0.95fr]">
          <div className="max-w-md">
            <Image src={assetUrl('/brand/hifu-nairobi-logo.png')} alt="Nairobi HIFU Treatment Centre" width={180} height={72} className="h-12 w-auto object-contain" />
            <p className="mt-5 text-[15px] leading-7 text-[var(--background)]/78">Non-invasive HIFU care for uterine fibroids and adenomyosis, with CZF focused ultrasound for selected cervical conditions.</p>
            <Link href="/contact" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--brand-peach)] px-5 text-sm font-bold text-[var(--primary-foreground)] transition hover:-translate-y-0.5 hover:bg-[var(--brand-peach-soft)]">
              Book a consultation <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[var(--brand-peach)]">Explore</p>
            <nav aria-label="Footer navigation" className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3">
              {links.map(([label, href]) => <Link key={label} href={href} prefetch={false} className="text-[15px] font-semibold text-[var(--background)]/78 transition-colors hover:text-[var(--brand-peach)]">{label}</Link>)}
            </nav>
          </div>

          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[var(--brand-peach)]">Contact</p>
            <div className="mt-5 space-y-4 text-[15px] text-[var(--background)]/78">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition-colors hover:text-[var(--brand-peach)]"><MessageCircle className="h-4 w-4 shrink-0 text-[var(--brand-peach)]" aria-hidden />WhatsApp {CONTACT_PHONE_DISPLAY}</a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 transition-colors hover:text-[var(--brand-peach)]"><Mail className="h-4 w-4 shrink-0 text-[var(--brand-peach)]" aria-hidden />{CONTACT_EMAIL}</a>
              <p className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-peach)]" aria-hidden /><a href={MAP_URL} target="_blank" rel="noreferrer" className="hover:text-[var(--brand-peach)] hover:underline">{CLINIC_ADDRESS}</a></p>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-peach)]" aria-hidden />
                <div>{HOURS.map(({ label, opens, closes }) => (
                  <p key={label}>{label}: {opens} – {closes}</p>
                ))}</div>
              </div>
            </div>
          </div>
        </div>

        <SocialLinks className="mt-10 border-t border-[var(--background)]/14 pt-7" />

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--background)]/20 pt-6 text-sm text-[var(--background)]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; <CopyrightYear initialYear={new Date().getUTCFullYear()} /> Nairobi HIFU Treatment Centre. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" prefetch={false} className="transition-colors hover:text-[var(--brand-peach)]">Privacy notice</Link>
            <Link href="/terms" prefetch={false} className="transition-colors hover:text-[var(--brand-peach)]">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
