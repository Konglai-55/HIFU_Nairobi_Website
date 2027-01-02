import ClinicSchema from '@/components/clinic-schema'
import type { Metadata } from 'next'
import { Children, isValidElement, type ReactNode } from 'react'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import SiteFooter from '@/components/site-footer'
import PageIntro from '@/components/page-intro'

type Faq = {
  question: string
  answer: ReactNode
}

function answerText(node: ReactNode): string {
  return Children.toArray(node).map(child =>
    isValidElement<{ children?: ReactNode }>(child) ? answerText(child.props.children) : String(child)
  ).join(' ').replace(/\s+/g, ' ').trim()
}

const BenefitList = ({ children }: { children: ReactNode }) => (
  <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-[var(--brand-peach)]">{children}</ul>
)

const faqs: Faq[] = [
  {
    question: 'What is HIFU treatment for fibroids?',
    answer: (
      <div className="flex flex-col gap-3">
        <p>High-Intensity Focused Ultrasound (HIFU) is a non-invasive, organ-sparing thermal ablation procedure for uterine fibroids.</p>
        <p>The HIFU system focuses high-intensity ultrasound beams from outside the body onto the targeted tissue. This energy heats and ablates the abnormal tissue without an incision and is designed to avoid damage to nearby healthy tissue. After treatment, the body&apos;s immune system gradually absorbs the ablated tissue.</p>
      </div>
    ),
  },
  {
    question: 'What are the key benefits of HIFU for fibroids?',
    answer: (
      <BenefitList>
        <li><strong className="text-[var(--brand-navy)]">Non-surgical and scar-free:</strong> No incisions or stitches.</li>
        <li><strong className="text-[var(--brand-navy)]">Slight discomfort with conscious sedation:</strong> The procedure is performed while the patient remains awake.</li>
        <li><strong className="text-[var(--brand-navy)]">Quick recovery:</strong> Many patients resume light daily activities the same day.</li>
        <li><strong className="text-[var(--brand-navy)]">Preserves the uterus:</strong> An important option for women who wish to protect their fertility and reproductive health.</li>
      </BenefitList>
    ),
  },
  {
    question: 'How effective is HIFU in treating fibroids?',
    answer: (
      <div className="flex flex-col gap-3">
        <p>HIFU is a highly effective, non-invasive fibroid treatment. Studies show meaningful symptom relief and fibroid shrinkage for many eligible patients.</p>
        <BenefitList>
          <li><strong className="text-[var(--brand-navy)]">Fibroid shrinkage:</strong> Many fibroids shrink by approximately 30–80% within 3–10 months after treatment.</li>
          <li><strong className="text-[var(--brand-navy)]">Symptom relief:</strong> More than 85% of patients experience long-term improvement in symptoms such as heavy bleeding, pelvic pain and pressure.</li>
          <li><strong className="text-[var(--brand-navy)]">Uterus preservation:</strong> Unlike surgery, HIFU preserves the uterus and may be suitable for women planning future pregnancies.</li>
          <li><strong className="text-[var(--brand-navy)]">Quick recovery:</strong> Most patients return to normal activities within 24–48 hours with minimal side effects.</li>
          <li><strong className="text-[var(--brand-navy)]">No surgical scar:</strong> HIFU requires no incision or stitches.</li>
        </BenefitList>
        <p>Individual outcomes vary according to fibroid size, number, location and personal health. A specialist assessment is required.</p>
      </div>
    ),
  },
  {
    question: 'What is adenomyosis, and can HIFU treat it?',
    answer: (
      <div className="flex flex-col gap-3">
        <p>Adenomyosis occurs when tissue similar to the uterine lining grows within the muscular wall of the uterus. It may cause severe menstrual cramps, heavy or prolonged bleeding, chronic pelvic pain and an enlarged or tender uterus.</p>
        <p>For eligible patients, HIFU can target adenomyotic tissue without an incision while preserving the uterus. Published reviews report potential improvement in pain, bleeding and quality of life, although results vary and recurrence remains possible.</p>
        <p>A specialist must review your symptoms and imaging to determine whether HIFU is appropriate for your type and extent of adenomyosis.</p>
        <a href="https://pubmed.ncbi.nlm.nih.gov/31377454/" target="_blank" rel="noreferrer" className="font-bold text-[var(--brand-blue)] underline decoration-[var(--brand-peach)] underline-offset-4 hover:text-[var(--brand-navy)]">Read the systematic review on HIFU for adenomyosis</a>
      </div>
    ),
  },
  {
    question: 'How does adenomyosis treatment differ from fibroid treatment?',
    answer: (
      <div className="flex flex-col gap-3">
        <p>Fibroids are distinct benign growths, while adenomyosis is spread within the uterine muscle and may be focal or diffuse. This difference affects treatment planning, the area targeted and the follow-up required.</p>
        <p>HIFU is a uterus-preserving option for selected patients with either condition, but suitability and expected outcomes depend on lesion location, imaging access, symptoms, previous treatment and future reproductive plans.</p>
      </div>
    ),
  },
  {
    question: 'Are there any side effects of HIFU treatment?',
    answer: (
      <div className="flex flex-col gap-3">
        <p>HIFU is generally safe and has fewer side effects than many surgical options. Some patients may experience:</p>
        <BenefitList>
          <li><strong className="text-[var(--brand-navy)]">Mild pain or discomfort:</strong> Temporary warmth or cramping during or after treatment.</li>
          <li><strong className="text-[var(--brand-navy)]">Skin redness or swelling:</strong> This is uncommon and usually resolves within a few days.</li>
          <li><strong className="text-[var(--brand-navy)]">Temporary urinary or bowel changes:</strong> Mild symptoms generally return to normal quickly.</li>
        </BenefitList>
        <p>Most side effects are mild and short-lived, and many patients resume normal activities within a day.</p>
      </div>
    ),
  },
  {
    question: 'How long does a HIFU session last?',
    answer: (
      <div className="flex flex-col gap-3">
        <p>A HIFU session for fibroids typically lasts 1–4 hours, depending on the size, number and location of the fibroids. Allow approximately one additional hour for preparation before the procedure.</p>
        <p>After treatment, patients usually rest in a recovery room for 2–3 hours before getting up and moving around. Most patients can go home the same day.</p>
      </div>
    ),
  },
  {
    question: 'Is there any downtime after HIFU treatment?',
    answer: <p>HIFU requires minimal downtime. Most patients rest for approximately two hours after the procedure and can resume light activities the same day. Some may experience mild discomfort or fatigue, but most return to their normal daily routine within 24–48 hours.</p>,
  },
  {
    question: 'What conditions can the HIFU system treat?',
    answer: <p>HIFU technology can be used to treat selected benign and malignant solid tumours, including uterine fibroids, adenomyosis, liver tumours, pancreatic cancer, kidney tumours, bone tumours and breast tumours. At Nairobi HIFU Treatment Centre, our current clinical focus is non-invasive treatment for uterine fibroids and adenomyosis.</p>,
  },
  {
    question: 'Is the HIFU system reliable, safe and effective?',
    answer: (
      <div className="flex flex-col gap-3">
        <p>HIFU has been used in clinical practice for more than two decades. As of December 2024, more than 318,572 patients had been treated, with HIFU centres operating in 33 countries.</p>
        <BenefitList>
          <li><strong className="text-[var(--brand-navy)]">Large-scale research:</strong> A 20-centre study involving 2,411 patients found HIFU to be as effective as surgery, with fewer risks, faster recovery and lower costs.</li>
          <li><strong className="text-[var(--brand-navy)]">Established safety evidence:</strong> A retrospective analysis of 27,053 cases reported low complication rates and strong outcomes for uterine fibroids and adenomyosis.</li>
          <li><strong className="text-[var(--brand-navy)]">International recognition:</strong> Focused ultrasound is addressed in guidance or clinical literature from organisations including NICE, ACOG, SOGC, KSOG and COGA.</li>
        </BenefitList>
        <p>Treatment is performed under real-time ultrasound guidance, enabling doctors to monitor and adjust treatment throughout the procedure. Patients remain conscious and can communicate with the team.</p>
        <a href="https://www.uclahealth.org/medical-services/fibroids/treatment-options/focused-ultrasound-fibroids" target="_blank" rel="noreferrer" className="font-bold text-[var(--brand-blue)] underline decoration-[var(--brand-peach)] underline-offset-4 hover:text-[var(--brand-navy)]">Read about focused ultrasound for fibroids at UCLA Health</a>
      </div>
    ),
  },
  {
    question: 'What is the CZF focused ultrasound system?',
    answer: (
      <div className="flex flex-col gap-3">
        <p>The Ultrasound Focus Gynecologic Therapeutic System (CZF) directs focused ultrasound energy to selected cervical and lower genital tract tissue without a surgical incision.</p>
        <p>Following appropriate screening and diagnostic confirmation, CZF may be considered for selected patients with persistent HPV infection, chronic cervicitis or cervical intraepithelial neoplasia grades 1-2 (CIN 1-2).</p>
        <p>CZF does not replace routine cervical screening, colposcopy or biopsy when clinically indicated. A specialist assessment is required before treatment.</p>
      </div>
    ),
  },
  {
    question: 'Can HIFU ablate all my fibroids?',
    answer: (
      <BenefitList>
        <li><strong className="text-[var(--brand-navy)]">Multiple fibroids:</strong> HIFU can target several fibroids during one session when they are accessible by ultrasound.</li>
        <li><strong className="text-[var(--brand-navy)]">Size and location matter:</strong> In some cases, large or deeply positioned fibroids may require more than one session or another treatment approach.</li>
        <li><strong className="text-[var(--brand-navy)]">Personalised assessment:</strong> A consultation and MRI or ultrasound review will determine whether HIFU is suitable for your individual case.</li>
      </BenefitList>
    ),
  },
]

