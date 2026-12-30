'use client'

import { FormEvent, useState } from 'react'
import { Activity, ArrowRight, LockKeyhole } from 'lucide-react'

export default function AdminLoginPage() {
  const [password, setPassword] = useState('')
  const [state, setState] = useState<{ loading: boolean; error: string }>({ loading: false, error: '' })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setState({ loading: true, error: '' })
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const result = await response.json() as { error?: string }
      if (!response.ok) throw new Error(result.error || 'Unable to sign in.')
      window.location.assign('/admin')
    } catch (error) {
      setState({ loading: false, error: error instanceof Error ? error.message : 'Unable to sign in.' })
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#071d37] px-5 py-12 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(231,170,141,.2),transparent_30%),radial-gradient(circle_at_90%_80%,rgba(50,105,165,.3),transparent_34%)]" aria-hidden />
      <div className="absolute -right-24 top-10 size-80 rounded-full border border-white/10" aria-hidden />
      <div className="absolute -right-10 top-24 size-52 rounded-full border border-white/10" aria-hidden />

      <section className="relative w-full max-w-md rounded-[2rem] border border-white/10 bg-white/[0.07] p-2 shadow-2xl backdrop-blur-xl">
        <div className="rounded-[1.55rem] bg-white p-8 text-slate-900 md:p-10">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-[#1b3f72] text-white shadow-lg shadow-blue-900/20">
              <Activity className="size-5" aria-hidden />
            </span>
            <div>
              <p className="font-serif text-lg font-bold text-[#102d52]">Nairobi HIFU Treatment Centre</p>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Care operations</p>
            </div>
          </div>

          <div className="mt-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#a64e2d]">
              <LockKeyhole className="size-3.5" aria-hidden /> Secure access
            </span>
            <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#102d52]">Welcome back</h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">Sign in to review appointment requests and website activity.</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8">
            <label htmlFor="password" className="text-xs font-bold uppercase tracking-[0.14em] text-slate-600">Administrator password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
              autoFocus
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-base outline-none transition focus:border-[#1b3f72] focus:bg-white focus:ring-4 focus:ring-blue-100"
              placeholder="Enter your password"
            />
            {state.error && (
              <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
            )}
            <button
              type="submit"
              disabled={state.loading}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1b3f72] px-4 py-3.5 font-bold text-white shadow-lg shadow-blue-900/20 transition hover:bg-[#12325d] disabled:cursor-wait disabled:opacity-60"
            >
              {state.loading ? 'Signing in…' : 'Open dashboard'}
              {!state.loading && <ArrowRight className="size-4" aria-hidden />}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
