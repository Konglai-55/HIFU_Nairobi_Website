import ClinicSchema from '@/components/clinic-schema'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import AboutSection from '@/components/about-section'
import SiteFooter from '@/components/site-footer'
import ConditionsSection from '@/components/conditions-section'
import PatientStoriesSection from '@/components/patient-stories-section'

const pathways = [
  { title: 'Services', text: 'Understand consultation, planning, HIFU treatment and recovery.', href: '/services' },
  { title: 'Our Doctors', text: 'Meet the multidisciplinary specialists coordinating your care.', href: '/doctors' },
  { title: 'Questions Answered', text: 'Learn about eligibility, treatment day, recovery and insurance.', href: '/faqs' },
]

export const metadata = { alternates: { canonical: '/' } }

export default function Home() {
  return (
    <>
      <ClinicSchema page="home" />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ConditionsSection />
        <PatientStoriesSection />
        <section className="bg-[var(--brand-surface)] px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--brand-blue)]">Explore Nairobi HIFU Treatment Centre</p><h2 className="mt-3 text-balance text-3xl font-bold text-[var(--brand-navy)] md:text-5xl">Find the information you need</h2></div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">{pathways.map((item, index) => <Link key={item.title} href={item.href} className="group rounded-2xl border border-border bg-card p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-peach)] hover:shadow-lg"><span className="text-sm font-bold text-[var(--brand-peach)]">0{index + 1}</span><h3 className="mt-5 text-2xl font-bold text-[var(--brand-navy)]">{item.title}</h3><p className="mt-3 leading-7 text-muted-foreground">{item.text}</p><span className="mt-6 inline-flex font-bold text-[var(--brand-blue)] transition-transform group-hover:translate-x-1">Explore page →</span></Link>)}</div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
