import type { ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'
import type { HeadingLevel } from '../../../types/semantic'

export type BannerSeverity = 'success' | 'error' | 'warning' | 'info' | 'neutral'
export type BannerAppearance = 'banner' | 'strip' | 'notice' | 'inline'

export interface MitumbaBannerProps {
  /** Primary heading of the banner. Optional; with `appearance="strip"` the text is `children` and there is no title. */
  title?: string
  /** Detailed description or message. */
  children?: ReactNode
  /** Visual severity level. Defaults to 'info'. */
  severity?: BannerSeverity
  /**
   * Optional leading icon. Defaults to severity-aware icons. With `appearance="strip"` a string is a
   * Material Symbols name, for example 'link_off'.
   */
  icon?: ReactNode
  /** Called when the close button is clicked. */
  onClose?: () => void
  /** Action element (e.g. Button) to show on the right. */
  action?: ReactNode
  /** Optional style overrides. */
  sx?: SxProps<Theme>
  /**
   * Emits an h1-h6 element for the banner title when provided. When omitted the
   * title keeps its current non-heading paragraph element and unchanged visual
   * size/weight.
   */
  titleLevel?: HeadingLevel
  /**
   * 'banner' (default) is the existing banner. 'strip' is a rounded strip: an icon, the text
   * (`children`) and an optional underlined action, with no title and no close button.
   */
  appearance?: BannerAppearance
  // `inline`: the marketplace notice. A 12 px radius block in the tone's light fill, a bare 22 px icon in the tone's ink,
  // the text (`children`) in the primary ink at 14 px, and the action (`actionLabel`/`onAction`, or `action`) as a 36 px
  // green outline pill at the right. No border, no title, no close button.
  /** strip: text of the underlined action at the end of the strip. */
  actionLabel?: string
  /** strip and notice: called when the action is pressed. */
  onAction?: () => void
  /** strip: a 32 px photo with an 8 px radius after the icon. Decorative unless alt is given. */
  media?: { src: string; alt?: string }
  /** strip: bold text before the message, in the tone's dark ink, for example "Overdue by 2 h". The banner never works it out. */
  lead?: string
  /** strip: a 1 px border in the tone. */
  bordered?: boolean
  /**
   * strip: 'solid' draws the action as a solid 34 px button (an urgent strip); the default is the underlined text action.
   * inline: 'outline' (the default) is the 36 px green outline pill, 'link' a bold underlined green text link (the floating "Keep what we had" strip).
   * notice: 'outline' (the default) is a 36 px outline button at the right, a text link under the body on a phone.
   */
  actionVariant?: 'solid' | 'outline' | 'link'
}