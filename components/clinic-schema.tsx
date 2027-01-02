import { assetUrl } from '@/lib/assets'
import { BUILDING, CLINIC_NAME, CONTACT_EMAIL, CONTACT_PHONE_E164, FLOOR, HOURS, MAP_URL, SITE_URL, STREET_ADDRESS } from '@/lib/contact'
import type { DoctorProfile } from './doctor-profile-card'
import { socialLinks } from './social-links'
import logo from './clinic-logo.png'

const specialty = 'https://schema.org/Gynecologic'
const treatments = [
  { section: 'conditions', name: 'HIFU for uterine fibroids and adenomyosis' },
  { section: 'czf', name: 'CZF focused ultrasound for selected cervical conditions' },
].map(({ section, name }) => ({
  '@type': 'TherapeuticProcedure',
  '@id': `${SITE_URL}/services#${section}`,
  name,
  url: `${SITE_URL}/services#${section}`,
  procedureType: 'https://schema.org/NoninvasiveProcedure',
  relevantSpecialty: specialty,
}))

const clinic = {
  '@type': 'MedicalClinic',
  '@id': `${SITE_URL}/#clinic`,
  name: CLINIC_NAME,
  url: SITE_URL,
  logo: new URL(logo.src, SITE_URL).href,
  image: new URL(assetUrl('/images/hifu/hifu-system-room.jpg'), SITE_URL).href,
  telephone: `+${CONTACT_PHONE_E164}`,
  email: CONTACT_EMAIL,
  address: {
    '@type': 'PostalAddress',
    streetAddress: STREET_ADDRESS,
    addressLocality: 'Nairobi',
    addressCountry: 'KE',
  },
  hasMap: MAP_URL,
  floorLevel: FLOOR,
  containedInPlace: { '@type': 'Place', name: BUILDING, hasMap: MAP_URL },
  medicalSpecialty: specialty,
  openingHoursSpecification: HOURS.map(({ dayOfWeek, opens, closes }) => ({
    '@type': 'OpeningHoursSpecification', dayOfWeek, opens, closes,
  })),
  sameAs: socialLinks.map(({ href }) => href.split('?')[0]),
}

type Props =
  | { page: 'home' | 'contact' | 'about' | 'services' }
  | { page: 'doctors'; doctors: DoctorProfile[] }
  | { page: 'faqs'; faqs: { question: string; answer: string }[] }

function structuredData(props: Props) {
  const { page } = props
  if (page === 'home') return { ...clinic, availableService: treatments }

  const url = `${SITE_URL}/${page}`
  const webPage = { '@id': `${url}#webpage`, url, publisher: clinic, inLanguage: 'en' }
  switch (page) {
    case 'contact':
    case 'about':
      return { ...webPage, '@type': page === 'contact' ? 'ContactPage' : 'AboutPage', mainEntity: { '@id': clinic['@id'] } }
    case 'doctors':
      return {
        ...webPage,
        '@type': 'CollectionPage',
        name: 'Our Doctors',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: props.doctors.map(({ id, name, image, qualification, bio }, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': ['Person', 'IndividualPhysician', 'Physician'],
              '@id': `${url}#${id}`,
              url: `${url}#${id}`,
              name,
              image: new URL(image, SITE_URL).href,
              jobTitle: 'HIFU Specialist',
              description: `${qualification}. ${bio}`,
              affiliation: { '@id': clinic['@id'] },
            },
          })),
        },
      }
    case 'services':
      return { ...webPage, '@type': 'MedicalWebPage', name: 'HIFU Services', mainEntity: treatments }
    case 'faqs':
      return {
        ...webPage,
        '@type': ['FAQPage', 'MedicalWebPage'],
        name: 'HIFU FAQs',
        about: treatments,
        mainEntity: props.faqs.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      }
  }
}

export default function ClinicSchema(props: Props) {
  const json = JSON.stringify({ '@context': 'https://schema.org', ...structuredData(props) }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
