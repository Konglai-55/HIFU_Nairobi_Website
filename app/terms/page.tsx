import type { Metadata } from 'next'
import Link from 'next/link'
import SiteNotice from '@/components/site-notice'

export const metadata: Metadata = {
  alternates: { canonical: '/terms' },
  title: 'Terms of Service',
  description: 'How to use the Nairobi HIFU Treatment Centre website, request a consultation and contact the team.',
}

const sections = [
  {
    title: 'Information on this website',
    text: 'Our articles, videos and patient stories are for general information. A clinician needs to assess your circumstances before recommending care. Individual experiences vary. Please contact local emergency services for urgent help. The online form is for routine appointments.',
  },
  {
    title: 'Requesting an appointment',
    text: 'Provide accurate contact details for yourself or someone you have permission to assist. A reference number means we received your request. Your visit is booked once our team confirms a date and time with you. If you need to change or cancel, please contact us with your reference.',
  },
  {
    title: 'Fees and insurance',
    text: 'Please confirm costs and insurance arrangements with the centre and your insurer before your visit. A logo on the site does not guarantee coverage. We do not collect payments through the appointment form.',
  },
  {
    title: 'Your information',
    text: <>Use the scheduling note for appointment preferences only. Keep medical records and payment information out of the form. Our <Link className="font-semibold underline underline-offset-4" href="/privacy">Privacy Notice</Link> explains how we handle your details and how to contact us about your rights.</>,
  },
  {
    title: 'Using our website',
    text: 'You may read and share links for personal use. Please ask before republishing photographs, patient stories or other content. Respect other visitors’ privacy and avoid sending spam, false requests or material that disrupts the service.',
  },
  {
    title: 'Other websites and changes',
    text: 'Maps, videos, news articles and messaging services may be supplied by other organisations. Their own terms apply when you use them. We may update these website terms as our services change. The date below identifies the latest revision.',
  },
]

export default function TermsPage() {
  return (
    <SiteNotice
      eyebrow="Using this website"
      title="Terms of Service"
      intro="These terms apply when you visit the Nairobi HIFU Treatment Centre website or request an appointment online."
      sections={sections}
    />
  )
}
