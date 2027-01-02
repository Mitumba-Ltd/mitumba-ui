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
