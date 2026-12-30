'use client'

import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}
const year = () => Number(new Intl.DateTimeFormat('en-KE', { timeZone: 'Africa/Nairobi', year: 'numeric' }).format())

export default function CopyrightYear({ initialYear }: { initialYear: number }) {
  // Even if the page was pre-rendered last year, display the current year in Nairobi.
  return useSyncExternalStore(subscribe, year, () => initialYear)
}
