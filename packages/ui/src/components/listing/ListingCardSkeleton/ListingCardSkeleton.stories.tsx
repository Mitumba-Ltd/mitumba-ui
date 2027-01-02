import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { ListingCardSkeleton } from './ListingCardSkeleton'

const meta: Meta<typeof ListingCardSkeleton> = {
  title: 'Listing/ListingCardSkeleton',
  component: ListingCardSkeleton,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ListingCardSkeleton>

export const Default: Story = {}

/** The chosen Home loading look (`home-loading`): the photo's square stays empty and only the text lines shimmer. */
export const TextOnly: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 16, maxWidth: 1180 }}>
      {Array.from({ length: 4 }, (_, i) => <ListingCardSkeleton key={i} variant="text" />)}
    </div>
  ),
}
