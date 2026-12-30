import Image from 'next/image'
import Link from 'next/link'
import Reveal from './reveal'
import { assetUrl } from '@/lib/assets'

const heroImage = assetUrl('/images/hifu/hifu-system-room.jpg')

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-white md:min-h-[700px] lg:min-h-[760px]">
      <div
        className="pointer-events-none absolute -left-32 top-12 h-72 w-72 rounded-full bg-[var(--brand-peach)]/10 blur-3xl"
        aria-hidden
      />

      <div className="relative z-20 mx-auto flex max-w-7xl items-center px-5 pb-8 pt-16 md:min-h-[700px] md:px-6 md:py-20 lg:min-h-[760px] lg:py-24">
        <div className="w-full md:max-w-[62%] lg:max-w-[57%]">
          <Reveal>
            <div className="mb-7 flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.18em] text-[var(--brand-blue)]">
              <span className="h-px w-9 bg-[var(--brand-peach)]" aria-hidden />
              Women-centred specialist care
            </div>
          </Reveal>

          <Reveal delay={1}>
            <h1 className="page-title max-w-[760px] text-4xl font-bold text-[var(--brand-navy)] md:text-5xl lg:text-[4rem]">
              <span className="block">Gentle care.</span>
              <span className="block">Advanced treatment.</span>
              <span className="block">A future that stays yours.</span>
            </h1>
          </Reveal>

          <Reveal delay={2}>
            <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-muted-foreground md:text-lg">
              Non-invasive, uterus-preserving care for uterine fibroids and
              adenomyosis, delivered with clinical precision, dignity, and the
              comfort every woman deserves.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-10 shrink-0 bg-[var(--brand-peach)]" aria-hidden />
              <p className="font-serif text-base font-bold italic tracking-[-0.01em] text-[var(--brand-navy)] md:text-lg">
                Precision care. Minimal harm. Maximum dignity.
              </p>
            </div>
          </Reveal>

          <Reveal delay={3}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--brand-peach)] px-6 py-3.5 text-[15px] font-bold text-[#4b2c25] shadow-[0_12px_26px_rgba(218,145,114,0.24)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(218,145,114,0.3)]"
              >
                Book a private consultation <span aria-hidden>&rarr;</span>
              </Link>
              <Link
                href="/about"
                prefetch={false}
                className="inline-flex items-center justify-center rounded-lg border border-[var(--brand-blue)]/25 bg-white/90 px-6 py-3.5 text-[15px] font-bold text-[var(--brand-blue)] backdrop-blur-sm transition-colors hover:bg-[var(--brand-surface)]"
              >
                Learn about our centre
              </Link>
            </div>
          </Reveal>

          <Reveal delay={4}>
            <div className="mt-10 grid max-w-xl grid-cols-3 border-y border-border/80 py-5 backdrop-blur-[2px]">
              {[
                ['Non-invasive', 'No incision'],
                ['Organ-preserving', 'Designed for women'],
                ['Personal care', 'One dedicated team'],
              ].map(([value, label], index) => (
                <div
                  key={value}
                  className={`px-3 first:pl-0 ${index > 0 ? 'border-l border-border' : ''}`}
                >
                  <p className="text-sm font-bold text-[var(--brand-navy)] md:text-base">
                    {value}
                  </p>
                  <p className="mt-1 text-[13px] leading-5 text-muted-foreground">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal
        variant="scale"
        delay={2}
        className="relative z-10 mx-5 mt-3 h-[390px] overflow-hidden rounded-t-[2rem] md:absolute md:right-0 md:top-0 md:mx-0 md:mt-0 md:h-[700px] md:w-[64%] md:rounded-none lg:h-[760px] lg:w-[68%]"
      >
        <Image
          src={heroImage}
          alt="Advanced focused ultrasound treatment system in a private clinical suite in Nairobi"
          fill
          className="object-cover object-center"
          priority
          sizes="(max-width: 1023px) 100vw, 68vw"
        />

        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.1)_0%,rgba(27,57,91,0.08)_58%,rgba(27,57,91,0.5)_100%)] md:bg-[linear-gradient(90deg,#fff_0%,rgba(255,255,255,0.98)_12%,rgba(255,255,255,0.84)_28%,rgba(255,255,255,0.38)_48%,rgba(255,255,255,0.05)_67%,rgba(27,57,91,0.13)_100%)]"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/70 to-transparent md:hidden"
          aria-hidden
        />

        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-xl border border-white/35 bg-[var(--brand-navy)]/72 px-4 py-3 text-white shadow-2xl backdrop-blur-md md:left-auto md:w-auto md:min-w-80 lg:bottom-8 lg:right-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
              Nairobi, Kenya
            </p>
            <p className="mt-1 text-sm font-bold">Advanced non-invasive care</p>
          </div>
          <span className="ml-5 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--brand-peach)] shadow-[0_0_0_6px_rgba(238,177,148,0.2)]" aria-hidden />
        </div>
      </Reveal>
    </section>
  )
}
