// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import TacosStatus from '~/components/TacosStatus.vue'
import { formatUptime, summarizeTacos, type TacosStatusPage } from '../utils/tacosStatus'
import { projects } from '../data/projects'

const page = (statuses: ('up' | 'down' | null)[]): TacosStatusPage => ({
  tenantName: 'test',
  monitors: statuses.map((s, i) => ({ name: `m${i}`, currentStatus: s, uptimePercentage90d: 99.64 })),
})

describe('summarizeTacos', () => {
  it('reports all up', () => {
    expect(summarizeTacos(page(['up', 'up']))).toMatchObject({ overall: 'up', label: 'All systems operational' })
  })

  it('reports partial outage', () => {
    expect(summarizeTacos(page(['up', 'down', 'up']))).toMatchObject({ overall: 'degraded', label: '1 of 3 system down' })
  })

  it('pluralizes several down systems', () => {
    expect(summarizeTacos(page(['up', 'down', 'down'])).label).toBe('2 of 3 systems down')
  })

  it('reports all down', () => {
    expect(summarizeTacos(page(['down'])).overall).toBe('down')
  })

  it('reports unknown without data', () => {
    expect(summarizeTacos(null).overall).toBe('unknown')
    expect(summarizeTacos(page([null])).overall).toBe('unknown')
  })
})

describe('formatUptime', () => {
  it('rounds down to one decimal', () => {
    expect(formatUptime(99.68)).toBe('99.6%')
    expect(formatUptime(100)).toBe('100%')
    expect(formatUptime(null)).toBeNull()
  })
})

describe('TacosStatus component', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('renders a badge per monitor after fetch', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => page(['up', 'down']) }))
    const wrapper = mount(TacosStatus, { props: { apiUrl: 'https://x/api', pageUrl: 'https://x/page' } })
    await flushPromises()
    expect(wrapper.text()).toContain('1 of 2 system down')
    expect(wrapper.findAll('.status-badge')).toHaveLength(2)
    expect(wrapper.find('a').attributes('href')).toBe('https://x/page')
  })

  it('keeps the link when the API fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    const wrapper = mount(TacosStatus, { props: { apiUrl: 'https://x/api', pageUrl: 'https://x/page' } })
    await flushPromises()
    expect(wrapper.text()).toContain('Status unavailable')
    expect(wrapper.find('a').attributes('href')).toBe('https://x/page')
  })
})

describe('Data: Status Tacos live status', () => {
  it('points at the public oliz status API and page', () => {
    const tacos = projects.find(p => p.title.startsWith('Status Tacos'))
    expect(tacos?.liveStatus).toEqual({
      apiUrl: 'https://tacos.oglimmer.com/api/v1/public/oliz/status',
      pageUrl: 'https://tacos.oglimmer.com/oliz/status',
    })
  })
})
