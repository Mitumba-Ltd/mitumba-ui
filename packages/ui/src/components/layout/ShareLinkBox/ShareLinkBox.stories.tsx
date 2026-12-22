import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { ShareLinkBox } from './ShareLinkBox'

const meta: Meta<typeof ShareLinkBox> = {
  title: 'Layout/ShareLinkBox',
  component: ShareLinkBox,
  tags: ['autodocs'],
  args: {
    label: "Your shop's link",
    url: 'mitumba.example/s/kamau-threads',
    copyLabel: 'Copy',
    shareLabel: 'Share',
    copiedAnnouncement: 'Link copied',
    onShare: () => {},
  },
}
export default meta
type Story = StoryObj<typeof ShareLinkBox>

/** Laptop width: the link is 16 px. */
export const Default: Story = { decorators: [(Story) => <Box sx={{ width: 440 }}><Story /></Box>] }

/** Phone width (343 px): the link is 15 px and breaks anywhere. */
export const Phone: Story = {
  decorators: [(Story) => <Box sx={{ width: 343 }}><Story /></Box>],
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

export const LongAddress: Story = {
  args: { url: 'mitumba.example/s/a-very-long-shop-name-with-many-words-in-it-kamau-and-sons-threads' },
  decorators: [(Story) => <Box sx={{ width: 343 }}><Story /></Box>],
}

/** Without a share handler and without system share, only Copy is drawn. */
export const CopyOnly: Story = {
  args: { onShare: undefined },
  decorators: [(Story) => <Box sx={{ width: 440 }}><Story /></Box>],
}

/** "Your shop is open" on a laptop (440 px column): copying announces "Link copied" without a visual change. */
export const ChosenShopOpenLaptop: Story = { decorators: [(Story) => <Box sx={{ width: 440 }}><Story /></Box>] }