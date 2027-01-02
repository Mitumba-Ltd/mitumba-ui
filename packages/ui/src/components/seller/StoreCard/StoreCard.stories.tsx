import type { Meta, StoryObj } from '@storybook/react'
import { StoreCard } from './StoreCard'
import { FollowButton } from '../FollowButton'

const meta: Meta<typeof StoreCard> = {
  title: 'Seller/StoreCard',
  component: StoreCard,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof StoreCard>

export const Default: Story = {
  args: {
    name: 'KisumuKicks',
    subtitle: '24 listings · Sneakers',
    onClick: () => {},
  },
}

export const WithAvatar: Story = {
  args: {
    name: 'Nairobi Vintage',
    avatarUrl: 'https://placehold.co/96',
    subtitle: '56 listings · Vintage Fashion',
    onClick: () => {},
  },
}

export const NoSubtitle: Story = {
  args: { name: 'New Store', onClick: () => {} },
}

export const Mobile: Story = {
  args: Default.args,
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

export const AsLinkWithHeading: Story = {
  args: {
    name: 'Nairobi Vintage',
    subtitle: '56 listings · Vintage Fashion',
    href: '/stores/nairobi-vintage',
    titleLevel: 2,
  },
  parameters: { viewport: { defaultViewport: 'desktop' } },
}

export const MobileAsLink: Story = {
  args: {
    name: 'Nairobi Vintage',
    subtitle: '56 listings · Vintage Fashion',
    href: '/stores/nairobi-vintage',
    titleLevel: 2,
  },
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

/** The shop card of the redesigned Home and Shops pages: a strip of recent pieces, the facts, a verified tick and a Follow button. */
export const WithStripAndFollow: StoryObj<typeof StoreCard> = {
  render: () => (
    <div style={{ width: 340 }}>
      <StoreCard
        name="Wanjiru Vintage"
        cityLabel="Nairobi"
        ratingLabel="4.9 (212)"
        followerCountLabel="1.2k followers"
        verified
        verifiedLabel="Verified shop"
        coverImages={['https://placehold.co/200x200', 'https://placehold.co/200x200/ccc', 'https://placehold.co/200x200/aaa']}
        href="#"
        followSlot={<FollowButton size="sm" following={false} onFollow={() => {}} onUnfollow={() => {}} labels={{ follow: 'Follow', following: 'Following', unfollow: 'Unfollow' }} />}
      />
    </div>
  ),
}
/** Without a strip. */
export const WithoutStrip: StoryObj<typeof StoreCard> = { render: () => <div style={{ width: 340 }}><StoreCard name="Kilimani Closet" cityLabel="Nairobi" ratingLabel="4.7 (88)" href="#" /></div> }

const stripPhoto = (c: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="120"><rect width="200" height="120" fill="${c}"/></svg>`)}`
/** The chosen home shop card (`home-shops` V1): joined photo strip, soft avatar, name, city and rating, Follow, and a footer line. */
export const ChosenHomeShop: StoryObj<typeof StoreCard> = {
  render: () => (
    <div style={{ width: 394 }}>
      <StoreCard
        look="marketplace"
        name="Wanjiru Vintage"
        cityLabel="Nairobi"
        ratingLabel="4.9 (214)"
        footerLabel="42 pieces · Replies in about an hour"
        coverImages={[stripPhoto('#E6D9C8'), stripPhoto('#D6DEE8'), stripPhoto('#C9DCCB')]}
        href="#"
        followSlot={<FollowButton size="sm" following={false} onFollow={() => {}} onUnfollow={() => {}} labels={{ follow: 'Follow', following: 'Following', unfollow: 'Unfollow' }} />}
      />
    </div>
  ),
}
