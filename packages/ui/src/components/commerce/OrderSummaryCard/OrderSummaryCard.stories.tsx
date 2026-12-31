import type { Meta, StoryObj } from '@storybook/react'
import { OrderSummaryCard } from './OrderSummaryCard'

const meta: Meta<typeof OrderSummaryCard> = {
  title: 'Commerce/OrderSummaryCard',
  component: OrderSummaryCard,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof OrderSummaryCard>

export const Default: Story = {
  args: {
    items: [
      { label: 'Subtotal', amountKes: 4500 },
      { label: 'Delivery', amountKes: 350 },
    ],
    totalKes: 4850,
    onAction: () => {},
    trustLine: 'Secure Checkout · M-Pesa Escrow',
  },
}

export const WithDiscount: Story = {
  args: {
    items: [
      { label: 'Subtotal', amountKes: 6000 },
      { label: 'Delivery', amountKes: 200 },
      { label: 'Promo Code', amountKes: 500, isDiscount: true },
    ],
    totalKes: 5700,
    onAction: () => {},
    trustLine: 'Secure Checkout · M-Pesa Escrow',
  },
}

export const Loading: Story = {
  args: { ...Default.args, loading: true },
}

export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
}

export const NoAction: Story = {
  args: {
    items: [
      { label: 'Subtotal', amountKes: 2500 },
      { label: 'Delivery', amountKes: 150 },
    ],
    totalKes: 2650,
  },
}

export const Mobile: Story = {
  args: { ...Default.args, titleLevel: 2 },
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

export const DesktopWithHeading: Story = {
  args: { ...Default.args, titleLevel: 2 },
  parameters: { viewport: { defaultViewport: 'desktop' } },
}

/** The chosen cart page summary. */
export const Marketplace: Story = {
  args: { look: 'marketplace', items: [{ label: 'Items (3)', amountKes: 5040 }], totalKes: 5040, actionLabel: 'Checkout (3 items)', onAction: () => {}, trustLine: 'Only the items you pick are ordered · Delivery is priced for your address at checkout' },
}

/** The chosen cart summary (`cart-page`, 340 px wide on a laptop): Items (3), Total, Checkout (3 items), the plain note. */
export const ChosenCartSummary: StoryObj<typeof OrderSummaryCard> = {
  render: () => (
    <div style={{ maxWidth: 340 }}>
      <OrderSummaryCard look="marketplace" items={[{ label: 'Items (3)', amount: 5040 }]} total={5040} actionLabel="Checkout (3 items)" trustLine="Only the items you pick are ordered · Delivery is priced for your address at checkout" />
    </div>
  ),
}
