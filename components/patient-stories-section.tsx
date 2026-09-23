import Link from 'next/link'
import { CheckCircle2, FileCheck2, LockKeyhole, UserRoundCheck } from 'lucide-react'
import Reveal from './reveal'

const safeguards = [
  { icon: FileCheck2, title: 'Written consent', text: 'Nothing is published without clear, documented permission.' },
  { icon: LockKeyhole, title: 'Identity choices', text: 'Patients decide whether their name, image or an anonymous identity may be used.' },
  { icon: UserRoundCheck, title: 'Patient-approved wording', text: 'Every story is reviewed and approved by the patient before publication.' },
]

export default function PatientStoriesSection() {
  return (
    <section className="bg-[var(--brand-surface)] px-5 py-20 md:px-6 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] border border-[var(--brand-blue)]/10 bg-white p-7 shadow-[0_18px_55px_rgba(43,76,113,0.07)] md:p-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-blue)]">Patient voices</p>
          <h2 className="mt-4 text-balance font-serif text-3xl font-bold leading-tight text-[var(--brand-navy)] md:text-4xl">Real experiences, shared responsibly.</h2>
          <p className="mt-5 leading-7 text-muted-foreground">We are preparing a collection of verified patient experiences. Stories and treatment feedback will appear here only after the patient has given explicit permission.</p>
          <div className="mt-7 flex items-start gap-3 rounded-xl bg-[var(--brand-cream)] p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-blue)]" aria-hidden />
            <p className="text-sm font-semibold leading-6 text-[var(--brand-navy)]">No testimonial is invented, altered or published without consent.</p>
          </div>
          <Link href="/contact" className="mt-7 inline-flex text-sm font-bold text-[var(--brand-blue)] underline decoration-[var(--brand-peach)] decoration-2 underline-offset-8">Speak privately with our care team</Link>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-3">
          {safeguards.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={((index % 3) + 1) as 1 | 2 | 3} className="h-full">
                <article className="h-full rounded-2xl border border-border bg-[var(--brand-surface)] p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--brand-peach-soft)] text-[var(--brand-blue)]"><Icon className="h-5 w-5" aria-hidden /></span>
                  <h3 className="mt-5 font-bold text-[var(--brand-navy)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
