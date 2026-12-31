import type React from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

/** A way to reach someone. */
export type NotificationChannel = 'in_app' | 'email' | 'push' | 'whatsapp' | 'telegram' | 'sms'

/** One category row: which channels it uses, and whether each is on. */
export interface NotificationPreferenceRow {
  /** Stable id, passed back in `onChange`. */
  id: string
  /** Row heading, e.g. "Orders". */
  label: string
  /** One line under the heading. */
  description?: string
  /** Some messages in this category always arrive: shows a lock and `requiredHint`. */
  required?: boolean
  /** Only these channels get a switch in this row. A channel not listed shows an empty cell. */
  channels: Array<{ channel: NotificationChannel; enabled: boolean }>
}

/** One switch that changed. */
export interface NotificationPreferenceChange {
  category: string
  channel: NotificationChannel
  enabled: boolean
}

export interface NotificationPreferencesGridProps {
  /** The rows, in display order. */
  categories: NotificationPreferenceRow[]
  /**
   * Column order and header labels. Default: In-app, Email, Push, WhatsApp, Telegram, SMS.
   * A column that no category uses is not shown.
   */
  columns?: Array<{ channel: NotificationChannel; label: string }>
  /** Channels that can't reach the person now: their switches are disabled but keep their value. Default none. */
  unavailable?: NotificationChannel[]
  /** Called once for each switch the person changes. */
  onChange: (change: NotificationPreferenceChange) => void
  /** Cells being saved: a spinner shows and the switch ignores input. */
  pending?: Array<{ category: string; channel: NotificationChannel }>
  /** Text for required rows. Default "Some messages here are required, such as security alerts." */
  requiredHint?: string
  /** Text for unavailable channels. Default "Not connected". */
  unavailableHint?: string
  /**
   * `grid` (default): category by channel table, cards on phones.
   * `channels-first`: a list of channels, each with a master switch, then one card per category with its channel switches.
   */
  layout?: 'grid' | 'channels-first'
  /** `channels-first`: one line under each channel name, e.g. "On for 6 of 8" or the address it reaches. */
  channelSummary?: Partial<Record<NotificationChannel, string>>
  /**
   * `channels-first`: the master switch of each channel. A channel master only gates delivery: turning it off
   * never changes the category switches. A message arrives when the channel AND the category are on.
   * A channel missing here counts as on.
   */
  channelEnabled?: Partial<Record<NotificationChannel, boolean>>
  /** `channels-first`: called when a channel master switch changes. */
  onChannelChange?: (change: { channel: NotificationChannel; enabled: boolean }) => void
  /** `channels-first`: text under a category's channel while its master is off. Default "Channel is off". */
  channelOffHint?: string
  /** `channels-first`: an icon in a 44 px tinted tile before each channel name (greyed while the channel is off or not available). */
  channelIcons?: Partial<Record<NotificationChannel, React.ReactNode>>
  /**
   * `channels-first`: draw each category as a navigation row (name, the channels it reaches, a chevron) that opens that category's
   * own page, instead of a card with a switch per channel. Called with the category id.
   */
  onOpenCategory?: (categoryId: string) => void
  /** `channels-first` with `onOpenCategory`: the page a category row links to, so the row is a real link. Receives the category id. */
  categoryHref?: (categoryId: string) => string
  /** `channels-first` with `onOpenCategory`: the line when a category reaches no channel. Default "Off". */
  noChannelsLabel?: string
  /** `channels-first` with `onOpenCategory`: the pill on a required category. Default "Always on". */
  requiredLabel?: string
  /** `channels-first`: the two section headings. Defaults "Where we can reach you" and "What you hear about". */
  sectionLabels?: { channels?: string; categories?: string }
  /** Shows skeleton rows instead of the grid. */
  loading?: boolean
  /** Optional style overrides for the outer box. */
  sx?: SxProps<Theme>
}
