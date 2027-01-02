import type { ReactNode } from 'react'

export interface ActionBarProps {
  /** 'light' (default) is the white bar of a step or a phone form; 'dark' is the unsaved-changes bar. */
  tone?: 'light' | 'dark'
  /** 'laptop' is a 76 px bar with a start and an end group; 'phone' shares the width between the two. Defaults from the viewport: laptop from 900 px. */
  layout?: 'laptop' | 'phone'
  /** The left group on a laptop (Back, Save as draft) and the first button on a phone. On the dark bar it is drawn before `end` in the right group (Discard). */
  start?: ReactNode
  /** The right group on a laptop (Continue, Publish) and the last button on a phone. */
  end?: ReactNode
  /** The one-line summary. On the dark bar, and on the light laptop bar (the chosen profile save bar: the message at the left, `start` and `end` together at the right). Phone light bars ignore it. It is announced politely once, when the dark bar opens. Example: for example "You changed the tagline and 2 counties". It is announced politely once, when the bar opens. */
  message?: ReactNode
  /** The Material Symbols name before the message. Defaults to 'edit_note'. */
  messageIcon?: string
  /** The phone width shares of `start` and `end`. Defaults to [1, 1.4]. */
  flex?: [number, number]
  /** 'fixed' to the viewport (default), or 'absolute' inside a sheet or frame that is `position: relative`. */
  position?: 'fixed' | 'absolute'
  /** Shows the bar. When false it slides down by its height, leaves the tab order and the page's reserved height. Defaults to true. */
  open?: boolean
  /** The region name. Defaults to "Page actions" (light) or "Unsaved changes" (dark). */
  label?: string
}