export const metadata: Metadata = {
  alternates: { canonical: '/faqs' },
  title: 'HIFU FAQs',
  description: 'Clear answers about HIFU treatment for fibroids and adenomyosis, plus CZF focused ultrasound, safety, recovery and suitability.',
}

export default function FaqsPage() {
  return (
    <>
      <ClinicSchema page="faqs" faqs={faqs.map(({ question, answer }) => ({ question, answer: answerText(answer) }))} />
      <Navbar />
      <main>
        <PageIntro eyebrow="Common Questions" title="A safe place for every question on your mind." description="Learn what HIFU involves, how suitability is assessed and what you can expect—clearly explained, without overwhelming medical language." note="There is no such thing as a small question when it concerns your health." primaryLabel="Ask our care team" />
        <section className="bg-[var(--brand-surface)] px-6 py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand-blue)]">Need personal guidance?</p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--brand-navy)]">Every diagnosis is different.</h2>
              <p className="mt-4 leading-7 text-muted-foreground">These answers provide general information. A specialist can review your medical records and explain the options relevant to you.</p>
              <Link href="/contact" className="mt-6 inline-flex rounded-lg bg-[var(--brand-peach)] px-6 py-3 font-bold text-[var(--background)] transition hover:-translate-y-0.5">Ask our team</Link>
            </aside>
            <div className="flex flex-col gap-3">
              {faqs.map(({ question, answer }, index) => (
                <details key={question} open={index === 0} className="group rounded-xl border border-border bg-card p-5 shadow-sm">
                  <summary className="cursor-pointer list-none pr-8 font-bold text-[var(--brand-navy)] marker:hidden">{question}<span className="float-right text-[var(--brand-peach)] transition-transform group-open:rotate-45">+</span></summary>
                  <div className="mt-4 border-t border-border pt-4 leading-7 text-muted-foreground">{answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
