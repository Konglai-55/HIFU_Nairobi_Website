'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { assetUrl } from '@/lib/assets'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'News', href: '/news' },
  { label: 'Doctors', href: '/doctors' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [navVisible, setNavVisible] = useState(true)
  const lastScrollY = useRef(0)
  const mobileMenuOpen = useRef(false)
  const pathname = usePathname()

  const toggleMobileMenu = () => {
    const nextOpen = !open
    mobileMenuOpen.current = nextOpen
    setOpen(nextOpen)
    if (nextOpen) setNavVisible(true)
  }

  const closeMobileMenu = () => {
    mobileMenuOpen.current = false
    setOpen(false)
    setNavVisible(true)
  }

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = Math.max(window.scrollY, 0)
      const scrollDelta = currentScrollY - lastScrollY.current

      setScrolled(currentScrollY > 4)

      if (mobileMenuOpen.current || currentScrollY <= 80) {
        setNavVisible(true)
      } else if (scrollDelta >= 14) {
        setNavVisible(false)
        lastScrollY.current = currentScrollY
      } else if (scrollDelta <= -8) {
        setNavVisible(true)
        lastScrollY.current = currentScrollY
      }
    }

    lastScrollY.current = Math.max(window.scrollY, 0)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header onFocusCapture={() => setNavVisible(true)} className={`navbar-motion sticky top-0 z-50 isolate w-full border-b border-white/10 bg-[linear-gradient(105deg,rgba(16,53,94,0.98)_0%,rgba(29,102,148,0.97)_52%,rgba(18,58,103,0.98)_100%)] backdrop-blur-xl after:pointer-events-none after:absolute after:inset-x-0 after:bottom-[-1px] after:h-px after:bg-[linear-gradient(90deg,rgba(255,255,255,0.08),rgba(238,177,148,0.85),rgba(255,255,255,0.08))] ${navVisible ? 'navbar-visible' : 'navbar-hidden'} ${scrolled ? 'shadow-[0_12px_34px_rgba(12,43,78,0.28)]' : 'shadow-[0_7px_24px_rgba(12,43,78,0.18)]'}`}>
      <nav aria-label="Main navigation">
        <div className="mx-auto flex min-h-[78px] max-w-7xl items-center gap-6 px-5 md:px-6">
          <Link href="/" prefetch={false} aria-label="Nairobi HIFU Treatment Centre home" className="mr-auto shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-peach)]">
          <Image src={assetUrl('/brand/hifu-nairobi-logo.png')} alt="Nairobi HIFU Treatment Centre" width={154} height={61} className="h-auto w-[138px] object-contain xl:w-[150px]" priority />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <li key={link.label}>
                  <Link href={link.href} aria-current={active ? 'page' : undefined} onClick={() => setNavVisible(true)} className={`relative flex min-h-11 items-center rounded-lg px-3.5 text-sm font-semibold transition-colors xl:px-4 ${active ? 'bg-white/12 text-white after:absolute after:inset-x-4 after:-bottom-[17px] after:h-0.5 after:rounded-full after:bg-[var(--brand-peach)]' : 'text-white/78 hover:bg-white/10 hover:text-white'}`}>
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <Link href="/contact" className="hidden min-h-11 shrink-0 items-center gap-2 rounded-full bg-[var(--brand-peach)] px-5 text-sm font-bold text-[var(--primary-foreground)] shadow-[0_8px_20px_rgba(213,143,109,0.2)] transition hover:-translate-y-0.5 hover:bg-[var(--brand-peach-soft)] lg:inline-flex">
            <CalendarDays className="h-4 w-4" aria-hidden />Appointment
          </Link>

          <button type="button" onClick={toggleMobileMenu} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} className="grid h-11 w-11 place-items-center rounded-lg border border-white/25 bg-white/10 text-white backdrop-blur-sm lg:hidden">
            <span className="flex w-5 flex-col gap-1.5" aria-hidden><span className={`h-0.5 bg-current transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} /><span className={`h-0.5 bg-current transition-opacity ${open ? 'opacity-0' : ''}`} /><span className={`h-0.5 bg-current transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} /></span>
          </button>
        </div>

        {open && (
          <div id="mobile-menu" className="border-t border-white/10 bg-[linear-gradient(145deg,rgba(16,53,94,0.99),rgba(29,102,148,0.99)_55%,rgba(18,58,103,0.99))] px-5 py-4 shadow-[0_18px_40px_rgba(12,43,78,0.28)] lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {navLinks.map((link) => {
                const active = pathname === link.href
                return <Link key={link.label} href={link.href} aria-current={active ? 'page' : undefined} onClick={closeMobileMenu} className={`flex min-h-12 items-center justify-between rounded-lg px-4 text-base font-semibold transition-colors ${active ? 'bg-white/12 text-white' : 'text-white/82 hover:bg-white/10 hover:text-white'}`}><span>{link.label}</span><ArrowRight className={`h-4 w-4 ${active ? 'text-[var(--brand-peach)]' : 'text-white/55'}`} aria-hidden /></Link>
              })}
              <Link href="/contact" onClick={closeMobileMenu} className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--brand-peach)] px-5 text-base font-bold text-[var(--primary-foreground)]"><CalendarDays className="h-5 w-5" aria-hidden />Book an appointment</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
