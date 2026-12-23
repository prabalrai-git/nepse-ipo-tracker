import type { TabKey } from '../types'

export const TABS: { key: TabKey; label: string }[] = [
  { key: 'current', label: 'Current' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'foreign', label: 'Foreign 10%' },
]

export const TAB_KEYS = TABS.map((t) => t.key)
