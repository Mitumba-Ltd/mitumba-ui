import React from 'react'
import Box from '@mui/material/Box'
import type { Meta, StoryObj } from '@storybook/react'
import { SavedOnDevice } from './SavedOnDevice'
import { ListingCard } from '../../listing/ListingCard'

const meta: Meta<typeof SavedOnDevice> = { title: 'Browse/SavedOnDevice', component: SavedOnDevice, tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj<typeof SavedOnDevice>

const img = (name: string) => `https://placehold.co/400x400?text=${name}`
const saved = [['Straight-leg jeans', 1100, 'jeans', 'Kilimani Closet · Size 32 · Good'], ['Green wool jacket', 2200, 'jacket', 'Wanjiru Vintage · Size S · Like new'], ['Rust wrap dress', 1400, 'dress', 'Wanjiru Vintage · Size M · Good']] as const

/** The chosen signed-out Saved page (`saved-signedout` V1): the pieces saved on this device, a note, and Sign in to keep them. */
export const ChosenSavedOnDevice: Story = {
  render: () => (
    <SavedOnDevice title="Saved on this device" note="These 3 pieces are saved on this device only. Sign in to keep them and get price drop alerts." action={{ label: 'Sign in to keep them', onClick: () => {} }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: '16px' }}>
        {saved.map(([title, price, photo, line]) => <ListingCard key={title} id={title} title={title} price={price} media={[img(photo)]} href="#" look="plain" metaLine={line} saveState="saved" onSaveToggle={() => {}} />)}
      </Box>
    </SavedOnDevice>
  ),
}
