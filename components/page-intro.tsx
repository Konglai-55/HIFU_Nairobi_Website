'use client'

import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/reveal'
import { assetUrl } from '@/lib/assets'

type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
  image?: string
  imageAlt?: string
  note?: string
  primaryLabel?: string
  primaryHref?: string
  variant?: 'card' | 'immersive'
}

export default function PageIntro({
  eyebrow,
  title,
  description,
  image,
  imageAlt = '',
  note = 'Care that listens, explains and stays with you.',
  primaryLabel = 'Talk to our care team',
  primaryHref = '/contact',
  variant = 'card',
}: PageIntroProps) {
  const primaryIsExternal = primaryHref.startsWith('http')
  const resolvedImage = image ? assetUrl(image) : undefined

  if (variant === 'immersive' && resolvedImage) {
    return (
      <section className="relative overflow-hidden border-b border-[var(--brand-peach)]/15 bg-white md:min-h-[620px] lg:min-h-[680px]">
        <div
          className="pointer-events-none absolute -left-28 top-10 h-64 w-64 rounded-full bg-[var(--brand-peach)]/10 blur-3xl"
          aria-hidden
        />

        <div className="relative z-20 mx-auto flex max-w-7xl items-center px-5 pb-8 pt-14 md:min-h-[620px] md:px-6 md:py-16 lg:min-h-[680px] lg:py-20">
          <div className="w-full md:max-w-[62%] lg:max-w-[56%]">
            <Reveal>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-blue)]">
                <span className="h-px w-9 bg-[var(--brand-peach)]" aria-hidden />
                {eyebrow}
              </div>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="page-title mt-6 max-w-2xl font-serif text-4xl font-bold text-[var(--brand-navy)] md:text-5xl lg:text-[3.5rem]">
                {title}
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-muted-foreground md:text-lg">
                {description}
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-8 flex flex-col items-start gap-5 lg:flex-row lg:items-center">
                <Link
                  href={primaryHref}
                  target={primaryIsExternal ? '_blank' : undefined}
                  rel={primaryIsExternal ? 'noreferrer' : undefined}
                  className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[var(--brand-peach)] px-6 text-sm font-bold text-[var(--primary-foreground)] shadow-[0_12px_28px_rgba(213,143,109,0.24)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(213,143,109,0.3)]"
                >
                  {primaryLabel} <span className="ml-2" aria-hidden>&rarr;</span>
                </Link>
                <p className="max-w-xs border-l-2 border-[var(--brand-peach)] pl-4 text-sm leading-6 text-muted-foreground">
                  {note}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal
          variant="scale"
          delay={2}
          className="relative z-10 mx-5 mt-3 h-[380px] overflow-hidden rounded-t-[2rem] md:absolute md:right-0 md:top-0 md:mx-0 md:mt-0 md:h-[620px] md:w-[64%] md:rounded-none lg:h-[680px] lg:w-[68%]"
        >
          <Image
            src={resolvedImage}
            alt={imageAlt}
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 767px) 100vw, 68vw"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(27,57,91,0.06)_55%,rgba(27,57,91,0.5)_100%)] md:bg-[linear-gradient(90deg,#fff_0%,rgba(255,255,255,0.98)_12%,rgba(255,255,255,0.84)_29%,rgba(255,255,255,0.38)_49%,rgba(255,255,255,0.04)_68%,rgba(27,57,91,0.14)_100%)]"
            aria-hidden
          />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/70 to-transparent md:hidden" aria-hidden />
          <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/35 bg-[var(--brand-navy)]/76 px-5 py-4 text-white shadow-2xl backdrop-blur-md md:bottom-8 md:left-auto md:right-8 md:max-w-sm">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/65">
              Nairobi HIFU Treatment Centre
            </p>
            <p className="mt-1 font-serif text-lg font-bold">You deserve to feel heard.</p>
          </div>
        </Reveal>
      </section>
    )
  }

  return (
    <section className="overflow-hidden border-b border-[var(--brand-peach)]/15 bg-[var(--brand-cream)]">
      <div className={`mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:px-6 md:py-16 ${resolvedImage ? 'lg:grid-cols-[0.92fr_1.08fr] lg:py-20' : 'lg:grid-cols-[1fr_0.55fr] lg:py-20'}`}>
        <div className="max-w-2xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-peach-soft)] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-navy)]">
              <span className="h-2 w-2 rounded-full bg-[var(--brand-peach)]" aria-hidden />
              {eyebrow}
            </div>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="page-title mt-6 font-serif text-4xl font-bold text-[var(--brand-navy)] md:text-5xl lg:text-[3.5rem]">{title}</h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-muted-foreground md:text-lg">{description}</p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href={primaryHref} target={primaryIsExternal ? '_blank' : undefined} rel={primaryIsExternal ? 'noreferrer' : undefined} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--brand-peach)] px-6 text-sm font-bold text-[var(--primary-foreground)] shadow-[0_10px_25px_rgba(213,143,109,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[var(--brand-peach-soft)]">{primaryLabel}</Link>
              <p className="max-w-xs border-l-2 border-[var(--brand-peach)] pl-4 text-sm leading-6 text-muted-foreground">{note}</p>
            </div>
          </Reveal>
        </div>

        {resolvedImage ? (
          <Reveal variant="scale" className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-card shadow-[0_24px_60px_rgba(43,76,113,0.12)]">
              <Image src={resolvedImage} alt={imageAlt} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 52vw" />
            </div>
            <div className="absolute -bottom-4 left-5 right-5 rounded-2xl border border-[var(--brand-peach)]/20 bg-background/95 px-5 py-4 shadow-lg backdrop-blur-sm md:left-8 md:right-auto md:max-w-sm">
              <p className="font-serif text-lg font-bold text-[var(--brand-navy)]">You deserve to feel heard.</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">Clear guidance and thoughtful care, at every step.</p>
            </div>
          </Reveal>
        ) : (
          <Reveal variant="scale" className="hidden lg:block">
            <div className="rounded-[2rem] border border-[var(--brand-peach)]/20 bg-background p-8 shadow-[0_20px_50px_rgba(43,76,113,0.08)]">
              <p className="font-serif text-2xl font-bold leading-snug text-[var(--brand-navy)]">A gentler way to begin your care journey.</p>
              <div className="mt-6 h-1 w-16 rounded-full bg-[var(--brand-peach)]" />
              <p className="mt-5 text-sm leading-6 text-muted-foreground">Private, respectful and centred around your questions.</p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
