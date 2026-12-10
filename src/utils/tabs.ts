import type { TabKey } from '../types'

/** Every category is its own page. `alerts` says whether the scraper sends phone alerts for it. */
export const TABS: { key: TabKey; label: string; alerts: boolean }[] = [
  { key: 'eligible', label: 'Eligible', alerts: true },
  { key: 'all', label: 'All', alerts: true },
  { key: 'foreign', label: 'Foreign 10%', alerts: true },
  { key: 'general', label: 'General Public', alerts: true },
  { key: 'upcoming', label: 'Upcoming', alerts: true },
  { key: 'local', label: 'Local Residents', alerts: false },
  { key: 'funds', label: 'Mutual Funds', alerts: false },
  { key: 'rights', label: 'Right Shares', alerts: false },
  { key: 'debentures', label: 'Debentures', alerts: false },
]

export const TAB_KEYS = TABS.map((t) => t.key)
