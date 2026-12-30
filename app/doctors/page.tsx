import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import DoctorsSection from '@/components/doctors-section'
import SiteFooter from '@/components/site-footer'
import PageIntro from '@/components/page-intro'

export const metadata: Metadata = {
  alternates: { canonical: '/doctors' },
  title: 'Our Doctors',
  description: 'Meet the multidisciplinary specialists providing HIFU care in Nairobi.',
}

export default function DoctorsPage() {
  return <><Navbar /><main><PageIntro eyebrow="Our Doctors" title="Expert care, with time to listen." description="Meet the doctors and clinical staff bringing specialist HIFU knowledge, local women’s health experience and compassionate support together for you." note="A multidisciplinary team, united by one goal: the right care for you." primaryLabel="Book an appointment" /><DoctorsSection /></main><SiteFooter /></>
}
