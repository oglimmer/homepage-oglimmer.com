<template>
  <section class="surface relative overflow-hidden p-6 md:p-7" aria-live="polite" aria-label="Live status of my services">
    <!-- soft glow in the overall status color -->
    <div
      class="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full opacity-[0.12] blur-3xl"
      :class="overallDot"
      aria-hidden="true"
    />

    <div class="relative flex items-center gap-3">
      <span class="meta-label">Live status</span>
      <span class="h-px flex-1 bg-bone/10" />
      <a
        :href="pageUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="shrink-0 font-mono text-[11px] text-bone/50 transition-colors hover:text-marigold-300"
      >watched by Status Tacos <span aria-hidden="true">↗</span></a>
    </div>

    <div class="relative mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
      <p class="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight md:text-3xl" :class="overallText">
        <span class="relative flex h-3 w-3" aria-hidden="true">
          <span
            v-if="state === 'ready' && summary.overall !== 'unknown'"
            class="status-ping absolute inline-flex h-full w-full rounded-full"
            :class="overallDot"
          />
          <span class="relative inline-flex h-3 w-3 rounded-full" :class="overallDot" />
        </span>
        <template v-if="state === 'loading'">Checking status…</template>
        <template v-else-if="state === 'error'">Status unavailable</template>
        <template v-else>{{ summary.label }}</template>
      </p>
      <p v-if="state === 'ready' && summary.total" class="font-mono text-xs text-bone/50">
        <span class="text-bone/80">{{ summary.upCount }}/{{ summary.total }}</span> up · 90-day uptime
      </p>
    </div>

    <ul v-if="state === 'loading'" class="relative mt-5 flex flex-wrap gap-2" aria-hidden="true">
      <li v-for="n in 5" :key="n" class="h-7 w-28 animate-pulse rounded-full bg-bone/5" />
    </ul>
    <ul v-else-if="state === 'ready' && monitors.length" class="relative mt-5 flex flex-wrap gap-2">
      <li
        v-for="m in monitors"
        :key="m.name"
        class="status-badge"
        :class="badgeClass(m.currentStatus)"
        :title="badgeTitle(m)"
      >
        <span class="h-2 w-2 rounded-full" :class="dotClass(m.currentStatus)" aria-hidden="true" />
        <span class="text-bone/85">{{ m.name }}</span>
        <span v-if="formatUptime(m.uptimePercentage90d)" class="text-bone/45">
          {{ formatUptime(m.uptimePercentage90d) }}
        </span>
        <span class="sr-only">{{ statusWord(m.currentStatus) }}</span>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import {
  fetchTacosStatus,
  formatUptime,
  summarizeTacos,
  type TacosMonitor,
  type TacosStatusPage,
} from '~/utils/tacosStatus'

const props = defineProps<{
  apiUrl: string
  pageUrl: string
}>()

const state = ref<'loading' | 'ready' | 'error'>('loading')
const data = ref<TacosStatusPage | null>(null)

const monitors = computed(() => data.value?.monitors ?? [])
const summary = computed(() => summarizeTacos(data.value))

const overallDot = computed(() => {
  if (state.value !== 'ready') return 'bg-bone/30'
  return {
    up: 'bg-status-up',
    degraded: 'bg-marigold-400',
    down: 'bg-status-down',
    unknown: 'bg-bone/30',
  }[summary.value.overall]
})

const overallText = computed(() => {
  if (state.value !== 'ready') return 'text-bone/50'
  return {
    up: 'text-status-up',
    degraded: 'text-marigold-300',
    down: 'text-status-down',
    unknown: 'text-bone/50',
  }[summary.value.overall]
})

function dotClass(s: TacosMonitor['currentStatus']) {
  if (s === 'up') return 'bg-status-up'
  if (s === 'down') return 'bg-status-down'
  return 'bg-bone/30'
}

function badgeClass(s: TacosMonitor['currentStatus']) {
  return s === 'down' ? 'border-status-down/40 bg-status-down/10' : 'border-bone/10 bg-ink-900/70'
}

function statusWord(s: TacosMonitor['currentStatus']) {
  if (s === 'up') return 'up'
  if (s === 'down') return 'down'
  return 'no data'
}

function badgeTitle(m: TacosMonitor) {
  const uptime = formatUptime(m.uptimePercentage90d)
  let title = `${m.name}: ${statusWord(m.currentStatus)}`
  if (m.currentStatus === 'down' && m.downSince) {
    title += ` since ${new Date(m.downSince).toLocaleString()}`
  }
  if (uptime) title += ` · ${uptime} uptime (90 days)`
  return title
}

onMounted(async () => {
  try {
    data.value = await fetchTacosStatus(props.apiUrl)
    state.value = 'ready'
  }
  catch {
    state.value = 'error'
  }
})
</script>

<style scoped>
.status-badge {
  @apply inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs;
}

@media (prefers-reduced-motion: no-preference) {
  .status-ping {
    animation: status-ping 2.4s cubic-bezier(0, 0, 0.2, 1) infinite;
    opacity: 0.6;
  }
}

@keyframes status-ping {
  75%, 100% {
    transform: scale(2.2);
    opacity: 0;
  }
}
</style>
