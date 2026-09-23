import { ArrowUpRight, BookOpen, Database } from 'lucide-react'
import Reveal from './reveal'

const research = [
  {
    number: '01',
    topic: 'Adenomyosis',
    title: 'Feasibility of laparoscopic high-intensity focused ultrasound treatment for patients with uterine localized adenomyosis',
    citation: 'Yang Z, et al. Fertility and Sterility. 2009;91(6):2338-2343.',
    href: 'https://doi.org/10.1016/j.fertnstert.2008.03.017',
  },
  {
    number: '02',
    topic: 'Fibroids',
    title: 'Feasibility of MRI-guided HIFU therapy for ablating uterine fibroids in patients with bowel anterior to the uterus',
    citation: 'Zhang L, et al. European Journal of Radiology. 2010;73(2):396-403.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/19108974/',
  },
  {
    number: '03',
    topic: 'Adenomyosis',
    title: 'Safety and efficacy of high-intensity focused ultrasound ablation therapy for adenomyosis',
    citation: 'Wang W, et al. Academic Radiology. 2009;16(11):1416-1423.',
    href: 'https://doi.org/10.1016/j.acra.2009.06.005',
  },
  {
    number: '04',
    topic: 'Adenomyosis',
    title: 'Ultrasound-guided HIFU ablation for adenomyosis: the clinical experience of a single center',
    citation: 'Zhou M, et al. Fertility and Sterility. 2011;95(3):900-905.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/21067723/',
  },
  {
    number: '05',
    topic: 'Adenomyosis',
    title: 'Feasibility of MRI-guided high-intensity focused ultrasound treatment for adenomyosis',
    citation: 'Fan TY, et al. European Journal of Radiology. 2012;81(11):3624-3630.',
    href: 'https://doi.org/10.1016/j.ejrad.2011.05.036',
  },
]

export default function ClinicalResearchSection() {
  return (
    <section id="research" className="bg-background px-5 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="grid gap-7 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-blue)]">
                <BookOpen className="h-4 w-4" aria-hidden /> Clinical evidence
              </div>
              <h2 className="mt-4 text-balance font-serif text-3xl font-bold leading-tight text-[var(--brand-navy)] md:text-5xl">
                Selected Clinical Research on HIFU for Fibroids &amp; Adenomyosis
              </h2>
            </div>
            <p className="max-w-xl leading-7 text-muted-foreground lg:justify-self-end">
              Explore peer-reviewed studies covering treatment feasibility, safety and clinical experience. Research informs care, while every recommendation still begins with an individual specialist assessment.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 divide-y divide-[var(--brand-blue)]/12 overflow-hidden rounded-[2rem] border border-[var(--brand-blue)]/12 bg-[var(--brand-surface)] shadow-[0_18px_50px_rgba(43,76,113,0.07)]">
          {research.map((study, index) => (
            <Reveal key={study.number} delay={(((index % 4) + 1) as 1 | 2 | 3 | 4)}>
              <article className="group grid gap-5 p-6 transition-colors hover:bg-white md:grid-cols-[56px_1fr_auto] md:items-center md:p-8">
                <span className="font-serif text-2xl font-bold text-[var(--brand-peach)]" aria-hidden>{study.number}</span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--brand-blue)]">{study.topic}</p>
                  <h3 className="mt-2 max-w-4xl text-lg font-bold leading-7 text-[var(--brand-navy)] md:text-xl">{study.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{study.citation}</p>
                </div>
                <a href={study.href} target="_blank" rel="noreferrer" aria-label={`View study: ${study.title}`} className="inline-flex min-h-11 items-center justify-center gap-2 justify-self-start rounded-full border border-[var(--brand-blue)]/20 bg-white px-5 text-sm font-bold text-[var(--brand-blue)] transition group-hover:border-[var(--brand-peach)] group-hover:bg-[var(--brand-peach-soft)] md:justify-self-end">
                  View study <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-6 flex flex-col gap-5 rounded-2xl bg-[var(--brand-navy)] p-6 text-white md:flex-row md:items-center md:justify-between md:p-8">
            <div className="flex max-w-3xl gap-4">
              <Database className="mt-0.5 h-6 w-6 shrink-0 text-[var(--brand-peach)]" aria-hidden />
              <div>
                <h3 className="font-serif text-xl font-bold">Explore the full HIFU research database</h3>
                <p className="mt-2 text-sm leading-6 text-white/68">Browse additional publications covering fibroids, adenomyosis and other clinical applications of focused ultrasound.</p>
              </div>
            </div>
            <a href="https://www.haifumedical.com/index.php?a=type&c=article&tid=3" target="_blank" rel="noreferrer" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--brand-peach)] px-6 text-sm font-bold text-[#4b2c25] transition hover:-translate-y-0.5 hover:bg-[var(--brand-peach-soft)]">
              HAIFU Medical Research <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </Reveal>

        <p className="mt-5 text-xs leading-5 text-muted-foreground">Selected publications are provided for general education and do not replace personalised medical advice or a specialist suitability assessment.</p>
      </div>
    </section>
  )
}
