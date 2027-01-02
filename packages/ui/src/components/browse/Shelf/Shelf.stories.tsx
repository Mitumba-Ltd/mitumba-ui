/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Shelf } from './Shelf'
import { ListingCard } from '../../listing/ListingCard'
import { FollowButton } from '../../seller/FollowButton'

const meta: Meta<typeof Shelf> = { title: 'Browse/Shelf', component: Shelf, tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj<typeof Shelf>
const labels = { previous: 'Previous pieces', next: 'Next pieces' }
const pieces = ['Rust wrap dress', 'Straight-leg jeans', 'Leather sneakers', 'Denim jacket', 'Silk scarf', 'Wool coat', 'Linen shirt'].map((title, i) => (
  <ListingCard key={title} id={String(i)} title={title} price={900 + i * 250} media={['https://placehold.co/300x400']} href="#" metaLine="M · Good" onSaveToggle={() => {}} saveState="unsaved" />
))

/** Fresh today, with See all and arrows (1280). */
export const Default: Story = { args: { title: 'Fresh today', subtitle: 'Listed in the last day', seeAll: { label: 'See all', href: '#' }, labels, children: pieces } }
/** A row per shop: the shop line with Follow sits above the cards. */
export const CustomHeader: Story = {
  args: {
    title: 'Wanjiru Vintage', labels, children: pieces, seeAll: { label: 'Visit shop', href: '#' },
    header: <FollowButton size="sm" following={false} onFollow={() => {}} onUnfollow={() => {}} labels={{ follow: 'Follow', following: 'Following', unfollow: 'Unfollow' }} />,
  },
}
export const Loading: Story = { args: { title: 'Fresh today', labels, loading: true } }
/** A swipe row with a peek of the next card (375). */
export const Phone: Story = { args: { title: 'Recently viewed', labels, children: pieces }, parameters: { viewport: { defaultViewport: 'mobile1' } } }

/** The chosen home row (`home-fresh` V2): a heading, "See all dresses" and no arrows. */
export const ChosenHomeRow: Story = { args: { title: 'New in dresses', seeAll: { label: 'See all dresses', href: '#' }, showArrows: false, labels, children: pieces } }

const img = (name: string) => `https://placehold.co/400x400?text=${name}`
const plainCard = (id: string, title: string, price: number, photo: string, metaLine: string, saved = false) => (
  <ListingCard key={id} id={id} title={title} price={price} media={[img(photo)]} href="#" look="plain" metaLine={metaLine} onSaveToggle={saved ? () => {} : undefined} saveState={saved ? 'unsaved' : 'hidden'} />
)
const recent = [
  ['Straight-leg jeans', 1100, 'jeans', 'Size 32 · Good'], ['Leather sneakers', 2400, 'shoes', 'Size 42 · Very good'], ['Linen overshirt', 950, 'top', 'Size M · Good'],
  ['Kids dungarees set', 700, 'kids', 'Age 2 · Like new'], ['Kitenge fabric, 6 yards', 1500, 'fabric', 'Unused'], ['Silk scarf and belt set', 600, 'accessory', 'One size · Very good'],
] as const

/** The chosen Recently viewed row (`home-hero-in`): six to a row on a laptop, three on a phone, and Clear on the right. */
export const ChosenRecentlyViewed: Story = {
  args: {
    title: 'Recently viewed', subtitle: 'Pieces you looked at in the last week', action: { label: 'Clear', onClick: () => {} }, showArrows: false, gap: 12,
    cardWidth: { xs: 'calc((100% - 24px) / 3)', md: 'calc((100% - 60px) / 6)' }, labels,
    children: recent.map(([t, p, ph, m], i) => plainCard(String(i), t, p, ph, m)),
  },
}

/** The chosen row per followed shop (`home-following`): the shop's initials and line, Visit shop, and its latest pieces. */
export const ChosenShopRow: Story = {
  args: {
    title: 'Wanjiru Vintage', subtitle: 'Nairobi · 4.9 (214)', shop: { initials: 'WV' }, seeAll: { label: 'Visit shop', href: '#' }, showArrows: false, cardWidth: { xs: 150, md: 200 }, labels,
    children: [['Rust wrap dress', 1400, 'dress', 'Size M · Good'], ['Men’s denim jacket', 1800, 'men', 'Size L · Very good'], ['Green wool jacket', 2200, 'outerwear', 'Size S · Like new'], ['Leather tote and backpack', 2600, 'tote-bags', 'One size · Good'], ['Straight-leg jeans', 1100, 'jeans', 'Size 32 · Good']].map(([t, p, ph, m], i) => plainCard(String(i), t as string, p as number, ph as string, m as string, true)),
  },
}
