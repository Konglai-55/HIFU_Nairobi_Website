import Link from 'next/link'
import { Activity, ArrowRight, CheckCircle2, HeartPulse, ShieldCheck } from 'lucide-react'
import Reveal from './reveal'

const conditions = [
  {
    eyebrow: 'Uterine fibroids',
    title: 'Treat the fibroid, preserve the uterus.',
    description:
      'Fibroids are non-cancerous growths that may cause heavy bleeding, pelvic pressure, abdominal swelling or fertility concerns. For eligible patients, image-guided HIFU targets fibroid tissue without a surgical incision.',
    symptoms: ['Heavy or prolonged bleeding', 'Pelvic pressure or fullness', 'Pain or fertility concerns'],
    tone: 'light',
  },
  {
    eyebrow: 'Adenomyosis',
    title: 'Relieve symptoms without removing the uterus.',
    description:
      'Adenomyosis occurs when tissue similar to the uterine lining grows within the uterine muscle. It can cause severe period pain, heavy bleeding and a tender or enlarged uterus. HIFU offers selected patients a non-invasive, uterus-preserving treatment option.',
    symptoms: ['Severe menstrual cramps', 'Heavy or prolonged periods', 'Persistent pelvic pain'],
    tone: 'dark',
  },
] as const

export default function ConditionsSection() {
  return (
    <section id="conditions" className="bg-background px-5 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-blue)]">Conditions we treat</p>
            <h2 className="mt-4 text-balance font-serif text-3xl font-bold leading-tight text-[var(--brand-navy)] md:text-5xl">
              Two common conditions. One uterus-preserving philosophy.
            </h2>
            <p className="mt-5 max-w-2xl text-pretty leading-7 text-muted-foreground">
              Fibroids and adenomyosis are different conditions, but both can disrupt daily life. Our specialists assess each diagnosis individually and explain whether focused ultrasound is appropriate for you.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {conditions.map((condition, index) => {
            const dark = condition.tone === 'dark'
            return (
              <Reveal key={condition.eyebrow} delay={(index + 1) as 1 | 2} className="h-full">
                <article className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] border p-7 shadow-[0_18px_48px_rgba(43,76,113,0.08)] md:p-9 ${dark ? 'border-[var(--brand-navy)] bg-[var(--brand-navy)] text-white' : 'border-border bg-[var(--brand-surface)]'}`}>
                  <div className={`absolute -right-16 -top-16 h-48 w-48 rounded-full blur-2xl ${dark ? 'bg-[var(--brand-peach)]/16' : 'bg-[var(--brand-peach)]/20'}`} aria-hidden />
                  <div className="relative">
                    <div className={`grid h-12 w-12 place-items-center rounded-2xl ${dark ? 'bg-white/10 text-[var(--brand-peach)]' : 'bg-[var(--brand-peach-soft)] text-[var(--brand-blue)]'}`}>
                      {dark ? <Activity className="h-6 w-6" aria-hidden /> : <HeartPulse className="h-6 w-6" aria-hidden />}
                    </div>
                    <p className={`mt-7 text-xs font-bold uppercase tracking-[0.2em] ${dark ? 'text-[var(--brand-peach)]' : 'text-[var(--brand-blue)]'}`}>{condition.eyebrow}</p>
                    <h3 className={`mt-3 text-balance font-serif text-3xl font-bold leading-tight md:text-4xl ${dark ? 'text-white' : 'text-[var(--brand-navy)]'}`}>{condition.title}</h3>
                    <p className={`mt-5 leading-7 ${dark ? 'text-white/76' : 'text-muted-foreground'}`}>{condition.description}</p>
                  </div>

                  <ul className={`relative mt-7 grid gap-3 border-t pt-6 ${dark ? 'border-white/14' : 'border-[var(--brand-blue)]/12'}`}>
                    {condition.symptoms.map((symptom) => (
                      <li key={symptom} className={`flex items-center gap-3 text-sm font-semibold ${dark ? 'text-white/88' : 'text-[var(--brand-navy)]'}`}>
                        <CheckCircle2 className={`h-4 w-4 shrink-0 ${dark ? 'text-[var(--brand-peach)]' : 'text-[var(--brand-peach)]'}`} aria-hidden />
                        {symptom}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={3}>
          <div className="mt-6 flex flex-col items-start gap-6 rounded-2xl border border-[var(--brand-peach)]/25 bg-[var(--brand-cream)] p-6 md:p-8">
            <div className="flex max-w-3xl gap-4">
              <ShieldCheck className="mt-0.5 h-7 w-7 shrink-0 text-[var(--brand-blue)]" aria-hidden />
              <div>
                <h3 className="font-serif text-xl font-bold text-[var(--brand-navy)]">Suitability comes before treatment</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">HIFU is not suitable for every patient. Your symptoms, examination and ultrasound or MRI are reviewed before any recommendation. Adenomyosis can recur, so individual follow-up remains important.</p>
              </div>
            </div>
            <Link href="/contact" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--brand-blue)] px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[var(--brand-navy)]">
              Discuss your diagnosis <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
