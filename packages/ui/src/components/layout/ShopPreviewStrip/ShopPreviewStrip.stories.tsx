import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { ShopPreviewStrip } from './ShopPreviewStrip'

const meta: Meta<typeof ShopPreviewStrip> = {
  title: 'Layout/ShopPreviewStrip',
  component: ShopPreviewStrip,
  tags: ['autodocs'],
  args: {
    mark: 'KT',
    name: 'Kamau Threads',
    placeholderName: 'Your shop',
    line: '/s/kamau-threads · Menswear',
    placeholderLine: 'Your name stays private',
    label: 'Preview',
  },
  parameters: { viewport: { defaultViewport: 'mobile' } },
  decorators: [(Story) => <Box sx={{ width: 343 }}><Story /></Box>],
}
export default meta
type Story = StoryObj<typeof ShopPreviewStrip>

export const Filled: Story = {}
/** No name yet: the placeholders show. */
export const EmptyName: Story = { args: { name: '', line: '' } }
export const LongLine: Story = { args: { line: '/s/a-very-long-shop-name-with-many-words · Menswear and accessories' } }
export const WithLogo: Story = { args: { mark: <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="" width={44} height={44} /> } }

/** "Open your shop" on a phone (375 px): the strip above the form. */
export const ChosenOpenPhone: Story = {}