import Image from 'next/image'
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react'
import Reveal from './reveal'
import SectionHeading from './section-heading'
import { CONTACT_PHONE_DISPLAY, WHATSAPP_URL } from '@/lib/contact'
import { assetUrl } from '@/lib/assets'

const steps = [
  {
    step: '01',
    title: 'Initial Consultation',
    subtitle: 'Assessment & personalised care',
    description:
      'Meet with our specialist for a thorough evaluation, including imaging (ultrasound/MRI) to assess the size, location, and suitability of your fibroids or adenomyosis for HIFU treatment. This is where all your questions are answered and your personalized care path begins.',
    points: ['Specialist evaluation', 'Ultrasound / MRI review', 'Personalized care path'],
    image: '/images/hifu/consultation-exam.jpg',
    alt: 'A clinician carrying out a careful abdominal examination during consultation',
  },
  {
    step: '02',
    title: 'Evaluation & Preparation',
    subtitle: 'Safety mapping & tailored planning',
    description:
      'Following the MRI review, the HIFU specialist conducts a sonographic simulation to map a safe acoustic pathway for the ultrasound waves. Based on this, a tailored treatment plan is designed — scheduled either as a single session or staged across two sessions. To prepare your body for a safe and successful procedure, you will receive baseline laboratory tests (to confirm normal organ function) alongside clear instructions for bowel preparation and bladder training.',
    points: ['Sonographic safety simulation', 'Baseline laboratory tests', 'Bowel preparation & bladder training'],
    image: '/images/hifu/uterus-model.jpg',
    alt: 'Clinician using an anatomical model while explaining treatment preparation',
  },
  {
    step: '03',
    title: 'Treatment',
    subtitle: 'Non-invasive, communicative care',
    description:
      'The HIFU ablation is non-invasive with no surgical cuts, meaning zero blood loss. The procedure is performed under conscious sedation, allowing you to remain comfortable while maintaining continuous communication with the medical team throughout. As a day-case procedure, you can safely return home the same day and resume your daily routine right away.',
    points: ['No surgical cuts or blood loss', 'Conscious sedation & communication', 'Same-day return home'],
    image: '/images/hifu/hifu-system-room.jpg',
    alt: 'Advanced HIFU treatment system at Nairobi HIFU Treatment Centre',
  },
  {
    step: '04',
    title: 'Follow-Up & Ongoing Care',
    subtitle: 'Long-term monitoring & support',
    description:
      'Your recovery is monitored with follow-up appointments every three months to track symptom improvement and assess fibroid shrinkage. Throughout your journey, our doctors and nurses provide 24/7 round-the-clock support, ensuring a truly patient-centered, holistic care experience.',
    points: ['Reviews every three months', 'Symptom & fibroid response tracking', '24/7 clinical support'],
    image: '/news/non-invasive-ultrasound-tech-03.jpg',
    alt: 'HIFU specialist explaining the treatment system and follow-up care',
  },
]

const partners = [
  {
    name: 'Old Mutual',
    image: '/partners/old-mutual.png',
  },
  {
    name: 'GA Insurance',
    image: '/partners/ga-insurance.png',
  },
  {
    name: 'First Assurance',
    image: '/partners/first-assurance.png',
  },
  {
    name: 'Cigna Healthcare',
    image: '/partners/cigna.png',
  },
  { name: 'AAR Insurance', image: '/partners/aar.png' },
  { name: 'Britam', image: '/partners/britam.png' },
  { name: 'CIC Insurance', image: '/partners/cic.jpg' },
  { name: 'Heritage Insurance', image: '/partners/heritage.jpg' },
  { name: 'ICEA LION Group', image: '/partners/icea-lion.png' },
  { name: 'Liaison Group', image: '/partners/liaison.png' },
  { name: 'MUA', image: '/partners/mua.png' },
  { name: 'Star Discover Insurance', image: '/partners/star-discover.jpg' },
]

export default function TreatmentSection() {
  return (
    <section id="services" className="scroll-mt-24 bg-[var(--brand-surface)]">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading
          eyebrow="Treatment Process Overview"
          title="Your HIFU Journey: A Simple 4-Step Process"
          description="From your first assessment through long-term follow-up, each stage is carefully planned around safety, comfort, clear communication and continuity of care."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {steps.map((item, index) => (
            <Reveal key={item.step} delay={((index + 1) as 1 | 2 | 3 | 4)} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_12px_34px_rgba(43,76,113,0.07)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(43,76,113,0.13)]">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={assetUrl(item.image)}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(to_top,rgba(44,77,117,0.72),transparent)]" aria-hidden />
                  <span className="absolute bottom-4 left-5 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand-peach)] text-sm font-bold text-[var(--primary-foreground)] shadow-lg">
                    {item.step}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-blue)]">{item.subtitle}</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-[var(--brand-navy)]">{item.title}</h3>
                  <p className="mt-4 text-[15px] leading-7 text-muted-foreground">{item.description}</p>
                  <ul className="mt-5 flex flex-col gap-2.5" aria-label={`${item.title} includes`}>
                    {item.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-[15px] font-medium text-[var(--brand-navy)]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--brand-peach)]" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="relative min-h-[400px] overflow-hidden rounded-2xl bg-[var(--brand-surface)] shadow-[0_18px_45px_rgba(43,76,113,0.1)]">
            <Image
              src={assetUrl('/news/non-invasive-ultrasound-tech-03.jpg')}
              alt="Nairobi HIFU Treatment Centre specialist explaining the treatment system in a private clinical room"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-blue)]">Not sure what you need?</p>
              <h2 className="mt-4 text-balance text-3xl font-bold leading-tight text-[var(--brand-navy)] md:text-4xl">Start with a specialist consultation</h2>
              <p className="mt-5 max-w-xl text-pretty leading-7 text-muted-foreground">
                You do not need to arrive with all the answers. Bring your medical records or imaging, tell us what you are experiencing, and our team will help you understand the most appropriate next step.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[var(--brand-peach)] px-6 font-bold text-[var(--primary-foreground)] transition hover:-translate-y-0.5 hover:bg-[var(--brand-peach-soft)]">
                  Book a consultation <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[var(--brand-blue)] px-6 font-bold text-[var(--brand-blue)] transition hover:bg-[var(--secondary)]">
                  <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp {CONTACT_PHONE_DISPLAY}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-20">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-blue)]">Our Partners</p>
          <h2 className="mt-3 text-3xl font-bold text-[var(--brand-navy)]">Supporting smoother access to care</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted-foreground">We work with established insurance partners to help make your care journey clearer and more coordinated.</p>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {partners.map((partner, index) => (
            <Reveal key={partner.name} delay={(((index % 4) + 1) as 1 | 2 | 3 | 4)}>
              <div className="flex min-h-28 items-center justify-center rounded-xl border border-border bg-card p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-peach)] hover:shadow-md">
                  <Image src={assetUrl(partner.image)} alt={`${partner.name} logo`} width={220} height={70} className="h-12 w-auto max-w-full object-contain" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
