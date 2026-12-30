import type React from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

/**
 * Props for the OfflineBanner component.
 */
export interface OfflineBannerProps {
  /** Called when the retry button is clicked. */
  onRetry?: () => void
  /** Optional style overrides. */
  sx?: SxProps<Theme>
  /**
   * `banner` keeps today's look (default). `toast` is a floating card at the foot of the page: 640 px wide at most on a laptop,
   * the full width minus 12 px a side on a phone.
   */
  variant?: 'banner' | 'toast'
  /** Lines of what waits ("Your cart is saved on this device"), shown under the title. */
  detail?: React.ReactNode
  /** Shown for 3 seconds when the connection returns. Default: nothing is shown once the device is back online. */
  backOnlineLabel?: string
  /** Distance of the toast from the bottom edge, to clear a bottom bar. Default 24 on a laptop and 12 on a phone. */
  bottomOffset?: number
}
