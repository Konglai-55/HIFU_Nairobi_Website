import ClinicSchema from '@/components/clinic-schema'
import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import TreatmentSection from '@/components/treatment-section'
import SiteFooter from '@/components/site-footer'
import PageIntro from '@/components/page-intro'
import ConditionsSection from '@/components/conditions-section'
import CzfSection from '@/components/czf-section'
import ClinicalResearchSection from '@/components/clinical-research-section'

export const metadata: Metadata = {
  alternates: { canonical: '/services' },
  title: 'HIFU Services',
  description: 'Explore HIFU treatment for uterine fibroids and adenomyosis, plus CZF focused ultrasound care for selected cervical conditions in Nairobi.',
}

export default function ServicesPage() {
  return (
    <>
      <ClinicSchema page="services" />
      <Navbar />
      <main>
        <PageIntro
          variant="immersive"
          eyebrow="Our Services"
          title="A gentler path to feeling like yourself again."
          description="From your first private conversation to image-guided treatment and recovery, we explain every step and shape your care around you."
          image="/images/hifu/hifu-system-room.jpg"
          imageAlt="Advanced non-invasive HIFU treatment system"
          note="No pressure, no rushed decisions—just clear answers and thoughtful support."
          primaryLabel="Book a private consultation"
        />
        <ConditionsSection />
        <CzfSection />
        <TreatmentSection />
        <ClinicalResearchSection />
      </main>
      <SiteFooter />
    </>
  )
}
