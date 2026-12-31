import type { Meta, StoryObj } from '@storybook/react'
import { OrderCard } from './OrderCard'

const meta: Meta<typeof OrderCard> = {
  title: 'Commerce/OrderCard',
  component: OrderCard,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof OrderCard>

export const Default: Story = {
  args: {
    orderShortId: 'a9331769',
    title: "Levi's 501 Original Fit Stonewash",
    imageUrl: 'https://placehold.co/160x160',
    totalKes: 2500,
    deliveryFeeKes: 200,
    status: 'shipped',
    createdAt: 'Jun 15, 2024',
    onClick: () => {},
  },
}

export const Delivered: Story = {
  args: { ...Default.args, status: 'delivered' },
}

export const Cancelled: Story = {
  args: { ...Default.args, status: 'cancelled' },
}

export const Disputed: Story = {
  args: { ...Default.args, status: 'disputed' },
}

export const NoImage: Story = {
  args: { ...Default.args, imageUrl: undefined },
}

/** A multi-item order: up to four photos stacked, the first item's on top, with the unit count. */
export const StackedItems: Story = {
  args: {
    ...Default.args,
    status: 'paid',
    images: [
      'https://placehold.co/160x160/3D9A52/FFFFFF?text=1',
      'https://placehold.co/160x160/A0522D/FFFFFF?text=2',
      'https://placehold.co/160x160/1F3A5F/FFFFFF?text=3',
      'https://placehold.co/160x160/C9A227/FFFFFF?text=4',
    ],
    itemCount: 6,
  },
}

export const StackedItemsMobile: Story = {
  args: StackedItems.args,
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

/** Awaiting payment: there is no package yet, so no Track action, even with `onTrack`. */
export const PendingWithoutTrack: Story = {
  args: { ...Default.args, status: 'pending', onTrack: () => {} },
}

export const Mobile: Story = {
  args: Default.args,
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

export const AsLinkWithHeading: Story = {
  args: {
    ...Default.args,
    onClick: undefined,
    href: '/orders/a9331769',
    titleLevel: 2,
    onTrack: () => {},
  },
  parameters: { viewport: { defaultViewport: 'desktop' } },
}

export const MobileAsLink: Story = {
  args: {
    ...Default.args,
    onClick: undefined,
    href: '/orders/a9331769',
    titleLevel: 2,
    onTrack: () => {},
  },
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

const AS = 'https://mitumba-marketplace-design.pages.dev/assets'
/** The chosen `or-list` B, the phone of D: the journey rows with a seven-step track and the next line. */
export const ChosenJourneyRows: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 10, maxWidth: 420 }}>
      <OrderCard look="marketplace" orderShortId="A41F7C02" title="Rust wrap dress" shopName="Wanjiru Vintage" dateLabel="Mon 28 Dec" imageUrl={`${AS}/dress.webp`} status="shipped" createdAt="2026-12-28" total={1590} progress={4} nextLabel="Collect it. Code 4827" nextTone="action" onClick={() => {}} />
      <OrderCard look="marketplace" orderShortId="B93E10D7" title="Leather sneakers" shopName="Achieng Thrift House" dateLabel="Mon 28 Dec" imageUrl={`${AS}/shoes.webp`} status="shipped" createdAt="2026-12-28" total={2820} progress={3} nextLabel="On its way to Nairobi CBD. Arrives Wed 30 Dec" />
      <OrderCard look="marketplace" orderShortId="D61B08F3" title="Kids dungarees set" shopName="Kilimani Closet" dateLabel="Sun 27 Dec" imageUrl={`${AS}/kids.webp`} status="cancelled" createdAt="2026-12-27" total={855} nextLabel="Refunded KSh 855 to M-Pesa" />
    </div>
  ),
}
