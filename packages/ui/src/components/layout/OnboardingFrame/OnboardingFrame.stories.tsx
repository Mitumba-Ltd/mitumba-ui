import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { LegalLinks } from '../../navigation/LegalLinks'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { OnboardingFrame } from './OnboardingFrame'
import type { OnboardingFrameProps } from './OnboardingFrame.types'

const meta: Meta<typeof OnboardingFrame> = {
  title: 'Layout/OnboardingFrame',
  component: OnboardingFrame,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj<typeof OnboardingFrame>

/** A stand-in for the app's logo: the frame never imports a brand asset. */
const logo = (
  <svg viewBox="0 0 120 30" role="img" aria-label="Brand" height="100%">
    <rect width="120" height="30" rx="8" fill={tokens.colors.greenDark} />
    <text x="60" y="21" textAnchor="middle" fontFamily={tokens.typography.fontFamilies.heading} fontWeight="800" fontSize="16" fill="#fff">Brand</text>
  </svg>
)
const photo = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="560" height="800"><rect width="560" height="800" fill="#7D4A24"/></svg>')}`

const legal = (
  <LegalLinks
    aria-label="Legal"
    links={[
      { label: 'Terms', href: '#terms' },
      { label: 'Privacy', href: '#privacy' },
      { label: 'Seller agreement', href: '#seller' },
      { label: 'Help', href: '#help' },
    ]}
  />
)
const chip = (
  <Box component="button" type="button" aria-haspopup="menu" sx={{ display: 'inline-flex', alignItems: 'center', gap: '9px', height: 40, pl: '4px', pr: '12px', borderRadius: '20px', bgcolor: '#fff', border: `1px solid ${tokens.colors.divider}`, font: 'inherit', cursor: 'pointer' }}>
    <Box component="span" sx={{ width: 32, height: 32, borderRadius: '50%', bgcolor: tokens.colors.greenDark, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>A</Box>
    Achieng Otieno
  </Box>
)
const body = (
  <Box sx={{ display: 'grid', gap: 2 }}>
    <Box sx={{ height: 120, bgcolor: tokens.colors.backgroundSunken, borderRadius: `${tokens.radius.control}px` }} />
    <MitumbaPrimaryButton variant="greenDark" label="Continue" fullWidth />
  </Box>
)

const base: OnboardingFrameProps = { logo, title: 'How will you sell?', legal, children: body }

export const CardLaptop: Story = { args: { ...base, size: 'laptop', account: chip } }
export const CardLaptopWide: Story = { args: { ...base, size: 'laptop', wide: true, account: chip } }
export const CardPhone: Story = { args: { ...base, size: 'phone' }, parameters: { viewport: { defaultViewport: 'mobile' } } }
export const BandLaptop: Story = { args: { ...base, variant: 'band', size: 'laptop', title: 'Create your account', subtitle: 'to continue to Seller' } }
export const BandLaptopWide: Story = { args: { ...base, variant: 'band', size: 'laptop', wide: true, account: chip } }
export const BandWithExtra: Story = {
  args: { ...base, variant: 'band', size: 'laptop', title: 'Where should we deliver?', subtitle: 'So a rider can find you.', bandExtra: <Box sx={{ p: 1.5, borderRadius: '14px', bgcolor: 'rgba(255,255,255,.14)', color: '#fff' }}>You were adding a jacket to your cart</Box> },
}
export const BandPhone: Story = { args: { ...base, variant: 'band', size: 'phone', title: 'Create your account', subtitle: 'to continue to Seller' }, parameters: { viewport: { defaultViewport: 'mobile' } } }
export const BandPhonePlain: Story = { args: { ...base, variant: 'band', size: 'phone', plain: true }, parameters: { viewport: { defaultViewport: 'mobile' } } }
export const CardPhonePlain: Story = { args: { ...base, size: 'phone', plain: true }, parameters: { viewport: { defaultViewport: 'mobile' } } }
export const SplitLaptop: Story = {
  args: { ...base, variant: 'split', size: 'laptop', title: 'Where should we deliver?', account: chip, split: { image: photo, headline: 'Delivered to your door, or to a pickup point near you.', supporting: 'A marketplace for second-hand clothes.' } },
}
export const SplitPhone: Story = {
  args: { ...base, variant: 'split', size: 'phone', title: 'Where should we deliver?', split: { image: photo, headline: 'Delivered to your door, or to a pickup point near you.' } },
  parameters: { viewport: { defaultViewport: 'mobile' } },
}
export const NoBackdrop: Story = { args: { ...base, size: 'laptop', backdrop: null } }

/** How will you sell? on a laptop: the wide card with the account chip and four legal links. */
export const ChosenStartLaptop: Story = { args: { ...base, size: 'laptop', wide: true, account: chip } }

/** Create your account: the band with the title and subtitle on a laptop. */
export const ChosenSignupBand: Story = { args: { ...base, variant: 'band', size: 'laptop', title: 'Create your account', subtitle: 'to continue to Seller' } }

/** Where should we deliver?: the photo beside the form on a laptop. */
export const ChosenDeliverySplit: Story = { args: SplitLaptop.args }

const resumeBody = (
  <Box sx={{ display: 'grid', gap: '20px' }}>
    <Box sx={{ height: 190, borderRadius: '20px', bgcolor: '#fff', border: `1px solid ${tokens.colors.divider}` }} />
    <MitumbaPrimaryButton variant="greenDark" label="Continue" fullWidth />
  </Box>
)
const resume: OnboardingFrameProps = { ...base, title: 'Continue opening your shop', subtitle: 'Pick up where you stopped. Everything you entered is saved.', children: resumeBody }

/** Continue opening your shop on a laptop (1280 px): the card title is 30 px and wraps onto two lines, as in the chosen design. */
export const ChosenResumeLaptop: Story = { args: { ...resume, size: 'laptop', account: chip } }

/** Continue opening your shop on a phone (375 px): the card title is 26 px. */
export const ChosenResumePhone: Story = { args: { ...resume, size: 'phone' }, parameters: { viewport: { defaultViewport: 'mobile' } } }
