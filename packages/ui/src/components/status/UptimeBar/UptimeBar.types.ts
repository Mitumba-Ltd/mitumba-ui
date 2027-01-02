import type { ReactNode } from 'react'

export type UptimeDayState = 'operational' | 'degraded' | 'down' | 'maintenance'

export interface UptimeDay {
  /** A UTC day, for example `2027-01-02`. */
  date: string
  state: UptimeDayState
  /** Minutes measured that day. 0 means no data: the cell is drawn grey and the tooltip says "no data". */
  measuredMinutes: number
  uptimePercent: number | null
  downMinutes?: number
  degradedMinutes?: number
  maintenanceMinutes?: number
  incidentIds?: string[]
}

export interface UptimeBarSummary {
  label: string
  /** Average uptime over the days with data, weighted by measured minutes. `null` when no day has data. */
  uptimePercent: number | null
  /** The days with data. */
  days: number
  /** The days that were degraded, down or in maintenance. */
  problemDays: number
}

export interface UptimeBarProps {
  /** Oldest first. Fewer than `count` are padded on the left with "no data" cells; more are cut to the latest `count`. */
  days: UptimeDay[]
  /** The number of cells: 90 on a laptop, 45 on a phone. @default 90 */
  count?: number
  /** The accessible name, for example "Listings". The group label adds the uptime and the number of days with problems. */
  label: string
  /** Builds the tooltip and the screen reader text for one day. The default gives the date, the state word, the uptime, the minutes and the incident ids. */
  renderDay?: (day: UptimeDay | null, date: string | null) => ReactNode
  /** Builds the group's label from its summary, for a language other than English. The default is "Listings, 99.9% uptime, 3 days with problems". */
  describe?: (summary: UptimeBarSummary) => string
  /** 20, 30 or 44 px high (26 and 36 px on phones). @default 'default' */
  height?: 'short' | 'default' | 'tall'
  /** A skeleton of the same height. @default false */
  loading?: boolean
}
