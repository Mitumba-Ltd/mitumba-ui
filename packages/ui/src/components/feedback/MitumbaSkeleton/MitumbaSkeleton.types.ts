import type { SxProps, Theme } from '@mui/material/styles'

export interface MitumbaSkeletonProps {
  /** Width of the skeleton block. */
  width?: string | number
  /** Height of the skeleton block. */
  height?: string | number
  /** Override the default border radius. */
  borderRadius?: number
  /** Visual variant. Defaults to 'rounded' (8px). */
  variant?: 'rectangular' | 'rounded' | 'circular'
  /**
   * The flat shapes of the onboarding and console designs. When set, the block is `aria-hidden`
   * (the container that holds the blocks carries `aria-busy` and a "Loading" status).
   * 'default' is the grey shimmer: `linear-gradient(90deg, backgroundSunken, shimmer 60%, backgroundSunken)`.
   * 'accent' is a flat `greenLight` block for the place a primary button will be.
   * When omitted the block keeps its original look.
   */
  tone?: 'default' | 'accent'
  /** Optional style overrides (applied when `tone` is set). */
  sx?: SxProps<Theme>
}
