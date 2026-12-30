type Entry = { count: number; resetAt: number }

const stores = new Map<string, Map<string, Entry>>()

export function checkRateLimit(scope: string, identity: string, limit: number, windowMs: number) {
  const now = Date.now()
  const store = stores.get(scope) ?? new Map<string, Entry>()
  stores.set(scope, store)

  if (store.size >= 1000) {
    for (const [key, entry] of store) {
      if (entry.resetAt <= now) store.delete(key)
    }
  }
  const current = store.get(identity)
  if (!current || current.resetAt <= now) {
    store.set(identity, { count: 1, resetAt: now + windowMs })
    return { allowed: true, retryAfterSeconds: 0 }
  }

  if (current.count >= limit) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    }
  }

  current.count += 1
  return { allowed: true, retryAfterSeconds: 0 }
}

export function getRequestIdentity(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwarded || request.headers.get('x-real-ip') || 'unknown'
}
