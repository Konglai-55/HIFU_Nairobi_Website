import Reveal from './reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  align?: 'center' | 'left'
  theme?: 'light' | 'dark'
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
}: SectionHeadingProps) {
  const isCenter = align === 'center'
  const isDark = theme === 'dark'

  return (
    <div className={`max-w-2xl ${isCenter ? 'mx-auto text-center' : ''} mb-14`}>
      <Reveal>
        <div className={`flex items-center gap-3 mb-5 ${isCenter ? 'justify-center' : ''}`}>
          <span className="h-px w-8 bg-[var(--brand-peach)]" aria-hidden />
          <span
            className={`text-xs font-semibold tracking-[0.25em] uppercase ${
              isDark ? 'text-orange-200' : 'text-[var(--brand-blue)]'
            }`}
          >
            {eyebrow}
          </span>
          <span className="h-px w-8 bg-[var(--brand-peach)]" aria-hidden />
        </div>
      </Reveal>

      <Reveal delay={1}>
        <h2
          className={`section-title text-3xl md:text-[2.6rem] font-bold ${
            isDark ? 'text-white' : 'text-[var(--brand-navy)]'
          }`}
        >
          {title}
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={2}>
          <p
            className={`mt-5 text-base leading-relaxed text-pretty ${
              isDark ? 'text-white/70' : 'text-muted-foreground'
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}

/** Layered wave divider — sits at the top of a dark section */
export function WaveDivider({
  fill = '#0d2748',
  className = '',
}: {
  fill?: string
  className?: string
}) {
  return (
    <div className={`relative w-full overflow-hidden leading-[0] ${className}`} aria-hidden>
      <svg
        className="relative block w-full h-[70px] md:h-[110px]"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Back layer — lighter */}
        <path
          d="M0,64 C240,110 480,20 720,48 C960,76 1200,120 1440,72 L1440,120 L0,120 Z"
          fill={fill}
          fillOpacity="0.35"
        />
        {/* Mid layer */}
        <path
          d="M0,80 C280,40 520,108 780,80 C1040,52 1240,96 1440,64 L1440,120 L0,120 Z"
          fill={fill}
          fillOpacity="0.6"
        />
        {/* Front solid layer */}
        <path
          d="M0,96 C300,64 560,120 820,98 C1080,76 1260,110 1440,92 L1440,120 L0,120 Z"
          fill={fill}
        />
      </svg>
    </div>
  )
}
