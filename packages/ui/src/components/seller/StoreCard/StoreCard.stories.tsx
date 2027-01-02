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

const stripPhoto = (name: string) => `https://placehold.co/300x300?text=${name}`
const shops = [
  { name: 'Wanjiru Vintage', rating: '4.9 (214)', footer: '42 pieces · Replies in about an hour', photos: ['dress', 'men', 'outerwear'], following: false },
  { name: 'Kilimani Closet', rating: '4.8 (168)', footer: '58 pieces · Replies in about 3 hours', photos: ['tote-bags', 'bottom', 'shoes'], following: true },
  { name: 'Achieng Thrift House', rating: '4.7 (97)', footer: '31 pieces · Replies the same day', photos: ['top', 'kids', 'fabric'], following: false },
]
/** The chosen home shop cards (`home-shops` V1): three to a row on a laptop, one per row on a phone. Joined photo strip, soft avatar, name, city and rating, Follow, and a footer line. */
export const ChosenHomeShop: StoryObj<typeof StoreCard> = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
      {shops.map((s) => (
        <StoreCard
          key={s.name}
          look="marketplace"
          name={s.name}
          cityLabel="Nairobi"
          ratingLabel={s.rating}
          footerLabel={s.footer}
          coverImages={s.photos.map(stripPhoto)}
          href="#"
          followSlot={<FollowButton size="sm" following={s.following} onFollow={() => {}} onUnfollow={() => {}} labels={{ follow: 'Follow', following: 'Following', unfollow: 'Unfollow' }} />}
        />
      ))}
    </div>
  ),
}

const fl = { follow: 'Follow', following: 'Following', unfollow: 'Unfollow' }
const reply = ['Replies in about an hour', 'Replies in about 3 hours', 'Replies the same day']
/** The chosen shop directory (`route-shops` V1): three to a row on a laptop, one on a phone. Three inset photos, the shop line with the compact Follow, a footer line. */
export const ChosenShopDirectory: StoryObj<typeof StoreCard> = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
      {shops.map((s, i) => (
        <StoreCard
          key={s.name}
          look="inset"
          name={s.name}
          cityLabel={['Nairobi', 'Nairobi', 'Kisumu'][i]}
          ratingLabel={s.rating}
          footerLabel={`${[42, 58, 31][i]} pieces · ${reply[i]}`}
          coverImages={s.photos.map(stripPhoto)}
          href="#"
          followSlot={<FollowButton size="compact" following={s.following} onFollow={() => {}} onUnfollow={() => {}} labels={fl} />}
        />
      ))}
    </div>
  ),
}

/** The chosen Following page (`following-page` V1): each shop with a count of what is new, a menu, and its newest pieces (six on a laptop, three on a phone). */
export const ChosenFollowing: StoryObj<typeof StoreCard> = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {shops.map((s, i) => (
        <StoreCard
          key={s.name}
          look="latest"
          name={s.name}
          cityLabel={['Nairobi', 'Nairobi', 'Kisumu'][i]}
          ratingLabel={s.rating}
          badge={i < 2 ? `${[3, 2][i]} new` : undefined}
          menuSlot={<button type="button" aria-label={`More about ${s.name}`} style={{ width: 40, height: 40, border: 0, background: 'transparent', borderRadius: 20, cursor: 'pointer' }}>···</button>}
          coverImages={['dress', 'men', 'outerwear', 'tote-bags', 'bottom', 'shoes'].map(stripPhoto)}
          href="#"
        />
      ))}
    </div>
  ),
}
