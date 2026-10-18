/**
 * Live status digest from the public Status Tacos API.
 *
 * The site is generated statically, so the browser fetches the data on
 * page load. The API is public, cached for 30 s and allows CORS.
 */

export interface TacosMonitor {
  name: string
  currentStatus: 'up' | 'down' | null
  downSince?: string | null
  uptimePercentage90d?: number | null
}

export interface TacosStatusPage {
  tenantName: string
  monitors: TacosMonitor[]
}

export type TacosOverall = 'up' | 'degraded' | 'down' | 'unknown'

export interface TacosSummary {
  overall: TacosOverall
  upCount: number
  total: number
  label: string
}

export function summarizeTacos(page: TacosStatusPage | null): TacosSummary {
  const monitors = page?.monitors ?? []
  const known = monitors.filter(m => m.currentStatus !== null)
  const upCount = known.filter(m => m.currentStatus === 'up').length
  const total = monitors.length

  if (known.length === 0) {
    return { overall: 'unknown', upCount, total, label: 'No data yet' }
  }
  if (upCount === known.length) {
    return { overall: 'up', upCount, total, label: 'All systems operational' }
  }
  const downCount = known.length - upCount
  if (upCount === 0) {
    return { overall: 'down', upCount, total, label: 'All systems down' }
  }
  return {
    overall: 'degraded',
    upCount,
    total,
    label: `${downCount} of ${total} ${downCount === 1 ? 'system' : 'systems'} down`,
  }
}

/** 99.64 -> "99.6%", 100 -> "100%". Rounded down so we never overstate. */
export function formatUptime(value: number | null | undefined): string | null {
  if (value === null || value === undefined) return null
  if (value >= 100) return '100%'
  return `${(Math.floor(value * 10) / 10).toFixed(1)}%`
}

export async function fetchTacosStatus(
  apiUrl: string,
  fetchFn: typeof fetch = fetch,
): Promise<TacosStatusPage> {
  const res = await fetchFn(apiUrl, { headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error(`Status Tacos API returned ${res.status}`)
  return await res.json() as TacosStatusPage
}
