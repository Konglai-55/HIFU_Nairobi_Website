import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { ArrowLeft, CalendarDays, UserRound } from 'lucide-react'
import Navbar from '@/components/navbar'
import Reveal from '@/components/reveal'
import SiteFooter from '@/components/site-footer'
import { getNewsArticle, newsArticles, newsDate } from '@/lib/news'
import { assetUrl } from '@/lib/assets'

type ArticlePageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return newsArticles
    .filter((article) => article.kind !== 'external')
    .map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = getNewsArticle(slug)

  if (!article) return {}

  return {
    title: article.title,
    alternates: { canonical: `/news/${slug}` },
    description: article.excerpt,
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = getNewsArticle(slug)

  if (!article) notFound()
  if (article.kind === 'external' && article.externalUrl) redirect(article.externalUrl)

  return (
    <>
      <Navbar />
      <main className="bg-background">
        <article>
          <header className="border-b border-border/70 bg-[var(--brand-cream)] px-5 pb-12 pt-12 md:px-6 md:pb-16 md:pt-16">
            <div className="mx-auto max-w-5xl">
              <Reveal>
                <Link
                  href="/news#news"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[var(--brand-blue)] transition hover:text-[var(--brand-navy)]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden />
                  Back to all news
                </Link>
              </Reveal>

              <Reveal delay={1}>
                <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-blue)]">
                  {article.category}
                </p>
                <h1 className="mt-5 max-w-4xl text-balance font-serif text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[var(--brand-navy)] md:text-6xl">
                  {article.title}
                </h1>
              </Reveal>

              <Reveal delay={2}>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <UserRound className="h-4 w-4 text-[var(--brand-blue)]" aria-hidden />
                    By {article.author}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-[var(--brand-blue)]" aria-hidden />
                    <time dateTime={article.date}>{newsDate(article)}</time>
                  </span>
                </div>
              </Reveal>
            </div>
          </header>

          <div className="px-5 py-10 md:px-6 md:py-14">
            <div className="mx-auto max-w-5xl">
              {article.kind === 'video' && article.videoId ? (
                <Reveal variant="scale">
                  <div className="overflow-hidden rounded-2xl bg-[var(--brand-navy)] shadow-[0_20px_55px_rgba(43,76,113,0.18)]">
                    <div className="aspect-video">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${article.videoId}`}
                        title={article.title}
                        className="h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  </div>
                  {article.externalUrl && (
                    <p className="mt-4 text-sm text-muted-foreground">
                      Having trouble playing the video?{' '}
                      <Link
                        href={article.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold text-[var(--brand-blue)] underline decoration-[var(--brand-peach)] decoration-2 underline-offset-4"
                      >
                        Watch it on YouTube
                      </Link>
                    </p>
                  )}
                </Reveal>
              ) : (
                <Reveal variant="scale">
                  <figure>
                    <div className="relative aspect-[40/21] overflow-hidden rounded-2xl bg-muted shadow-[0_20px_55px_rgba(43,76,113,0.13)]">
                      <Image
                        src={assetUrl(article.image)}
                        alt={article.imageAlt}
                        fill
                        priority
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 1024px"
                      />
                    </div>
                    <figcaption className="mt-4 text-sm leading-6 text-muted-foreground">
                      {article.imageCaption}
                      {article.sourceLabel && article.externalUrl && (
                        <>
                          {' '}Source:{' '}
                          <Link
                            href={article.externalUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-bold text-[var(--brand-blue)] underline decoration-[var(--brand-peach)] decoration-2 underline-offset-4"
                          >
                            {article.sourceLabel}
                          </Link>
                        </>
                      )}
                    </figcaption>
                  </figure>
                </Reveal>
              )}

              <div className="mx-auto mt-12 max-w-3xl md:mt-16">
                {article.body.map((block, index) => {
                  if (block.type === 'image') {
                    return (
                      <Reveal key={`${block.type}-${index}`} variant="scale">
                        <figure className="my-10 md:my-12">
                          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-[0_16px_45px_rgba(43,76,113,0.12)]">
                            <Image
                          src={assetUrl(block.src)}
                              alt={block.alt}
                              fill
                              className="object-cover"
                              sizes="(max-width: 768px) 100vw, 768px"
                            />
                          </div>
                          <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">
                            {block.caption}
                          </figcaption>
                        </figure>
                      </Reveal>
                    )
                  }

                  if (block.type === 'heading') {
                    return (
                      <Reveal key={`${block.type}-${index}`}>
                        <h2 className="mb-6 mt-14 text-balance font-serif text-3xl font-bold leading-tight text-[var(--brand-navy)] md:text-4xl">
                          {block.text}
                        </h2>
                      </Reveal>
                    )
                  }

                  if (block.type === 'quote') {
                    return (
                      <Reveal key={`${block.type}-${index}`}>
                        <blockquote className="my-10 border-l-4 border-[var(--brand-peach)] bg-[var(--brand-peach-soft)]/65 px-6 py-7 md:px-8">
                          <p className="font-serif text-xl font-bold leading-8 text-[var(--brand-navy)] md:text-2xl md:leading-9">
                            “{block.text}”
                          </p>
                          {block.attribution && (
                            <footer className="mt-4 text-sm font-bold text-[var(--brand-blue)]">
                              — {block.attribution}
                            </footer>
                          )}
                        </blockquote>
                      </Reveal>
                    )
                  }

                  return (
                    <Reveal key={`${block.type}-${index}`}>
                      <p className="mb-7 text-[1.05rem] leading-8 text-foreground/78">
                        {block.text}
                      </p>
                    </Reveal>
                  )
                })}

                <Reveal>
                  <aside className="mt-14 rounded-2xl border border-[var(--brand-blue)]/15 bg-secondary/55 p-6 md:p-8">
                    <p className="text-sm leading-7 text-muted-foreground">
                      This article is provided for general health education and does not replace an individual medical assessment. Treatment suitability varies from patient to patient.
                    </p>
                    <Link
                      href="/contact"
                      className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--brand-peach)] px-6 text-sm font-bold text-[var(--primary-foreground)] transition hover:-translate-y-0.5"
                    >
                      Talk to our care team
                    </Link>
                  </aside>
                </Reveal>
              </div>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
