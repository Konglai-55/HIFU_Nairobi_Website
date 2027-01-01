import ClinicSchema from '@/components/clinic-schema'
import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import SiteFooter from '@/components/site-footer'
import ContactFooter from '@/components/contact-footer'
import PageIntro from '@/components/page-intro'
import { WHATSAPP_URL } from '@/lib/contact'

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact & Appointments',
  description: 'Contact Nairobi HIFU Treatment Centre or request an appointment with our specialist team.',
}

export default function ContactPage() {
  return <><ClinicSchema page="contact" /><Navbar /><main><PageIntro eyebrow="Contact Us" title="Start with a private, caring conversation." description="Share what has been on your mind. Our patient care team will listen, answer your questions and help you arrange the right next step." note="Your questions are welcome, and your privacy is always respected." primaryLabel="Chat with our care team on WhatsApp" primaryHref={WHATSAPP_URL} /><ContactFooter /></main><SiteFooter /></>
}
