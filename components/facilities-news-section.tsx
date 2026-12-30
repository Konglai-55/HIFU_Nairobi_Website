'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, CalendarDays, Play, UserRound } from 'lucide-react'
import { newsArticles, newsDate, type NewsArticle } from '@/lib/news'
import Reveal from './reveal'
import SectionHeading from './section-heading'
import { assetUrl } from '@/lib/assets'

function newsLink(article: NewsArticle) {
  if (article.kind === 'external' && article.externalUrl) {
    return { href: article.externalUrl, target: '_blank', rel: 'noreferrer' }
  }
  return { href: `/news/${article.slug}` }
}

function action(article: NewsArticle) {
  if (article.kind === 'external') return `Read on ${article.author}`
  return article.kind === 'video' ? 'Watch video' : 'Read the full article'
}

export default function FacilitiesNewsSection() {
  const featured = newsArticles[0]
  const moreArticles = newsArticles.slice(1)

  if (!featured) return null

  return (
    <section id="news" className="bg-[var(--brand-surface)] px-5 py-20 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Latest News"
          title="Stories, guidance &amp; patient education"
          description="Clinical insight and thoughtful reporting to help women understand non-invasive treatment options."
        />

        <Reveal as="article" variant="scale">
          <Link
            {...newsLink(featured)}
            className="group grid overflow-hidden rounded-[1.75rem] border border-border/70 bg-card shadow-[0_16px_48px_rgba(43,76,113,0.1)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(43,76,113,0.16)] lg:grid-cols-[1.08fr_0.92fr]"
          >
            <div className="relative min-h-[320px] overflow-hidden lg:min-h-[510px]">
              <Image
                src={assetUrl(featured.image)}
                alt={featured.imageAlt}
                fill
                className="object-cover transition duration-700 group-hover:scale-[1.025]"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-navy)]/35 via-transparent to-transparent" aria-hidden />
              <span className="absolute left-5 top-5 rounded-full border border-white/45 bg-[var(--brand-navy)]/72 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md md:left-7 md:top-7">
                {featured.category}
              </span>
            </div>

            <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-[var(--brand-blue)]" aria-hidden />
                  <time dateTime={featured.date}>{newsDate(featured)}</time>
                </span>
                <span className="inline-flex items-center gap-2">
                  <UserRound className="h-4 w-4 text-[var(--brand-blue)]" aria-hidden />
                  By {featured.author}
                </span>
              </div>

              <h2 className="mt-6 text-balance font-serif text-3xl font-bold leading-tight text-[var(--brand-navy)] transition-colors group-hover:text-[var(--brand-blue)] md:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-5 text-pretty text-base leading-7 text-muted-foreground md:text-lg">
                {featured.excerpt}
              </p>

              <span className="mt-9 inline-flex items-center gap-3 self-start border-b-2 border-[var(--brand-peach)] pb-1 text-sm font-bold text-[var(--brand-blue)]">
                {action(featured)}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </div>
          </Link>
        </Reveal>

        {moreArticles.length > 0 && (
          <div className="mt-7 grid gap-7 md:grid-cols-2">
            {moreArticles.map((article, index) => {
              return (
                <Reveal
                  key={article.slug}
                  as="article"
                  delay={((index % 4) + 1) as 1 | 2 | 3 | 4}
                >
                  <Link
                    {...newsLink(article)}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-[0_12px_38px_rgba(43,76,113,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(43,76,113,0.14)]"
                  >
                    <div className="relative aspect-video overflow-hidden bg-[var(--brand-navy)]">
                      <Image
                      src={assetUrl(article.image)}
                        alt={article.imageAlt}
                        fill
                        unoptimized={article.kind === 'video'}
                        className="object-cover transition duration-700 group-hover:scale-[1.035]"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-navy)]/42 via-transparent to-transparent" aria-hidden />
                      <span className="absolute left-5 top-5 rounded-full border border-white/35 bg-[var(--brand-navy)]/75 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                        {article.category}
                      </span>
                      {article.kind === 'video' && (
                        <span className="absolute inset-0 grid place-items-center" aria-hidden>
                          <span className="grid h-16 w-16 place-items-center rounded-full bg-[var(--brand-peach)] text-[var(--primary-foreground)] shadow-xl transition-transform group-hover:scale-110">
                            <Play className="ml-1 h-6 w-6 fill-current" />
                          </span>
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-7 md:p-8">
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-2">
                          <CalendarDays className="h-4 w-4 text-[var(--brand-blue)]" aria-hidden />
                          <time dateTime={article.date}>{newsDate(article)}</time>
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <UserRound className="h-4 w-4 text-[var(--brand-blue)]" aria-hidden />
                          {article.author}
                        </span>
                      </div>
                      <h2 className="mt-5 text-balance font-serif text-2xl font-bold leading-tight text-[var(--brand-navy)] transition-colors group-hover:text-[var(--brand-blue)] md:text-3xl">
                        {article.title}
                      </h2>
                      <p className="mt-4 leading-7 text-muted-foreground">
                        {article.excerpt}
                      </p>
                      <span className="mt-7 inline-flex items-center gap-2 self-start text-sm font-bold text-[var(--brand-blue)]">
                        {action(article)}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
