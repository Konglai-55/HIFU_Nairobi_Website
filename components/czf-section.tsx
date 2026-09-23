import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Target } from 'lucide-react'
import Reveal from './reveal'
import { assetUrl } from '@/lib/assets'

const benefits = [
  {
    icon: Target,
    title: 'Non-invasive & precise',
    text: 'Focused ultrasound energy is directed to selected tissue without a surgical incision.',
  },
  {
    icon: ShieldCheck,
    title: 'Structure-preserving care',
    text: 'Treatment is designed to preserve cervical integrity and normal organ function.',
  },
  {
    icon: Clock,
    title: 'Efficient recovery',
    text: 'For suitable patients, treatment involves minimal discomfort and a short recovery period.',
  },
]

const indications = [
  { code: 'HPV', title: 'Persistent HPV infection', note: 'Following appropriate cervical screening and specialist review.' },
  { code: 'CC', title: 'Chronic cervicitis', note: 'For selected persistent cervical inflammation.' },
  { code: 'CIN', title: 'CIN grades 1–2', note: 'After colposcopy, diagnosis and individual risk assessment.' },
]

export default function CzfSection() {
  return (
    <section id="czf" className="overflow-hidden bg-[var(--brand-cream)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal variant="scale">
            <div className="relative min-h-[440px] overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_65px_rgba(43,76,113,0.14)] md:min-h-[560px]">
              <Image
                src={assetUrl('/images/hifu/hifu-system-room.jpg')}
                alt="Ultrasound-focused gynaecologic treatment system in a private clinical suite"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-navy)]/78 via-transparent to-transparent" aria-hidden />
              <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/25 bg-[var(--brand-navy)]/78 p-5 text-white backdrop-blur-md md:inset-x-8 md:bottom-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-peach)]">Focused ultrasound technology</p>
                <p className="mt-2 font-serif text-xl font-bold md:text-2xl">CZF clinical treatment suite</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-blue)]">CZF technology</p>
              <h2 className="mt-4 text-balance font-serif text-3xl font-bold leading-tight text-[var(--brand-navy)] md:text-5xl">
                Ultrasound Focus Gynecologic Therapeutic System
              </h2>
              <p className="mt-6 text-pretty text-base leading-7 text-muted-foreground">
                CZF is an advanced non-invasive treatment system designed to direct focused ultrasound energy to selected cervical and lower genital tract tissue. It supports precise treatment while preserving normal organ structure and function—an important consideration in women-centred, reproductive health care.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-3">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <Reveal key={benefit.title} delay={((index % 3) + 1) as 1 | 2 | 3}>
                    <div className="flex gap-4 rounded-2xl border border-[var(--brand-blue)]/10 bg-white p-5 shadow-[0_8px_25px_rgba(43,76,113,0.05)]">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--brand-peach-soft)] text-[var(--brand-blue)]"><Icon className="h-5 w-5" aria-hidden /></span>
                      <div><h3 className="font-bold text-[var(--brand-navy)]">{benefit.title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{benefit.text}</p></div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>

        <Reveal>
          <div className="mt-16 rounded-[2rem] bg-[var(--brand-navy)] p-7 text-white md:p-10">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-peach)]">Target indications</p>
              <h3 className="mt-3 font-serif text-3xl font-bold md:text-4xl">Conditions assessed for CZF treatment</h3>
              <p className="mt-4 leading-7 text-white/72">CZF may be considered for selected patients with the following conditions. Cervical screening, diagnostic confirmation and specialist assessment are required before treatment.</p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {indications.map((indication) => (
                <article key={indication.code} className="rounded-2xl border border-white/12 bg-white/[0.06] p-6">
                  <div className="flex items-center justify-between gap-4"><span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--brand-peach)]">{indication.code}</span><CheckCircle2 className="h-5 w-5 text-[var(--brand-peach)]" aria-hidden /></div>
                  <h4 className="mt-5 text-xl font-bold text-white">{indication.title}</h4>
                  <p className="mt-3 text-sm leading-6 text-white/68">{indication.note}</p>
                </article>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-5 border-t border-white/12 pt-7 md:flex-row md:items-center md:justify-between">
              <p className="max-w-3xl text-sm leading-6 text-white/65">CZF does not replace routine HPV screening, cervical cytology, colposcopy or biopsy when clinically indicated. Treatment recommendations depend on diagnosis, age, symptoms and future reproductive plans.</p>
              <Link href="/contact" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--brand-peach)] px-6 text-sm font-bold text-[#4b2c25] transition hover:-translate-y-0.5 hover:bg-[var(--brand-peach-soft)]">Ask about CZF <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
