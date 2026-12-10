<script setup lang="ts">
import { nextTick, watch } from 'vue'
import type { TabKey } from '../types'
import { TABS } from '../utils/tabs'

const props = defineProps<{
  modelValue: TabKey
  counts: Record<TabKey, number>
}>()
defineEmits<{ 'update:modelValue': [TabKey] }>()

// With eight categories the strip scrolls: keep the selected one in view.
watch(() => props.modelValue, async () => {
  await nextTick()
  document.querySelector('[role=tab][aria-selected=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
}, { flush: 'post' })
</script>

<template>
  <div class="no-scrollbar overflow-x-auto border-b border-ink px-4 py-3" role="tablist" aria-label="Categories">
    <div class="flex w-max gap-2">
      <button
        v-for="t in TABS"
        :key="t.key"
        role="tab"
        type="button"
        :aria-selected="modelValue === t.key"
        class="flex items-center gap-2 whitespace-nowrap border border-ink px-3 py-1.5 text-xs font-bold"
        :class="modelValue === t.key ? 'bg-brand text-ink' : 'bg-paper text-ink active:bg-paper-deep'"
        @click="$emit('update:modelValue', t.key)"
      >
        {{ t.label }}
        <span class="tabular-nums" :class="modelValue === t.key ? 'text-ink' : 'text-ink-soft'">{{ counts[t.key] }}</span>
      </button>
    </div>
  </div>
</template>
