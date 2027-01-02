import ClinicSchema from '@/components/clinic-schema'
import Image from 'next/image'
import { Award } from 'lucide-react'
import DoctorProfileCard, { type DoctorProfile } from './doctor-profile-card'
import Reveal from './reveal'
import { assetUrl } from '@/lib/assets'

const doctors = [
  {
    id: 'dr-james-amenge',
    name: 'Dr. James Amenge',
    qualification: 'MBChB, MMed (Obs & Gyn)',
    bio: 'Dr. James Amenge is a Kenyan obstetrician and gynecologist, currently serving as a consultant at Kenyatta National Hospital and honorary lecturer at the University of Nairobi. He leads units in critical care and labor ward management, and has co-authored multiple research studies and publications in women’s health. With experience in clinical mentorship, surgical care, and maternal health advocacy, he remains actively involved in national research trials and medical education. He has also trained as a HIFU specialist in China.',
    image: assetUrl('/images/doctors/dr-maina-ngoigo-2026.jpg'),
  },
  {
    id: 'dr-maina-ngoigo',
    name: 'Dr. Maina Ngoigo',
    qualification: 'MBChB, MMed (Obs & Gyn)',
    bio: 'Dr. Maina Ngoigo is an obstetrician and gynecologist and a HIFU specialist with a special interest in Sexual and Reproductive Health and Rights (SRHR). He is passionate and committed to advancing equitable reproductive health services for all women, making care accessible and affordable through technology-based approaches such as HIFU.',
    image: assetUrl('/images/doctors/dr-james-amenge.jpg'),
  },
  {
    id: 'dr-evelyn-ndinda',
    name: 'Dr. Evelyn Ndinda',
    qualification: 'MBChB, MMed (Obs & Gyn)',
    bio: 'Dr. Evelyn Ndinda Muthoka is a graduate of the University of Nairobi School of Medicine with a master’s degree in Obstetrics and Gynecology. She has been actively involved in reproductive health for more than 10 years and is an ambassador for safe motherhood and a positive pregnancy experience. She has also trained as a HIFU specialist. She is passionate about fertility and menopause and desires to increase health education in these areas.',
    image: assetUrl('/images/doctors/dr-evelyn-ndinda.png'),
  },
  {
    id: 'dr-wang-chao',
    name: 'Dr. Wang Chao',
    qualification: 'MBBS, M.D. of Medicine',
    bio: 'Dr. Wang, originating from Chongqing, China—the birthplace of Haifu technology—is a distinguished HIFU Senior Specialist with extensive experience in non-invasive therapeutic ultrasound. He has personally performed and assisted in over 3,000 cases. Now in Nairobi, Dr. Wang focuses on coaching and training doctors in advanced HIFU techniques, ensuring top-tier patient care and medical excellence.',
    image: assetUrl('/images/doctors/dr-wang-chao.png'),
  },
  {
    id: 'dr-mugambi-jackline',
    name: 'Dr. Mugambi Jackline',
    qualification: 'MBChB, MMed (Obs & Gyn)',
    bio: 'I’m Dr. Mugambi Jackline Wanjiku, a board-certified obstetrician, gynecologist, and HIFU specialist with a passion for advancing women’s health through cutting-edge technology and compassionate care. My journey into women’s health began with a simple observation: women carry their health burdens silently, whether it’s period pain dismissed as “normal” or fertility struggles that are not openly discussed. Obstetrics and gynecology offered me not just the science and precision I love, but the human connection I value most. Each patient I meet is a reminder of why I chose this field—to advocate, educate, and care deeply. My goal is to walk beside you, not just as a doctor, but as a trusted partner in your health journey.',
    image: assetUrl('/images/doctors/dr-mugambi-jackline.jpg'),
  },
  {
    id: 'dr-bai-zhenyu',
    name: 'Dr. Bai Zhenyu',
    qualification: 'Intermediate HIFU Ablation Physician',
    bio: 'Dr. Bai Zhenyu is an intermediate HIFU ablation physician and a graduate of Chongqing Medical University. He began practising High-Intensity Focused Ultrasound (HIFU) tumour ablation in 2019 and has performed more than 5,000 ultrasound ablation treatments for benign and malignant conditions. His expertise includes benign gynaecological conditions such as uterine fibroids, adenomyosis, caesarean scar pregnancy and abdominal wall endometriosis, as well as breast fibroadenomas, benign prostatic hyperplasia (BPH), and malignancies including liver, pancreatic and prostate cancer. He has particular expertise in ultrasound ablation for BPH. He has provided clinical technical guidance and training in ultrasound ablation at the National Engineering Research Center for Ultrasound Medicine, Chongqing Haifu Hospital, the First Affiliated Hospital of Chongqing Medical University, Suining Central Hospital, the Three Gorges Hospital Affiliated to Chongqing University, Zigong Fourth People’s Hospital and the Third Xiangya Hospital of Central South University. He currently provides technical support and clinical training at the Nairobi HIFU Treatment Centre in Kenya.',
    image: assetUrl('/images/doctors/dr-bai-zhenyu.jpg'),
  },
] satisfies DoctorProfile[]

const doctorsByDisplayOrder = [doctors[1]!, doctors[0]!, ...doctors.slice(2)]

const staff = [
  { name: 'Faith Kiio', role: 'Partner Anaesthesiologist', image: '/images/team/faith-kiio.png' },
  { name: 'Mercy Gakara', role: 'Full time Nurse', image: '/images/team/mercy-gakara.png' },
]

export default function DoctorsSection() {
  return (
    <>
      <ClinicSchema page="doctors" doctors={doctorsByDisplayOrder} />
      <section className="bg-[var(--brand-surface)] px-5 py-20 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-blue)]">Our Doctors</p>
              <h2 className="mt-4 text-balance font-serif text-3xl font-bold text-[var(--brand-navy)] md:text-5xl">Meet doctors who are experts in HIFU</h2>
              <p className="mt-5 text-pretty leading-7 text-muted-foreground">Experienced specialists offering clear guidance, thoughtful answers and considerate care at every stage.</p>
            </div>
          </Reveal>

          <div className="mt-12 flex flex-col gap-8">
            {doctorsByDisplayOrder.map((doctor, index) => (
              <Reveal key={doctor.name} delay={((index % 3) + 1) as 1 | 2 | 3}>
                <DoctorProfileCard doctor={doctor} priority={index < 2} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--brand-cream)] px-5 py-20 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal><div className="max-w-xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-blue)]">Our Staff</p><h2 className="mt-4 text-balance font-serif text-3xl font-bold text-[var(--brand-navy)] md:text-5xl">Meet our care team</h2><p className="mt-5 leading-7 text-muted-foreground">The people who help make every visit feel safe, comfortable and thoughtfully supported.</p></div></Reveal>
          <div className="mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
            {staff.map((member, index) => (
              <Reveal key={member.name} delay={(index + 1) as 1 | 2}>
                <article className="flex items-center gap-5 rounded-3xl border border-[var(--brand-peach)]/20 bg-background p-4 shadow-[0_12px_30px_rgba(43,76,113,0.06)]">
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-[var(--brand-surface)]"><Image src={assetUrl(member.image)} alt={`Portrait of ${member.name}`} fill loading="eager" className="object-cover object-top" sizes="112px" /></div>
                  <div><Award className="h-5 w-5 text-[var(--brand-peach)]" aria-hidden="true" /><h3 className="mt-2 font-serif text-xl font-bold text-[var(--brand-navy)]">{member.name}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{member.role}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
