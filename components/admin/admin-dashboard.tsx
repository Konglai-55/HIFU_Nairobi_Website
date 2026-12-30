'use client'

import Link from 'next/link'
import {
  Activity,
  CalendarClock,
  Eye,
  FileText,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Menu,
  RefreshCw,
  Users,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'

type Analytics = {
  viewsToday: number
  pageViews30d: number
  uniqueVisitors30d: number
  daily: Array<{ date: string; views: number; visitors: number }>
  topPages: Array<{ path: string; views: number }>
}

type DashboardData = {
  appointments: Array<{ status: string }>
  analytics: Analytics
}

function MetricCard({ label, value, detail, icon: Icon, accent }: {
  label: string
  value: number
  detail: string
  icon: typeof Eye
  accent: string
}) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_10px_30px_rgba(15,42,76,.05)]">
      <div className={`absolute right-0 top-0 h-full w-1 ${accent}`} aria-hidden />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#102d52]">{value.toLocaleString()}</p>
          <p className="mt-1 text-xs text-slate-500">{detail}</p>
        </div>
        <span className="flex size-10 items-center justify-center rounded-xl bg-[#edf3fa] text-[#1b3f72]">
          <Icon className="size-5" aria-hidden />
        </span>
      </div>
    </article>
  )
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const [activeSection, setActiveSection] = useState<'overview' | 'analytics'>('overview')

  const loadDashboard = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch('/api/admin/dashboard', { cache: 'no-store' })
      if (response.status === 401) return window.location.assign('/admin/login')
      const result = await response.json() as DashboardData & { error?: string }
      if (!response.ok) throw new Error(result.error || 'Dashboard data could not be loaded.')
      setData(result)
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Dashboard data could not be loaded.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeout = window.setTimeout(() => { void loadDashboard() }, 0)
    return () => window.clearTimeout(timeout)
  }, [loadDashboard])

  useEffect(() => {
    if (!data) return
    const sections = ['overview', 'analytics']
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section))
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id as 'overview' | 'analytics')
    }, { rootMargin: '-96px 0px -55% 0px', threshold: [0.05, 0.25, 0.5] })
    sections.forEach((section) => observer.observe(section))

    let frame: number | undefined
    if (window.location.hash === '#analytics') {
      frame = window.requestAnimationFrame(() => {
        document.getElementById('analytics')?.scrollIntoView({ block: 'start' })
      })
    }
    return () => {
      observer.disconnect()
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }
  }, [data])

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    window.location.assign('/admin/login')
  }

  function navigateTo(section: 'overview' | 'analytics') {
    const target = document.getElementById(section)
    if (!target) return
    setActiveSection(section)
    setMobileNav(false)
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', `${window.location.pathname}#${section}`)
  }

  const newCount = data?.appointments.filter((appointment) => appointment.status === 'new').length ?? 0
  const maxViews = Math.max(1, ...(data?.analytics.daily.map((day) => day.views) ?? [1]))

  return (
    <main className="min-h-screen bg-[#f4f7fb] text-slate-900">
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#081e3a] px-5 py-6 text-white transition-transform lg:translate-x-0 ${mobileNav ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-white/10"><Activity className="size-5" /></span>
            <div><p className="font-serif font-bold">Nairobi HIFU Treatment Centre</p><p className="text-[10px] uppercase tracking-[.2em] text-white/45">Operations</p></div>
          </div>
          <button onClick={() => setMobileNav(false)} className="rounded-lg p-2 text-white/60 hover:bg-white/10 lg:hidden" aria-label="Close navigation"><X className="size-5" /></button>
        </div>
        <nav className="mt-12 space-y-2">
          <button type="button" onClick={() => navigateTo('overview')} aria-current={activeSection === 'overview' ? 'page' : undefined} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${activeSection === 'overview' ? 'bg-white/10 text-white' : 'text-white/65 hover:bg-white/5 hover:text-white'}`}><LayoutDashboard className="size-4" /> Overview</button>
          <Link href="/admin/appointments" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/65 transition hover:bg-white/5 hover:text-white"><FileText className="size-4" /> Appointments {newCount > 0 && <span className="ml-auto rounded-full bg-[#e7aa8d] px-2 py-0.5 text-[10px] text-[#4b2418]">{newCount}</span>}</Link>
          <button type="button" onClick={() => navigateTo('analytics')} aria-current={activeSection === 'analytics' ? 'page' : undefined} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${activeSection === 'analytics' ? 'bg-white/10 text-white' : 'text-white/65 hover:bg-white/5 hover:text-white'}`}><Activity className="size-4" /> Website data</button>
        </nav>
        <button onClick={logout} className="absolute bottom-6 left-5 right-5 flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"><LogOut className="size-4" /> Sign out</button>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-20 items-center border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur-xl md:px-8">
          <button onClick={() => setMobileNav(true)} className="mr-3 rounded-lg p-2 text-[#102d52] hover:bg-slate-100 lg:hidden" aria-label="Open navigation"><Menu className="size-5" /></button>
          <div><p className="font-serif text-xl font-bold text-[#102d52]">Care dashboard</p><p className="text-xs text-slate-400">Website and care activity overview</p></div>
          <button onClick={() => void loadDashboard()} disabled={loading} className="ml-auto inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 disabled:opacity-50"><RefreshCw className={`size-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh</button>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-8 p-5 md:p-8">
          {error && <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}
          {!data && !error ? (
            <div className="flex min-h-[55vh] items-center justify-center text-[#1b3f72]"><LoaderCircle className="size-8 animate-spin" /><span className="ml-3 text-sm font-semibold">Loading secure dashboard…</span></div>
          ) : data && (
            <>
              <section id="overview" className="scroll-mt-28">
                <div className="mb-5"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#b85f3d]">At a glance</p><h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#102d52]">Today&apos;s care operations</h1></div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <MetricCard label="New requests" value={newCount} detail="Awaiting first response" icon={CalendarClock} accent="bg-[#e7aa8d]" />
                  <MetricCard label="All tickets" value={data.appointments.length} detail="Stored appointment requests" icon={FileText} accent="bg-[#316da8]" />
                  <MetricCard label="Views today" value={data.analytics.viewsToday} detail="Anonymous page views" icon={Eye} accent="bg-[#8d70b4]" />
                  <MetricCard label="Visitors · 30 days" value={data.analytics.uniqueVisitors30d} detail={`${data.analytics.pageViews30d.toLocaleString()} total page views`} icon={Users} accent="bg-[#4c9b7b]" />
                </div>
              </section>

              <section id="analytics" className="grid scroll-mt-28 gap-5 xl:grid-cols-[1.6fr_1fr]">
                <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_10px_30px_rgba(15,42,76,.05)] md:p-6">
                  <div className="flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-slate-400">Last 30 days</p><h2 className="mt-2 font-serif text-xl font-bold text-[#102d52]">Website activity</h2></div><p className="text-xs text-slate-400">Page views</p></div>
                  <div className="mt-8 flex h-48 items-end gap-1.5 border-b border-slate-100">
                    {data.analytics.daily.map((day, index) => (
                      <div key={day.date} className="group relative flex h-full min-w-0 flex-1 items-end">
                        <div className="w-full min-h-1 rounded-t-sm bg-gradient-to-t from-[#1b3f72] to-[#6d9ac6] transition group-hover:from-[#b85f3d] group-hover:to-[#e7aa8d]" style={{ height: `${Math.max(3, day.views / maxViews * 100)}%` }} />
                        <span className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-[#081e3a] px-2 py-1 text-[10px] text-white shadow-lg group-hover:block">{day.date}: {day.views}</span>
                        {index % 7 === 0 && <span className="absolute -bottom-5 left-0 text-[9px] text-slate-400">{day.date.slice(5)}</span>}
                      </div>
                    ))}
                  </div>
                </article>
                <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_10px_30px_rgba(15,42,76,.05)] md:p-6">
                  <p className="text-xs font-bold uppercase tracking-[.14em] text-slate-400">Popular content</p>
                  <h2 className="mt-2 font-serif text-xl font-bold text-[#102d52]">Top pages</h2>
                  <div className="mt-5 space-y-4">
                    {data.analytics.topPages.length ? data.analytics.topPages.map((page, index) => (
                      <div key={page.path} className="flex items-center gap-3">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-500">{index + 1}</span>
                        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-700">{page.path}</p><div className="mt-1 h-1.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#e7aa8d]" style={{ width: `${Math.max(8, page.views / data.analytics.topPages[0].views * 100)}%` }} /></div></div>
                        <span className="text-xs font-bold text-slate-500">{page.views}</span>
                      </div>
                    )) : <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">Website activity will appear here after visits are recorded.</p>}
                  </div>
                </article>
              </section>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
