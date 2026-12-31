/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { ShopHeader, ShopSummaryCard } from './ShopSummary'
import { FollowButton } from '../../seller/FollowButton'

const meta: Meta = { title: 'Product/ShopSummary', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const follow = <FollowButton size="sm" following={false} onFollow={() => {}} onUnfollow={() => {}} labels={{ follow: 'Follow', following: 'Following', unfollow: 'Unfollow' }} />
const pieces = [1, 2, 3, 4].map((n) => ({ id: `p${n}`, imageUrl: `https://placehold.co/200x200?text=${n}`, title: `Piece ${n}`, priceLabel: `KSh ${n}00`, href: '#' }))
const card = { name: 'Wanjiru Vintage', href: '#', ratingLabel: '4.9', reviewCountLabel: '212 reviews', replyTimeLabel: 'Replies in an hour', verified: true, verifiedLabel: 'Verified shop', followSlot: follow }
const tabs = [{ id: 'items', label: 'Items', href: '#' }, { id: 'info', label: 'Info', href: '#' }, { id: 'reviews', label: 'Reviews', href: '#' }]
const header = { name: 'Wanjiru Vintage', verified: true, verifiedLabel: 'Verified shop', tagline: 'Curated vintage from Nairobi', numbers: [{ label: 'Items', value: '128' }, { label: 'Followers', value: '1.2k' }, { label: 'Rating', value: '4.9' }, { label: 'Replies', value: 'in an hour' }], followSlot: follow, messageAction: { label: 'Message', onClick: () => {} }, tabs, activeTabId: 'items', tabsLabel: 'Shop sections' }

export const CardWithPieces: Story = { render: () => <div style={{ maxWidth: 420 }}><ShopSummaryCard {...card} pieces={pieces} seeAll={{ label: 'See all pieces', href: '#' }} /></div> }
export const CardWithoutPieces: Story = { render: () => <div style={{ maxWidth: 420 }}><ShopSummaryCard {...card} /></div> }
export const HeaderWithCover: Story = { render: () => <ShopHeader {...header} coverUrl="https://placehold.co/1200x160/cde" /> }
export const HeaderWithoutCover: Story = { render: () => <ShopHeader {...header} /> }
export const HeaderAway: Story = { render: () => <ShopHeader {...header} away={{ label: 'The shop is away', until: 'until 14 January' }} /> }
export const HeaderCompact: Story = { render: () => <ShopHeader {...header} compact /> }

/** The chosen `prod-routes` V1 shop bar: logo, name, tabs on a laptop, Follow. Below 900 px the tabs are left out. */
export const HeaderBar: Story = { render: () => <ShopHeader {...header} look="bar" tabs={[{ id: 'items', label: 'Items', href: '#' }, { id: 'about', label: 'About', href: '#' }, { id: 'reviews', label: 'Reviews', href: '#' }]} /> }
