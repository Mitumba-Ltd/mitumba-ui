import React, { useEffect } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { OfflineBanner } from './OfflineBanner'

const meta: Meta<typeof OfflineBanner> = {
  title: 'Feedback/OfflineBanner',
  component: OfflineBanner,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof OfflineBanner>

/** The banner renders only while the browser reports no connection, so the stories take the connection down. */
function Offline({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    Object.defineProperty(window.navigator, 'onLine', { value: false, configurable: true })
    window.dispatchEvent(new Event('offline'))
  }, [])
  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{children}</>
}
const stage = (node: React.ReactNode, w: number, h = 420) => (
  <Box sx={{ position: 'relative', width: w, height: h, transform: 'translateZ(0)', bgcolor: tokens.colors.background, overflow: 'hidden' }}>
    <Offline>{node}</Offline>
  </Box>
)

export const Default: Story = {
  args: {},
}

/** Today's banner is unchanged when no new prop is given (it shows only offline). */
export const TodaysBanner: Story = { render: () => stage(<OfflineBanner />, 640, 160) }

/** A floating card at the foot of the page, laptop 1280. */
export const ToastLaptop: Story = { render: () => stage(<OfflineBanner variant="toast" onRetry={() => {}} />, 1280) }
/** With what waits under the title. */
export const ToastWithDetail: Story = {
  render: () => stage(<OfflineBanner variant="toast" onRetry={() => {}} detail="Showing what you opened earlier. Your cart, saved items and messages update when you reconnect." />, 1280),
}
/** Phone 375: edge to edge minus 12 px, above a 96 px bottom bar. */
export const ToastPhone: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => stage(<OfflineBanner variant="toast" bottomOffset={96} onRetry={() => {}} detail="Your cart is saved on this device." />, 375, 760),
}
/** When the connection returns the toast says so for 3 seconds. Use the browser's offline switch to see it. */
export const BackOnline: Story = {
  render: () => <Box sx={{ position: 'relative', width: 1280, height: 200, transform: 'translateZ(0)' }}><OfflineBanner variant="toast" backOnlineLabel="Back online" detail="Your cart is saved on this device." /></Box>,
}

const MARKET_MESSAGE = 'You are offline. Showing what you opened earlier. Cart, saved items and messages update when you reconnect.'
/** The chosen marketplace look on a phone 375 (`home-error`): one message, Try again, 12 px from each side and above the 84 px bottom bar. */
export const MarketplacePhone: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => stage(<OfflineBanner variant="toast" look="marketplace" message={MARKET_MESSAGE} retryLabel="Try again" onRetry={() => {}} />, 375, 784),
}
/** The chosen marketplace look on a laptop 1280: 640 px wide, 24 px from the bottom. */
export const MarketplaceLaptop: Story = {
  render: () => stage(<OfflineBanner variant="toast" look="marketplace" message={MARKET_MESSAGE} retryLabel="Try again" onRetry={() => {}} />, 1280, 744),
}
