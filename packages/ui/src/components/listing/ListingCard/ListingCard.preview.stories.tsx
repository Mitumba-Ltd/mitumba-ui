import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { ListingCard } from './ListingCard'

const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="276"><rect width="240" height="276" fill="#D9C7B4"/><rect x="60" y="70" width="120" height="150" rx="12" fill="#A06235" opacity=".55"/></svg>'
const photo = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`

const meta: Meta<typeof ListingCard> = {
  title: 'Listing/ListingCard/Preview',
  component: ListingCard,
  parameters: { layout: 'centered' },
  args: { id: 'p1', title: 'Linen wrap blouse with tie waist', price: 1800, media: [photo], preview: true, meta: 'S · Like new' },
}
export default meta
type Story = StoryObj<typeof ListingCard>

export const WithPrice: Story = {}

export const MissingPrice: Story = { args: { price: 0, missingPriceLabel: 'Add a price' } }

export const NoPhoto: Story = { args: { media: [] } }

export const WithShop: Story = { args: { shop: { name: 'Mama Thrift', initials: 'MT', verified: true } } }

export const Width220: Story = { args: { width: 220 } }

export const Width240: Story = { args: { width: 240 } }

export const Width260: Story = { args: { width: 260 } }

/** The card beside the checklist on the publish step, with the price still missing. */
export const ReviewStep: Story = {
  args: { price: 0, missingPriceLabel: 'Add a price', shop: { name: 'Mama Thrift', initials: 'MT', verified: true } },
  render: (args) => (
    <Box sx={{ p: 3, bgcolor: tokens.colors.background }}>
      <ListingCard
        id={args.id}
        title={args.title}
        price={args.price}
        media={args.media}
        preview
        meta={args.meta}
        missingPriceLabel={args.missingPriceLabel}
        shop={args.shop}
      />
    </Box>
  ),
}

/** The card beside the form on the edit page. */
export const EditPage: Story = {
  args: { shop: { name: 'Mama Thrift', initials: 'MT', verified: true } },
  render: (args) => (
    <Box sx={{ p: 3, bgcolor: tokens.colors.background }}>
      <ListingCard id={args.id} title={args.title} price={args.price} media={args.media} preview meta={args.meta} shop={args.shop} />
    </Box>
  ),
}