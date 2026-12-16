import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { LegalLinks, AgreeLine } from './LegalLinks'

const SELLER_LINKS = [
  { label: 'Terms', href: '#terms' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'Seller agreement', href: '#seller-agreement' },
  { label: 'Help', href: '#help' },
]
const BUYER_LINKS = [
  { label: 'Terms', href: '#terms' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'Help', href: '#help' },
]

const meta: Meta<typeof LegalLinks> = {
  title: 'Navigation/LegalLinks',
  component: LegalLinks,
  tags: ['autodocs'],
  args: { links: SELLER_LINKS, 'aria-label': 'Legal' },
}
export default meta
type Story = StoryObj<typeof LegalLinks>

/** Four links, centred. */
export const Default: Story = {}

/** Three links. */
export const ThreeLinks: Story = { args: { links: BUYER_LINKS } }

/** Not centred. */
export const Start: Story = { args: { center: false } }

/** On a green band. */
export const OnGreen: Story = {
  args: { tone: 'onGreen' },
  decorators: [(S) => <Box sx={{ bgcolor: tokens.colors.greenDark, p: `${tokens.spacing.xxl}px` }}><S /></Box>],
}

/** Keyboard focus on the first link. */
export const LinkFocus: Story = {
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('a')?.focus()
  },
}

/** The sentence under "Create account". */
export const Agree: StoryObj<typeof AgreeLine> = {
  render: () => (
    <Box sx={{ width: 420, bgcolor: tokens.colors.surface, p: `${tokens.spacing.lg}px` }}>
      <AgreeLine
        segments={[
          'By creating an account you agree to the ',
          { label: 'Terms', href: '#terms' },
          ' and the ',
          { label: 'Privacy Policy', href: '#privacy' },
          '.',
        ]}
      />
    </Box>
  ),
}

/** How will you sell? on a laptop: the links `xl` under the card, on the page background. */
export const ChosenUnderCard: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Box sx={{ bgcolor: tokens.colors.background, p: `${tokens.spacing.huge}px`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: `${tokens.spacing.xl}px` }}>
      <Box sx={{ width: 780, height: 120, bgcolor: tokens.colors.surface, borderRadius: `${tokens.radius.frame}px`, boxShadow: tokens.shadows.frame }} />
      <LegalLinks links={SELLER_LINKS} aria-label="Legal" />
    </Box>
  ),
}
