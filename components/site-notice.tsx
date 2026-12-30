import Navbar from '@/components/navbar'
import SiteFooter from '@/components/site-footer'
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_E164 } from '@/lib/contact'

type NoticeProps = {
  eyebrow: string
  title: string
  intro: string
  sections: { title: string; text: React.ReactNode }[]
}

export default function SiteNotice({ eyebrow, title, intro, sections }: NoticeProps) {
  return (
    <main className="min-h-screen bg-[var(--brand-cream)]">
      <Navbar />
      <section className="px-6 pb-20 pt-14 md:pt-20">
        <div className="mx-auto max-w-4xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#b85f3d]">{eyebrow}</span>
          <h1 className="page-title mt-4 text-4xl font-bold text-[var(--brand-navy)] md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            {intro}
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
            <h2 className="text-xl font-bold">Contact the centre</h2>
            <p className="mt-2 text-white/75">Email <a className="break-all underline underline-offset-4" href="mailto:info@nairobihifucentre.com">info@nairobihifucentre.com</a> or call <a className="whitespace-nowrap underline underline-offset-4" href={`tel:+${CONTACT_PHONE_E164}`}>{CONTACT_PHONE_DISPLAY}</a>.</p>
            <p className="mt-4 text-sm text-white/60">Last updated 30 December 2026</p>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
