<script setup lang="ts">
import { computed } from 'vue'
import type { Ipo } from '../types'
import CountdownTimer from './CountdownTimer.vue'
import { useNow } from '../composables/useNow'
import { NPT, JST, openAt, closeAt, liveStatus, fmtMoment, fmtDay, fmtRs, quotaLabel } from '../utils/time'

const props = defineProps<{ ipo: Ipo }>()
const now = useNow()

const status = computed(() => liveStatus(props.ipo, now.value))
const target = computed(() => (status.value === 'Upcoming' ? openAt(props.ipo) : closeAt(props.ipo)))

const statusClass = computed(() =>
  status.value === 'Open'
    ? 'bg-brand text-ink'
    : status.value === 'Upcoming'
      ? 'bg-sun text-ink'
      : 'bg-paper text-ink-soft',
)
</script>

<template>
  <article class="border border-ink bg-paper" :class="status === 'Closed' ? 'opacity-60' : ''">
    <header class="flex items-start justify-between gap-3 border-b border-ink p-4">
      <div class="min-w-0">
        <h2 class="font-display text-2xl font-bold leading-tight">{{ ipo.symbol }}</h2>
        <p class="mt-0.5 text-xs leading-snug text-ink-soft">{{ ipo.company_name }}</p>
      </div>
      <div class="flex shrink-0 flex-col items-end gap-1.5">
        <span class="border border-ink px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider" :class="statusClass">{{ status }}</span>
        <span class="border border-ink px-2 py-0.5 text-[11px] font-bold" :class="ipo.quota_type === 'FOREIGN_EMPLOYMENT' ? 'bg-ink text-paper' : 'bg-paper'">{{ quotaLabel(ipo.quota_type) }}</span>
      </div>
    </header>

    <div v-if="status !== 'Closed'" class="border-b border-ink p-4">
      <CountdownTimer :target="target" :mode="status === 'Upcoming' ? 'open' : 'close'" />
    </div>

    <div class="grid grid-cols-2 text-xs">
      <div class="border-r border-ink p-4">
        <p class="text-[11px] font-bold uppercase tracking-widest text-ink-soft">Opens</p>
        <p class="mt-1 font-bold">{{ fmtDay(ipo.open_date) }}</p>
      </div>
      <div class="p-4">
        <p class="text-[11px] font-bold uppercase tracking-widest text-ink-soft">Closes</p>
        <p class="mt-1 font-bold">{{ fmtDay(ipo.close_date) }}</p>
      </div>
    </div>

    <div class="grid grid-cols-2 border-t border-ink text-xs">
      <div class="border-r border-ink p-4">
        <p class="text-[11px] font-bold uppercase tracking-widest text-ink-soft">Price</p>
        <p class="mt-1 font-bold tabular-nums">{{ fmtRs(ipo.price) }}</p>
      </div>
      <div class="p-4">
        <p class="text-[11px] font-bold uppercase tracking-widest text-ink-soft">Sector</p>
        <p class="mt-1 font-bold">{{ ipo.sector ?? '—' }}</p>
      </div>
    </div>

    <div class="border-t border-ink px-4 py-3 text-xs">
      <p class="mb-1 text-[11px] font-bold uppercase tracking-widest text-ink-soft">{{ status === 'Closed' ? 'Closed' : 'Closes (approx.)' }}</p>
      <div class="flex items-baseline justify-between gap-4 py-0.5"><span>🇳🇵 Nepal time</span><span class="font-bold tabular-nums">{{ fmtMoment(closeAt(ipo), NPT) }}</span></div>
      <div class="flex items-baseline justify-between gap-4 py-0.5"><span>🇯🇵 Japan time</span><span class="font-bold tabular-nums">{{ fmtMoment(closeAt(ipo), JST) }}</span></div>
    </div>
  </article>
</template>
