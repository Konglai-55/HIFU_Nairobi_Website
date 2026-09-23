import { randomUUID } from 'node:crypto'
import { getJson, listObjects, putJson } from './storage'

type DeviceCategory = 'desktop' | 'tablet' | 'mobile'

type PageView = {
  id: string
  timestamp: string
  date: string
  visitorId: string
  path: string
  referrerHost: string
  device: DeviceCategory
}

export type AnalyticsSnapshot = {
  viewsToday: number
  pageViews30d: number
  uniqueVisitors30d: number
  daily: Array<{ date: string; views: number; visitors: number }>
  topPages: Array<{ path: string; views: number }>
}

function cleanString(value: unknown, maximum: number) {
  return typeof value === 'string' ? value.trim().slice(0, maximum) : ''
}

export async function recordPageView(input: {
  visitorId?: unknown
  path?: unknown
  referrerHost?: unknown
  device?: unknown
}) {
  const visitorId = cleanString(input.visitorId, 80)
  const path = cleanString(input.path, 300)
  const referrerHost = cleanString(input.referrerHost, 255)
  const device = cleanString(input.device, 20) as DeviceCategory
  if (!visitorId || !/^[a-zA-Z0-9_-]{8,80}$/.test(visitorId)) throw new Error('Invalid visitor')
  if (!path.startsWith('/') || path.startsWith('/admin')) throw new Error('Invalid path')
  if (!['desktop', 'tablet', 'mobile'].includes(device)) throw new Error('Invalid device')

  const now = new Date()
  const date = now.toISOString().slice(0, 10)
  const view: PageView = {
    id: randomUUID(),
    timestamp: now.toISOString(),
    date,
    visitorId,
    path,
    referrerHost,
    device,
  }
  const time = `${now.getTime()}-${view.id}`
  await putJson(`analytics/pageviews/${date.replaceAll('-', '/')}/${time}.json`, view)
}

function utcDate(offsetDays: number) {
  const date = new Date()
  date.setUTCDate(date.getUTCDate() + offsetDays)
  return date.toISOString().slice(0, 10)
}

export async function getAnalyticsSnapshot(days = 30): Promise<AnalyticsSnapshot> {
  const dates = Array.from({ length: days }, (_, index) => utcDate(index - days + 1))
  const dailyViews = await Promise.all(dates.map(async (date) => {
    const prefix = `analytics/pageviews/${date.replaceAll('-', '/')}/`
    const objects = await listObjects(prefix, 2000)
    const views = await Promise.all(objects.map(async ({ key }) => {
      try {
        return await getJson<PageView>(key)
      } catch (error) {
        console.error(`Unable to read analytics object ${key}`, error)
        return null
      }
    }))
    return views.filter((view): view is PageView => view !== null)
  }))

  const allViews = dailyViews.flat()
  const pageCounts = new Map<string, number>()
  for (const view of allViews) pageCounts.set(view.path, (pageCounts.get(view.path) ?? 0) + 1)

  return {
    viewsToday: dailyViews.at(-1)?.length ?? 0,
    pageViews30d: allViews.length,
    uniqueVisitors30d: new Set(allViews.map((view) => view.visitorId)).size,
    daily: dailyViews.map((views, index) => ({
      date: dates[index],
      views: views.length,
      visitors: new Set(views.map((view) => view.visitorId)).size,
    })),
    topPages: [...pageCounts.entries()]
      .map(([path, views]) => ({ path, views }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 8),
  }
}
