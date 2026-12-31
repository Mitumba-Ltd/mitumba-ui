import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import HomeIcon from '@mui/icons-material/Home'
import SearchIcon from '@mui/icons-material/Search'
import FavoriteIcon from '@mui/icons-material/Favorite'
import PersonIcon from '@mui/icons-material/Person'
import { MitumbaTabs } from './MitumbaTabs'
import type { MitumbaTabsProps } from './MitumbaTabs.types'

const meta: Meta<typeof MitumbaTabs> = {
  title: 'Navigation/MitumbaTabs',
  component: MitumbaTabs,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof MitumbaTabs>

const tabOptions = [
  { label: 'Overview', value: 'home', icon: <HomeIcon /> },
  { label: 'Marketplace', value: 'search', icon: <SearchIcon /> },
  { label: 'Favorites', value: 'wishlist', icon: <FavoriteIcon /> },
  { label: 'Profile', value: 'account', icon: <PersonIcon /> },
  { label: 'Disabled', value: 'off', disabled: true },
]

function InteractiveTabs({ tabs = tabOptions, variant }: Partial<MitumbaTabsProps>) {
  const [value, setValue] = useState<string | number>(tabs[0].value)
  return (
    <Box sx={{ width: 600 }}>
      <MitumbaTabs 
        tabs={tabs} 
        variant={variant}
        value={value} 
        onChange={setValue} 
      />
      <Box sx={{ p: 4, bgcolor: '#f9f9f9', mt: 2, borderRadius: 2 }}>
        <Typography variant="body2">Current Section: <strong>{value}</strong></Typography>
      </Box>
    </Box>
  )
}

export const Primary: Story = {
  render: () => <InteractiveTabs tabs={tabOptions} variant="primary" />,
}

export const SecondaryIcon: Story = {
  render: () => <InteractiveTabs tabs={tabOptions} variant="secondary" />,
}

export const TextOnly: Story = {
  render: () => {
    const textTabs = tabOptions.map(({ icon: _icon, ...rest }) => rest)
    return (
      <Stack spacing={6}>
        <Box>
          <Typography variant="caption" gutterBottom sx={{ display: 'block', mb: 2, fontWeight: 800 }}>PRIMARY TEXT ONLY</Typography>
          <InteractiveTabs tabs={textTabs} variant="primary" />
        </Box>
        <Box>
          <Typography variant="caption" gutterBottom sx={{ display: 'block', mb: 2, fontWeight: 800 }}>SECONDARY TEXT ONLY</Typography>
          <InteractiveTabs tabs={textTabs} variant="secondary" />
        </Box>
      </Stack>
    )
  }
}

function ConsoleLive({ tabs, width = 760, initial }: { tabs: MitumbaTabsProps['tabs']; width?: number; initial?: string }) {
  const [value, setValue] = useState<string | number>(initial ?? tabs[0].value)
  return (
    <Box sx={{ width, bgcolor: 'common.white', p: 2 }}>
      <MitumbaTabs variant="console" tabs={tabs} value={value} onChange={setValue} />
    </Box>
  )
}

const listingTabs = [
  { label: 'All', value: 'all', count: 51 },
  { label: 'Live', value: 'live', count: 42 },
  { label: 'Drafts', value: 'drafts', count: 3 },
  { label: 'Sold', value: 'sold', count: 6 },
  { label: 'Removed', value: 'removed', count: 0 },
]

/** The console look with counts: the Listings tab row. */
export const ConsoleWithCounts: Story = { render: () => <ConsoleLive tabs={listingTabs} /> }

/** The console look without counts: the listing edit tabs. */
export const ConsoleWithoutCounts: Story = {
  render: () => (
    <ConsoleLive
      tabs={[
        { label: 'Photos', value: 'photos' },
        { label: 'Details', value: 'details' },
        { label: 'Price and options', value: 'price' },
        { label: 'Delivery', value: 'delivery' },
      ]}
    />
  ),
}

/** The Bales tab row. */
export const ConsoleBales: Story = {
  render: () => (
    <ConsoleLive
      tabs={[
        { label: 'All', value: 'all', count: 8 },
        { label: 'On sale', value: 'sale', count: 5 },
        { label: 'Running low', value: 'low', count: 2 },
        { label: 'Drafts', value: 'drafts', count: 1 },
        { label: 'Sold out', value: 'out', count: 0 },
      ]}
    />
  ),
}

/** Hover a tab to see the primary text colour; tab in to see the focus ring. */
export const ConsoleHoverAndFocus: Story = {
  parameters: { pseudo: { hover: true, focusVisible: true } },
  render: () => <ConsoleLive tabs={listingTabs} initial="live" />,
}

/** On a narrow width the row scrolls. */
export const ConsoleScrolling: Story = { render: () => <ConsoleLive tabs={listingTabs} width={300} /> }

/** Chosen shop page tabs: the console underline in the heading font at 15 px. */
export const ShopTabs: Story = {
  render: () => (
    <MitumbaTabs variant="console" font="heading" value="items" onChange={() => undefined} tabs={[{ label: 'Items', value: 'items' }, { label: 'About', value: 'about' }, { label: 'Reviews', value: 'reviews' }]} />
  ),
}
