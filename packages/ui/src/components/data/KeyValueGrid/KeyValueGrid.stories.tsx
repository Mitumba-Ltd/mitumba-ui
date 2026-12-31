import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import ScaleOutlinedIcon from '@mui/icons-material/ScaleOutlined'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import StraightenIcon from '@mui/icons-material/Straighten'
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined'
import Box from '@mui/material/Box'
import { KeyValueGrid } from './KeyValueGrid'

const meta: Meta<typeof KeyValueGrid> = {
  title: 'Data/KeyValueGrid',
  component: KeyValueGrid,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 520 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof KeyValueGrid>

export const ThreeFacts: Story = {
  args: {
    items: [
      { label: 'Quantity', value: '40 pieces' },
      { label: 'Needed by', value: 'Fri 18 Dec' },
      { label: 'Deliver to', value: 'Nairobi' },
    ],
  },
}

export const FourFacts: Story = {
  args: {
    items: [
      { label: 'Quantity', value: '40 pieces' },
      { label: 'Needed by', value: 'Fri 18 Dec' },
      { label: 'Deliver to', value: 'Nairobi' },
      { label: 'Grade', value: 'A' },
    ],
  },
}

/** A long value is cut with an ellipsis in columns. */
export const LongValue: Story = {
  decorators: [(S) => <Box sx={{ width: 300 }}><S /></Box>],
  args: { items: [...ThreeFacts.args!.items!.slice(0, 2), { label: 'Deliver to', value: 'Gikomba depot, stall 112, Nairobi' }], stackOnPhone: false },
}

/** The packed step: a collection code and a depot. */
export const Tiles: Story = {
  args: {
    look: 'tiles',
    items: [
      { label: 'Collection code', value: 'K7Q-482', emphasis: 'code' },
      { label: 'Depot', value: 'Gikomba depot, stall 112', detail: 'Mon\u2013Sat, 7 am to 6 pm' },
    ],
  },
}

/** The request card: facts in two columns on a phone. */
export const RequestCard: Story = {
  decorators: [(S) => <Box sx={{ width: 358 }}><S /></Box>],
  args: { items: ThreeFacts.args!.items!.slice(0, 2), stackOnPhone: false },
}

/** Below 600 px the tiles share one column. */
export const PhoneStacking: Story = {
  decorators: [(S) => <Box sx={{ width: 358 }}><S /></Box>],
  args: Tiles.args,
  parameters: { viewport: { defaultViewport: 'mobile1' } },
}

/** The bale page facts (wb-detail, choice C): four tiles with an icon, a small label and a bold value. */
export const BaleFacts: Story = {
  decorators: [(S) => <Box sx={{ width: 388 }}><S /></Box>],
  args: {
    look: 'icon-tiles',
    stackOnPhone: false,
    items: [
      { label: 'Weight', value: '50 kg', icon: <ScaleOutlinedIcon /> },
      { label: 'Pieces', value: '180 to 220', icon: <Inventory2OutlinedIcon /> },
      { label: 'Left', value: '14 bales', icon: <StraightenIcon /> },
      { label: 'Lot', value: 'GB-2201', icon: <ShieldOutlinedIcon /> },
    ],
  },
}
