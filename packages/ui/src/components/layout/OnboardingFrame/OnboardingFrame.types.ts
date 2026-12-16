import type { ReactNode } from 'react'

export type OnboardingFrameVariant = 'card' | 'band' | 'split'

export interface OnboardingFrameProps {
  /** Which frame: a card on the rosette, a green band with a rising card, or a photo beside the form. Defaults to 'card'. */
  variant?: OnboardingFrameVariant
  /** Screen size. 'auto' switches at the `md` breakpoint (900 px). Defaults to 'auto'. */
  size?: 'auto' | 'laptop' | 'phone'
  /** A wide card (780 px, or 820 px in the band) for a two-column body. Defaults to false. */
  wide?: boolean
  /** The logo mark. The app passes it; the frame never imports a brand asset. It is drawn white on the band and the photo. */
  logo: ReactNode
  /** Screen title, rendered as the page h1: the first line inside the card, in the band, or in the form column. */
  title?: string
  /** One line under the title. */
  subtitle?: ReactNode
  /** Band only: extra content under the subtitle, inside the band. */
  bandExtra?: ReactNode
  /** Split only: the photo and the one line shown over it. */
  split?: { image: string; headline: string; supporting?: string }
  /** Top right: the signed-in account chip. Omit before sign-in. */
  account?: ReactNode
  /** Under the card: a LegalLinks element. */
  legal?: ReactNode
  /** Phone only. No title and no legal links; a short band (120 px) or a card at the top, for loading, error and success states. Defaults to false. */
  plain?: boolean
  /** The figure behind the card. Defaults to the rosette; pass null for none. */
  backdrop?: ReactNode | null
  /** The screen body. */
  children: ReactNode
}
