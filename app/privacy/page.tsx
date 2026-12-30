import type { Metadata } from 'next'
import SiteNotice from '@/components/site-notice'

export const metadata: Metadata = {
  alternates: { canonical: '/privacy' },
  title: 'Privacy Notice',
  description: 'How Nairobi HIFU Treatment Centre handles appointment requests and anonymous website usage data.',
}

const sections = [
  {
    title: 'Appointment information',
    text: 'If you choose to request an appointment online, we ask for your name, phone number, email and the service you want. We use them to contact you and organise your visit. You can leave the scheduling note blank. Please keep medical reports, identification numbers and payment details out of this form.',
  },
  {
    title: 'How it is protected',
    text: 'Our website is hosted on a server outside Kenya. With your consent, your request is sent over an encrypted connection and encrypted before storage on the server. Staff sign in to manage appointments. You can call us instead if you prefer to arrange your visit by phone.',
  },
  {
    title: 'Website statistics',
    text: 'We use a random identifier stored in your browser, page paths, device category and referral domain to count visits. Appointment answers and IP addresses are excluded from those statistics. You can clear the identifier in your browser. We respect the Do Not Track setting. Our web server may log network addresses to run and protect this site.',
  },
  {
    title: 'Sharing and retention',
    text: 'Information is used by authorised Nairobi HIFU Treatment Centre personnel for care coordination and website operations. Our hosting provider supplies the infrastructure. Access to records is limited to authorised personnel. Encrypted daily backup copies are kept for 30 days. Contact us to ask about the retention period for your appointment information.',
  },
  {
    title: 'Maps, video and messaging',
    text: 'Google Maps and YouTube may receive your IP address and browser details when embedded content loads. If you follow a link to WhatsApp or another social platform, its own privacy policy applies.',
  },
  {
    title: 'Your choices',
    text: 'You can ask to see or correct your information, withdraw your consent, object to processing or request deletion. Please quote your booking reference when contacting us. We may need to check your identity and keep records where required. You can raise a concern with the Office of the Data Protection Commissioner in Kenya.',
  },
]

export default function PrivacyPage() {
  return (
    <SiteNotice
      eyebrow="Your information"
      title="Privacy Notice"
      intro="This notice explains how Nairobi HIFU Treatment Centre handles appointment requests and website visits."
      sections={sections}
    />
  )
}
