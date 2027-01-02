/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import Box from '@mui/material/Box'
import type { Meta, StoryObj } from '@storybook/react'
import { SearchDiscover } from './SearchDiscover'
import { ListingCard } from '../../listing/ListingCard'

const meta: Meta<typeof SearchDiscover> = { title: 'Browse/SearchDiscover', component: SearchDiscover, tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj<typeof SearchDiscover>

const img = (name: string) => `https://placehold.co/400x400?text=${name}`
const pieces = [['Linen overshirt', 950, 'top', 'Wanjiru Vintage · Size M · Good'], ['Kids dungarees set', 700, 'kids', 'Kilimani Closet · Age 2 · Like new'], ['Kitenge fabric, 6 yards', 1500, 'fabric', 'Achieng Thrift House · Unused'], ['Silk scarf and belt set', 600, 'accessory', 'Wanjiru Vintage · One size · Very good'], ['School shoes', 900, 'shoes', 'Kilimani Closet · Size 38 · Good']] as const
const audiences = ['Women', 'Men', 'Kids', 'Home', 'Bales'].map((label) => ({ id: label.toLowerCase(), label }))

function Live({ noRecent }: { noRecent?: boolean }) {
  const [audience, setAudience] = useState('women')
  const [recent, setRecent] = useState(['denim jacket', 'kitenge fabric'])
  return (
    <SearchDiscover
      title="Find your next piece"
      audiences={audiences}
      audience={audience}
      onAudienceChange={setAudience}
      audienceLabel="Who it is for"
      shelfTitle="Popular right now"
      recent={noRecent ? undefined : { title: 'Recent searches', clearLabel: 'Clear', onClear: () => setRecent([]), items: recent.map((label) => ({ id: label, label, href: '#' })) }}
    >
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(5, 1fr)' }, gap: { xs: '16px 12px', md: '16px' } }}>
        {pieces.map(([title, price, photo, line]) => <ListingCard key={title} id={title} title={title} price={price} media={[img(photo)]} href="#" look="plain" metaLine={line} saveState="unsaved" onSaveToggle={() => {}} />)}
      </Box>
    </SearchDiscover>
  )
}

/** The chosen search page with no query (`search-discover` V1): who-for tabs, popular pieces, recent searches with Clear. */
export const ChosenDiscover: Story = { render: () => <Live /> }
export const NoRecentSearches: Story = { render: () => <Live noRecent /> }
