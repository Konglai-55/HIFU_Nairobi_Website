'use client'

import Link from 'next/link'
import {
  Activity,
  ChevronDown,
  FileText,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Mail,
  Menu,
  Phone,
  RefreshCw,
  Search,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'

type AppointmentStatus = 'new' | 'contacted' | 'scheduled' | 'completed' | 'closed'
type Appointment = {
  id: string
  storageKey: string
  reference: string
  createdAt: string
  updatedAt: string
  status: AppointmentStatus
  firstName: string
  lastName: string
  phone: string
  email: string
  service: string
  message: string
  adminNote: string
  history: Array<{ status: AppointmentStatus; at: string }>
}

const statuses: AppointmentStatus[] = ['new', 'contacted', 'scheduled', 'completed', 'closed']
const statusStyles: Record<AppointmentStatus, string> = {
  new: 'bg-orange-50 text-orange-700 ring-orange-200',
  contacted: 'bg-blue-50 text-blue-700 ring-blue-200',
  scheduled: 'bg-violet-50 text-violet-700 ring-violet-200',
  completed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  closed: 'bg-slate-100 text-slate-600 ring-slate-200',
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))
}

function StatusBadge({ status }: { status: AppointmentStatus }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ring-1 ${statusStyles[status]}`}>{status}</span>
}

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState<Appointment[] | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'all' | AppointmentStatus>('all')
  const [mobileNav, setMobileNav] = useState(false)

  const loadAppointments = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch('/api/admin/appointments', { cache: 'no-store' })
      if (response.status === 401) return window.location.assign('/admin/login')
      const result = await response.json() as { appointments?: Appointment[]; error?: string }
      if (!response.ok || !result.appointments) throw new Error(result.error || 'Appointments could not be loaded.')
      setAppointments(result.appointments)
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Appointments could not be loaded.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeout = window.setTimeout(() => { void loadAppointments() }, 0)
    return () => window.clearTimeout(timeout)
  }, [loadAppointments])

  const filteredAppointments = useMemo(() => {
    if (!appointments) return []
    const normalizedQuery = query.trim().toLowerCase()
    return appointments.filter((appointment) => {
      const matchesStatus = filter === 'all' || appointment.status === filter
      const haystack = `${appointment.reference} ${appointment.firstName} ${appointment.lastName} ${appointment.email} ${appointment.phone} ${appointment.service}`.toLowerCase()
      return matchesStatus && (!normalizedQuery || haystack.includes(normalizedQuery))
    })
  }, [appointments, filter, query])

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    window.location.assign('/admin/login')
  }

  function replaceAppointment(updated: Appointment) {
    setAppointments((current) => current?.map((item) => item.id === updated.id ? updated : item) ?? current)
  }

  const newCount = appointments?.filter((appointment) => appointment.status === 'new').length ?? 0
  const selectedAppointment = appointments?.find((item) => item.id === selectedId)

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
          <Link href="/admin" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/65 transition hover:bg-white/5 hover:text-white"><LayoutDashboard className="size-4" /> Overview</Link>
          <Link href="/admin/appointments" aria-current="page" className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white"><FileText className="size-4" /> Appointments {newCount > 0 && <span className="ml-auto rounded-full bg-[#e7aa8d] px-2 py-0.5 text-[10px] text-[#4b2418]">{newCount}</span>}</Link>
          <Link href="/admin#analytics" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/65 transition hover:bg-white/5 hover:text-white"><Activity className="size-4" /> Website data</Link>
        </nav>
        <button onClick={logout} className="absolute bottom-6 left-5 right-5 flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"><LogOut className="size-4" /> Sign out</button>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-20 items-center border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur-xl md:px-8">
          <button onClick={() => setMobileNav(true)} className="mr-3 rounded-lg p-2 text-[#102d52] hover:bg-slate-100 lg:hidden" aria-label="Open navigation"><Menu className="size-5" /></button>
          <div><p className="font-serif text-xl font-bold text-[#102d52]">Appointment tickets</p><p className="text-xs text-slate-400">Patient requests and care-team follow-up</p></div>
          <button onClick={() => void loadAppointments()} disabled={loading} className="ml-auto inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 disabled:opacity-50"><RefreshCw className={`size-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh</button>
        </header>

        <div className="mx-auto max-w-[1500px] p-5 md:p-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#b85f3d]">Care requests</p><h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#102d52]">All appointments</h1><p className="mt-2 text-sm text-slate-500">{appointments?.length ?? 0} total · {newCount} awaiting first response</p></div>
          </div>
          {error && <div role="alert" className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}
          {!appointments && !error ? (
            <div className="flex min-h-[55vh] items-center justify-center text-[#1b3f72]"><LoaderCircle className="size-8 animate-spin" /><span className="ml-3 text-sm font-semibold">Loading appointment tickets…</span></div>
          ) : appointments && (
            <section className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_10px_30px_rgba(15,42,76,.05)]">
              <div className="border-b border-slate-100 p-5 md:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <label className="relative"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" /><span className="sr-only">Search appointments</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search patient or reference" className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#1b3f72] focus:ring-3 focus:ring-blue-100 sm:w-72" /></label>
                  <label className="relative"><span className="sr-only">Filter status</span><select value={filter} onChange={(event) => setFilter(event.target.value as 'all' | AppointmentStatus)} className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm font-semibold text-slate-600 outline-none focus:border-[#1b3f72]"><option value="all">All statuses</option>{statuses.map((status) => <option key={status} value={status}>{status[0].toUpperCase() + status.slice(1)}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" /></label>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left">
                  <thead><tr className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-bold uppercase tracking-[.14em] text-slate-400"><th className="px-6 py-3">Patient</th><th className="px-4 py-3">Service</th><th className="px-4 py-3">Received</th><th className="px-4 py-3">Status</th><th className="px-6 py-3 text-right">Details</th></tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAppointments.map((appointment) => (
                      <tr key={appointment.id} className="transition hover:bg-[#fafbfd]">
                        <td className="px-6 py-4"><p className="text-sm font-bold text-slate-800">{appointment.firstName} {appointment.lastName}</p><p className="mt-1 font-mono text-[11px] text-slate-400">{appointment.reference}</p></td>
                        <td className="max-w-xs px-4 py-4 text-sm text-slate-600">{appointment.service}</td>
                        <td className="px-4 py-4 text-xs text-slate-500">{formatDate(appointment.createdAt)}</td>
                        <td className="px-4 py-4"><StatusBadge status={appointment.status} /></td>
                        <td className="px-6 py-4 text-right"><button onClick={() => setSelectedId(appointment.id)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-[#1b3f72] transition hover:border-[#1b3f72] hover:bg-blue-50">Open ticket</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!filteredAppointments.length && <div className="p-12 text-center"><FileText className="mx-auto size-8 text-slate-300" /><p className="mt-3 text-sm font-semibold text-slate-500">No appointment tickets match this view.</p></div>}
              </div>
            </section>
          )}
        </div>
      </div>

      {selectedAppointment && <AppointmentDrawer appointment={selectedAppointment} onClose={() => setSelectedId(null)} onUpdated={replaceAppointment} />}
    </main>
  )
}

function AppointmentDrawer({ appointment, onClose, onUpdated }: { appointment: Appointment; onClose: () => void; onUpdated: (appointment: Appointment) => void }) {
  const [status, setStatus] = useState(appointment.status)
  const [adminNote, setAdminNote] = useState(appointment.adminNote)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')

  async function save() {
    setSaving(true)
    setNotice('')
    try {
      const response = await fetch('/api/admin/appointments', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ storageKey: appointment.storageKey, status, adminNote }),
      })
      const result = await response.json() as { appointment?: Appointment; error?: string }
      if (!response.ok || !result.appointment) throw new Error(result.error || 'Update failed.')
      onUpdated(result.appointment)
      setNotice('Changes saved securely.')
    } catch (saveError) {
      setNotice(saveError instanceof Error ? saveError.message : 'Update failed.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#071d37]/45 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`Appointment ${appointment.reference}`} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <aside className="h-full w-full max-w-xl overflow-y-auto bg-white shadow-2xl">
        <header className="sticky top-0 z-10 flex items-center border-b border-slate-100 bg-white/95 px-6 py-5 backdrop-blur-xl">
          <div><p className="font-mono text-xs font-bold text-[#b85f3d]">{appointment.reference}</p><h2 className="mt-1 font-serif text-2xl font-bold text-[#102d52]">{appointment.firstName} {appointment.lastName}</h2></div>
          <button onClick={onClose} className="ml-auto rounded-xl bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200" aria-label="Close ticket"><X className="size-5" /></button>
        </header>
        <div className="space-y-7 p-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <a href={`tel:${appointment.phone}`} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-[#1b3f72]"><Phone className="size-4 text-[#1b3f72]" /><div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Phone</p><p className="truncate text-sm font-semibold text-slate-700">{appointment.phone}</p></div></a>
            <a href={`mailto:${appointment.email}`} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-[#1b3f72]"><Mail className="size-4 text-[#1b3f72]" /><div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Email</p><p className="truncate text-sm font-semibold text-slate-700">{appointment.email}</p></div></a>
          </div>
          <div><p className="text-[11px] font-bold uppercase tracking-[.14em] text-slate-400">Requested service</p><p className="mt-2 rounded-xl bg-[#f4f7fb] p-4 text-sm font-semibold text-[#102d52]">{appointment.service}</p></div>
          <div><p className="text-[11px] font-bold uppercase tracking-[.14em] text-slate-400">Patient message</p><p className="mt-2 whitespace-pre-wrap rounded-xl border border-slate-200 p-4 text-sm leading-7 text-slate-600">{appointment.message || 'No additional message was provided.'}</p></div>
          <div className="grid gap-4 sm:grid-cols-2"><div><p className="text-[11px] font-bold uppercase tracking-[.14em] text-slate-400">Submitted</p><p className="mt-2 text-sm font-semibold text-slate-700">{formatDate(appointment.createdAt)}</p></div><div><p className="text-[11px] font-bold uppercase tracking-[.14em] text-slate-400">Last updated</p><p className="mt-2 text-sm font-semibold text-slate-700">{formatDate(appointment.updatedAt)}</p></div></div>
          <div className="border-t border-slate-100 pt-6">
            <label className="text-[11px] font-bold uppercase tracking-[.14em] text-slate-500">Ticket status<select value={status} onChange={(event) => setStatus(event.target.value as AppointmentStatus)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold normal-case tracking-normal text-slate-700 outline-none focus:border-[#1b3f72]">{statuses.map((item) => <option key={item} value={item}>{item[0].toUpperCase() + item.slice(1)}</option>)}</select></label>
            <label className="mt-5 block text-[11px] font-bold uppercase tracking-[.14em] text-slate-500">Internal note<textarea value={adminNote} onChange={(event) => setAdminNote(event.target.value)} maxLength={2000} rows={5} placeholder="Add follow-up details for the care team…" className="mt-2 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm font-normal leading-6 normal-case tracking-normal text-slate-700 outline-none focus:border-[#1b3f72] focus:ring-3 focus:ring-blue-100" /></label>
            {notice && <p role="status" className="mt-3 text-sm font-semibold text-slate-600">{notice}</p>}
            <button onClick={() => void save()} disabled={saving} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1b3f72] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#12325d] disabled:cursor-wait disabled:opacity-60">{saving ? <><LoaderCircle className="size-4 animate-spin" /> Saving…</> : 'Save ticket changes'}</button>
          </div>
        </div>
      </aside>
    </div>
  )
}
