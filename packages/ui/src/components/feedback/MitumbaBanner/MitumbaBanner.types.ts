import type { ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'
import type { HeadingLevel } from '../../../types/semantic'

export type BannerSeverity = 'success' | 'error' | 'warning' | 'info' | 'neutral'
export type BannerAppearance = 'banner' | 'strip'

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
  /** strip: text of the underlined action at the end of the strip. */
  actionLabel?: string
  /** strip: called when the action is pressed. */
  onAction?: () => void
}