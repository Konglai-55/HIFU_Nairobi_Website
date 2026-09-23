'use client'

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  /** animation variant */
  variant?: 'up' | 'fade' | 'scale' | 'clip'
  /** stagger delay index 1-5 */
  delay?: 1 | 2 | 3 | 4 | 5
  /** render as a different element (default div) */
  as?: ElementType
  className?: string
  /** play only on the first viewport entry (defaults to false) */
  once?: boolean
}

const variantClass: Record<NonNullable<RevealProps['variant']>, string> = {
  up: 'reveal',
  fade: 'reveal reveal-fade',
  scale: 'reveal reveal-scale',
  clip: 'reveal-clip',
}

export default function Reveal({
  children,
  variant = 'up',
  delay,
  as,
  className = '',
  once = false,
}: RevealProps) {
  const Tag = (as ?? 'div') as ElementType
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            setVisible(false)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -10% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [once])

  const delayClass = delay ? `reveal-d${delay}` : ''

  return (
    <Tag
      ref={ref}
      className={`${variantClass[variant]} ${delayClass} ${visible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </Tag>
  )
}
