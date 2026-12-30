import Image from 'next/image'
import Link from 'next/link'
import Reveal from './reveal'
import { assetUrl } from '@/lib/assets'

const pillars = [
  { number: '01', title: 'Care without incision', text: 'Focused ultrasound treats the target tissue without an open operation.' },
  { number: '02', title: 'Your body, respected', text: 'An organ-preserving approach centred on your health, choices, and future.' },
  { number: '03', title: 'Precision with compassion', text: 'Advanced image guidance supported by a team that listens before it treats.' },
]

export default function AboutSection() {
  return (
    <section id="about" className="bg-[var(--brand-cream)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-6">
        <div className="grid items-center gap-16 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal variant="scale" className="relative">
            <div className="relative h-[510px] overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_65px_rgba(43,76,113,0.12)]">
              <Image src={assetUrl('/images/hifu/consultation-exam.jpg')} alt="A clinician carrying out a respectful abdominal examination during consultation" fill className="object-cover object-center" sizes="(max-width: 1024px) 100vw, 45vw" />
            </div>
            <div className="absolute -bottom-7 -right-3 max-w-[260px] border-l-4 border-[var(--brand-peach)] bg-white p-5 shadow-xl md:right-[-28px]"><p className="font-serif text-lg italic leading-7 text-[var(--brand-navy)]">“Every treatment begins with listening to her story.”</p></div>
          </Reveal>

          <div>
            <Reveal><p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-blue)]">About Nairobi HIFU Treatment Centre</p></Reveal>
            <Reveal delay={1}><h2 className="mt-4 max-w-2xl text-balance text-3xl font-bold leading-tight tracking-[-0.025em] text-[var(--brand-navy)] md:text-5xl">Medical innovation should feel human.</h2></Reveal>
            <Reveal delay={2}><p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">We created a place where women can explore an advanced alternative to surgery without feeling rushed, reduced to a diagnosis, or left alone with difficult decisions. Our work combines focused ultrasound technology with a deeply personal standard of care.</p></Reveal>
            <div className="mt-9 border-t border-border">
              {pillars.map((pillar, index) => (
                <Reveal key={pillar.number} delay={((index % 3) + 1) as 1 | 2 | 3}>
                  <div className="grid grid-cols-[44px_1fr] gap-4 border-b border-border py-5">
                    <span className="text-sm font-bold text-[var(--brand-peach)]">{pillar.number}</span>
                  <div><h3 className="font-bold text-[var(--brand-navy)]">{pillar.title}</h3><p className="mt-1 text-[15px] leading-7 text-muted-foreground">{pillar.text}</p></div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={4}><Link href="/about" prefetch={false} className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[var(--brand-blue)] underline decoration-[var(--brand-peach)] decoration-2 underline-offset-8 hover:text-[var(--brand-navy)]">Discover our story and values <span aria-hidden>→</span></Link></Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
