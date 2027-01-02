import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { SocialLink, InstagramLink, FacebookLink, XLink, WhatsAppLink, TikTokLink } from './SocialLink'

const meta: Meta<typeof SocialLink> = {
  title: 'Social/SocialLink',
  component: SocialLink,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof SocialLink>

export const Default: Story = { args: { network: 'instagram', href: 'https://instagram.com/', label: 'Mitumba on Instagram' } }

/** The five networks, each from its own export. */
export const AllNetworks: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <InstagramLink href="https://instagram.com/" label="Mitumba on Instagram" />
      <FacebookLink href="https://facebook.com/" label="Mitumba on Facebook" />
      <XLink href="https://x.com/" label="Mitumba on X" />
      <WhatsAppLink href="https://wa.me/" label="Mitumba on WhatsApp" />
      <TikTokLink href="https://tiktok.com/" label="Mitumba on TikTok" />
    </Box>
  ),
}

export const Compact: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <InstagramLink size="compact" href="https://instagram.com/" label="Mitumba on Instagram" />
      <TikTokLink size="compact" href="https://tiktok.com/" label="Mitumba on TikTok" />
    </Box>
  ),
}

export const Brand: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <InstagramLink tone="brand" href="https://instagram.com/" label="Mitumba on Instagram" />
      <XLink tone="brand" href="https://x.com/" label="Mitumba on X" />
    </Box>
  ),
}
