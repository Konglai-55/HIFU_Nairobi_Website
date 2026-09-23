'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CalendarDays, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { assetUrl } from '@/lib/assets'

export type DoctorProfile = {
  name: string
  qualification: string
  bio: string
  image: string
}

type DoctorProfileCardProps = {
  doctor: DoctorProfile
  priority?: boolean
}

export default function DoctorProfileCard({ doctor, priority = false }: DoctorProfileCardProps) {
  const [expanded, setExpanded] = useState(false)
  const profileId = `profile-${doctor.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-[var(--brand-blue)]/15 bg-card shadow-[0_16px_42px_rgba(43,76,113,0.08)] transition duration-500 hover:-translate-y-1 hover:border-[var(--brand-peach)]/55 hover:shadow-[0_26px_65px_rgba(43,76,113,0.15)] focus-within:border-[var(--brand-peach)]/55 focus-within:ring-2 focus-within:ring-[var(--brand-peach)]/55 focus-within:ring-offset-4">
      <div className="grid md:grid-cols-[minmax(17rem,0.78fr)_minmax(0,1.22fr)]">
        <div className="relative min-h-[22rem] overflow-hidden bg-[var(--brand-cream)] sm:min-h-[25rem] md:min-h-[29rem]">
          <Image
            src={assetUrl(doctor.image)}
            alt={`Portrait of ${doctor.name}`}
            fill
            priority={priority}
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transition-none"
            sizes="(max-width: 767px) 100vw, 38vw"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--brand-navy)]/20 to-transparent md:hidden" aria-hidden />
        </div>

        <div className="flex min-w-0 flex-col p-6 sm:p-8 md:p-10 lg:p-12">
          <div className="border-b border-[var(--brand-blue)]/15 pb-6">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[var(--brand-peach)]">HIFU Specialist</p>
            <h3 className="mt-3 text-balance font-serif text-3xl font-bold leading-tight text-[var(--brand-navy)] lg:text-4xl">{doctor.name}</h3>
            <p className="mt-3 text-base font-semibold leading-7 text-[var(--brand-blue)] lg:text-lg">{doctor.qualification}</p>
          </div>

          <div className="relative mt-6 pr-14 md:pr-16">
            <div
              id={profileId}
              className={`overflow-hidden transition-[max-height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${expanded ? 'max-h-[48rem]' : 'max-h-24 md:group-hover:max-h-[48rem] md:group-focus-within:max-h-[48rem]'}`}
            >
              <p className="text-base leading-7 text-muted-foreground">{doctor.bio}</p>
            </div>
            <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-card to-transparent transition-opacity duration-300 ${expanded ? 'opacity-0' : 'opacity-100 md:group-hover:opacity-0 md:group-focus-within:opacity-0'}`} aria-hidden />
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              aria-controls={profileId}
              className="absolute right-0 top-0 hidden h-11 w-11 items-center justify-center rounded-full bg-[var(--brand-surface)] text-[var(--brand-blue)] shadow-sm transition duration-500 hover:bg-[var(--brand-peach-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-peach)] md:flex"
            >
              <ChevronDown className={`h-5 w-5 transition-transform duration-500 ${expanded ? 'rotate-180' : 'group-hover:rotate-180 group-focus-within:rotate-180'}`} aria-hidden />
              <span className="sr-only">{expanded ? `Collapse ${doctor.name} profile` : `Expand ${doctor.name} profile`}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-controls={profileId}
            className="mt-4 inline-flex min-h-11 items-center justify-between rounded-lg bg-[var(--brand-surface)] px-4 text-sm font-bold text-[var(--brand-blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-peach)] md:hidden"
          >
            {expanded ? 'Show less' : 'View full profile'}
            <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden />
          </button>

          <Link href="/contact" className="mt-8 flex min-h-14 items-center justify-between gap-3 rounded-xl bg-[var(--brand-blue)] px-6 text-base font-bold text-white shadow-[0_12px_28px_rgba(43,76,113,0.16)] transition hover:bg-[var(--brand-navy)]">
            <span className="flex items-center gap-3"><CalendarDays className="h-5 w-5" aria-hidden />Book an Appointment</span>
            <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  )
}
