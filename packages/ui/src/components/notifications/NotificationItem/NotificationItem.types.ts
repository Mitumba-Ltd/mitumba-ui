/** Where a notification or one of its actions leads: an app route, or an https URL. */
export type NotificationLink = { route: string } | { url: string }

export interface NotificationAction {
  label: string
  link: NotificationLink
}

export type NotificationCategory = 'account' | 'orders' | 'payments' | 'messages' | 'store' | 'deals' | 'announcements' | 'operations'

export interface NotificationItemProps {
  title: string
  body: string
  /** ISO timestamp. Shown relative ("5 min ago"); the absolute time is the element's title. */
  createdAt: string
  unread: boolean
  /** Picks the leading icon (a NotificationCategory). Unknown or omitted: a bell. */
  category?: string
  /** At most two are shown; extra entries are ignored. Rendered as text buttons under the body. */
  actions?: NotificationAction[]
  /** Makes the whole row a link. Omitted or null: the row is not clickable. */
  link?: NotificationLink | null
  /** Shown as "×N" next to the title when greater than 1. Default 1. */
  count?: number
  /** Called with the row's or the chosen action's link, so the app can route or open it. */
  onNavigate?: (link: NotificationLink) => void
  /** A menu on the row, for example Mark as read and Delete. It replaces nothing: the row keeps its actions. */
  menu?: Array<{ id: string; label: string }>
  /** Called with the chosen menu item's id. */
  onMenuSelect?: (id: string) => void
  /** The accessible name of the menu button. The title is added. @default 'More' */
  menuLabel?: string
  /** `needs-you`: the row says it is waiting for the person, in text, and draws a stronger border. @default 'normal' */
  emphasis?: 'needs-you' | 'normal'
  /** The text of the needs-you mark, for example "Needs you". */
  needsYouLabel?: string
  /**
   * `card` is the original row. `feed` is the marketplace feed row (a round photo, initials or icon at the left, the time at the top right on a laptop and under the body on a phone, an unread dot, and the actions as pills: the first filled while unread). `compact` is the one-line row of the "Everything else" list (a 36 px lead, the title and time, the first action as a link on a laptop and a chevron on a phone).
   * `panel` is the row inside the shell's notifications panel: a 44 px lead, the title, the body, the time under it, an unread dot at the right and a green tint while unread; no actions.
   * @default 'card'
   */
  look?: 'card' | 'feed' | 'compact' | 'panel'
  /** The lead of the `feed` and `compact` looks. Without it the category icon is drawn in a round tile. */
  lead?: { imageUrl?: string; initials?: string; icon?: string }
  /** A time label from the app (for example "Yesterday") instead of the relative time. */
  timeLabel?: string
  /** Reference time for the relative label. Default: now. For stable stories and tests. */
  now?: Date
}
