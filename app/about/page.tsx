import ClinicSchema from '@/components/clinic-schema'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Reveal from '@/components/reveal'
import SiteFooter from '@/components/site-footer'
import PageIntro from '@/components/page-intro'
import { STREET_ADDRESS, MAP_EMBED, DIRECTIONS_URL } from '@/lib/contact'
import { assetUrl } from '@/lib/assets'

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About Us',
  description: 'Learn about Nairobi HIFU Treatment Centre, our story, and the values guiding our non-invasive care for uterine fibroids and adenomyosis.',
}

const values = [
  {
    number: '01.',
    title: 'Compassion',
    text: 'We aim at understanding and caring for patients and colleague’s needs and wants, by attentive listening and putting ourselves in people’s shoes.',
  },
  {
    number: '02.',
    title: 'Progression',
    text: 'We want to keep adapting to different situations, with a desire to learn and striving to be better. Learning new trends and technologies in the industry.',
  },
  {
    number: '03.',
    title: 'Respect',
    text: 'Respect everyone we meet and treat them like we want to be treated. Whether it is a colleague or a patient, understanding and respect matter.',
  },
  {
    number: '04.',
    title: 'Courage',
    text: 'We are the experts in our field. Therefore, it is important to have the courage to do what is right knowing that it is for the better good of the person ahead.',
  },
]

export default function AboutPage() {
  return (
    <main className="bg-background">
      <ClinicSchema page="about" />
      <Navbar />

      <PageIntro
        variant="immersive"
        eyebrow="About Us"
        title="Care that feels personal, gentle and understood."
        description="A professional team of obstetricians and gynaecologists bringing experience, advanced HIFU technology and attentive women’s healthcare together in Nairobi."
        image="/images/hifu/hifu-system-room.jpg"
        imageAlt="Focused ultrasound treatment equipment in a private clinical suite"
        note="Professional care shaped by teamwork, compassion and respect for every woman."
        primaryLabel="Meet our story"
        primaryHref="#story"
      />

      <section id="story" className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-6 lg:grid-cols-[1.02fr_0.98fr]">
          <Reveal variant="scale">
            <div className="relative aspect-[4/5] max-h-[720px] overflow-hidden rounded-3xl bg-muted shadow-[0_24px_65px_rgba(43,76,113,0.12)]">
              <Image
                src={assetUrl('/images/hifu/uterus-model.jpg')}
                alt="Clinician holding an anatomical uterus model during patient education"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-x-5 bottom-5 rounded-xl bg-[var(--brand-navy)]/90 p-5 text-[var(--background)] backdrop-blur-sm md:inset-x-7 md:bottom-7">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-peach)]">Focused care, advanced technology</p>
                <p className="mt-2 text-sm leading-6 text-[var(--background)]/75">Clear education helps every patient understand her diagnosis and treatment options.</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-blue)]">Our Story</p>
              <h2 className="mt-4 text-balance font-serif text-3xl font-bold leading-tight text-[var(--brand-navy)] md:text-5xl">
                Committed to Providing Excellent &amp; Non-invasive Care to Our Patients
              </h2>
            </Reveal>
            <Reveal delay={1}>
              <div className="mt-7 flex flex-col gap-5 text-base leading-7 text-muted-foreground">
                <p>We are a team of professional obstetricians and gynaecologists with extensive experience with the latest trends and technologies in the HIFU section providing the best care possible.</p>
                <p>We are known for the most affordable, painless and targeted non-invasive treatments to our uterine fibroids and adenomyosis patients. Regardless of your gynaecological condition, we assure the best help in a comfortable and friendly environment. We&apos;ve built relationships with thousands of clients for simple consultations and surgeries too.</p>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="mt-9 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[var(--brand-peach-soft)] p-5"><strong className="block text-lg text-[var(--brand-navy)]">Non-invasive</strong><span className="mt-1 block text-sm leading-6 text-muted-foreground">Care designed without an incision.</span></div>
                <div className="rounded-xl bg-secondary p-5"><strong className="block text-lg text-[var(--brand-navy)]">Patient-centred</strong><span className="mt-1 block text-sm leading-6 text-muted-foreground">A comfortable, friendly environment.</span></div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[var(--brand-surface)] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-blue)]">Our Values</p>
              <h2 className="mt-4 text-balance font-serif text-3xl font-bold text-[var(--brand-navy)] md:text-5xl">Our Work Is Heavily Shaped by Our Core Values</h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={((index % 4) + 1) as 1 | 2 | 3 | 4}>
                <article className="group flex h-full gap-5 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand-peach)] hover:shadow-[0_18px_45px_rgba(43,76,113,0.1)] md:gap-7 md:p-8">
                  <span className="font-serif text-2xl font-bold text-[var(--brand-peach)] transition-transform duration-300 group-hover:translate-x-1" aria-hidden>{value.number}</span>
                  <div>
                    <h3 className="text-xl font-bold text-[var(--brand-navy)] md:text-2xl">{value.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground md:text-base md:leading-7">{value.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="location" aria-labelledby="location-title" className="mx-auto grid scroll-mt-20 max-w-7xl items-center gap-8 border-b border-border px-5 py-16 md:px-6 md:py-20 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-blue)]">Our location</p>
          <h2 id="location-title" className="mt-4 font-serif text-3xl font-bold text-[var(--brand-navy)] md:text-4xl">Find us in Nairobi</h2>
          <address className="mt-6 text-balance text-lg not-italic leading-8 text-[var(--brand-navy)]">
            {STREET_ADDRESS}<br />Nairobi, Kenya
          </address>
          <p className="mt-3 leading-7 text-muted-foreground">Landmark Plaza is opposite The Nairobi Hospital. You’ll find our centre on the first floor.</p>
          <a href={DIRECTIONS_URL} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 font-bold text-[var(--brand-blue)] underline underline-offset-4">
            Get directions to Landmark Plaza <span aria-hidden>↗</span>
          </a>
        </div>
        <iframe title="Map of Landmark Plaza on Argwings Kodhek Road in Nairobi" src={MAP_EMBED}
          loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
          className="h-72 w-full rounded-2xl border border-border bg-muted md:h-96" />
      </section>

      <section className="bg-background py-16 md:py-20">
        <Reveal className="mx-auto max-w-4xl px-5 text-center md:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-blue)]">Begin with a conversation</p>
          <h2 className="mt-4 text-balance font-serif text-3xl font-bold text-[var(--brand-navy)] md:text-4xl">Let our team help you understand your options.</h2>
          <Link href="/contact" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-[var(--brand-peach)] px-7 text-sm font-bold text-[var(--primary-foreground)] transition hover:-translate-y-0.5 hover:bg-[var(--brand-peach-soft)]">Book a consultation</Link>
        </Reveal>
      </section>

      <SiteFooter />
    </main>
  )
}
