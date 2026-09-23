'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const VISITOR_KEY = 'hifu_anonymous_visitor'

function getVisitorId() {
  try {
    const current = window.localStorage.getItem(VISITOR_KEY)
    if (current) return current
  } catch {
    // Storage may be unavailable in private or locked-down browser contexts.
  }

  let id = ''
  try {
    if (typeof window.crypto?.randomUUID === 'function') {
      id = window.crypto.randomUUID().replaceAll('-', '')
    } else if (typeof window.crypto?.getRandomValues === 'function') {
      const bytes = new Uint8Array(16)
      window.crypto.getRandomValues(bytes)
      id = Array.from(bytes, (value) => value.toString(16).padStart(2, '0')).join('')
    }
  } catch {
    id = ''
  }

  // Analytics is anonymous and non-critical, so a local fallback is sufficient.
  if (!id) id = `anonymous${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`
  try {
    window.localStorage.setItem(VISITOR_KEY, id)
  } catch {
    // Continue with an in-memory identifier when persistence is blocked.
  }
  return id
}

function getDevice() {
  if (window.innerWidth < 768) return 'mobile'
  if (window.innerWidth < 1100) return 'tablet'
  return 'desktop'
}

export default function SiteAnalytics() {
  const pathname = usePathname()

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin') || navigator.doNotTrack === '1') return
    try {
      let referrerHost = ''
      try {
        referrerHost = document.referrer ? new URL(document.referrer).hostname : ''
      } catch {
        referrerHost = ''
      }

      void fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          visitorId: getVisitorId(),
          path: pathname,
          referrerHost,
          device: getDevice(),
        }),
      }).catch(() => undefined)
    } catch {
      // Website analytics must never interrupt the patient-facing experience.
    }
  }, [pathname])

  return null
}
