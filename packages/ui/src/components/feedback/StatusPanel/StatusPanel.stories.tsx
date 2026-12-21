import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { StatusPanel } from './StatusPanel'

const meta: Meta<typeof StatusPanel> = {
  title: 'Feedback/StatusPanel',
  component: StatusPanel,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 400 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof StatusPanel>

const back = <MitumbaPrimaryButton variant="outline" height={52} label="Back to Home" fullWidth />

export const Done: Story = {
  args: {
    icon: 'verified',
    tone: 'done',
    title: 'Your payouts are ready',
    description: 'The number ending 678 is registered in your name, so payouts can go out.',
    actions: <MitumbaPrimaryButton variant="greenDark" label="See where you’re paid" fullWidth />,
  },
}

export const Info: Story = {
  args: { icon: 'schedule', tone: 'info', title: 'We’ll check the name with your first payout', description: 'The provider only tells us the name on a number when money arrives.' },
}

export const Warn: Story = {
  args: {
    icon: 'person_off',
    tone: 'warn',
    title: 'This number isn’t in your name',
    description: 'It is registered to someone else, so payouts can’t go to it.',
    actions: (
      <>
        <MitumbaPrimaryButton variant="greenDark" label="Use a number in my name" fullWidth />
        {back}
      </>
    ),
  },
}

export const ErrorResult: Story = {
  args: { icon: 'badge', tone: 'error', role: 'alert', title: 'This ID is on another account', description: 'Tell us and a person will look into it.', actions: back },
}

export const Earth: Story = {
  args: { icon: 'inventory_2', tone: 'earth', title: 'This account sells pieces', description: 'Bales need a separate account.' },
}

export const Spinner: Story = {
  parameters: { chromatic: { pauseAnimationAtEnd: true } },
  args: { icon: 'spinner', tone: 'done', title: 'Checking the name', description: 'This takes a few seconds.' },
}

export const BareSpinner: Story = {
  parameters: { chromatic: { pauseAnimationAtEnd: true } },
  args: { icon: 'spinner', shape: 'none', tone: 'done', title: 'You already sell here', description: 'Taking you to your shop.' },
}

export const BareSpinnerOpeningShop: Story = {
  parameters: { chromatic: { pauseAnimationAtEnd: true } },
  args: { icon: 'spinner', shape: 'none', iconSize: 48, tone: 'done', title: 'Opening your shop…', description: 'This takes a few seconds.' },
}

export const RoundedSquare: Story = {
  args: { icon: 'wifi_off', tone: 'error', shape: 'rounded', role: 'alert', title: 'We couldn’t load this', description: 'Check your connection and try again.', actions: <MitumbaPrimaryButton variant="greenDark" label="Try again" fullWidth /> },
}

export const WithContent: Story = {
  args: {
    icon: 'hourglass_top',
    tone: 'info',
    title: 'A person is checking your ID',
    description: 'This usually takes 1 business day.',
    children: <Box sx={{ p: 2, border: '1px solid #EAEAE7', borderRadius: '18px' }}>Extra content between the description and the actions.</Box>,
    actions: back,
  },
}

/** "Verification is down for a moment" on a laptop. */
export const ChosenIdentityUnavailable: Story = {
  args: { icon: 'cloud_off', tone: 'info', title: 'Verification is down for a moment', description: 'Try again in a few minutes. Nothing you entered is lost.', actions: back },
}

/** "We couldn't load this" on a phone, in a 307 px card body. */
export const ChosenStartCouldntLoad: Story = {
  parameters: { viewport: { defaultViewport: 'mobile' } },
  decorators: [(S) => <Box sx={{ width: 307 }}><S /></Box>],
  args: { icon: 'wifi_off', tone: 'error', shape: 'rounded', role: 'alert', title: 'We couldn’t load this', description: 'Check your connection and try again.', actions: <MitumbaPrimaryButton variant="greenDark" label="Try again" icon={<span aria-hidden>→</span>} iconPosition="right" fullWidth /> },
}

const quietLink = (label: string) => (
  <Box component="a" href="#bales" sx={{ font: '700 15px/1.2 "Open Sans", sans-serif', color: '#2C7A3E', textDecoration: 'underline', textUnderlineOffset: '3px', textDecorationThickness: '1px' }}>
    {label}
  </Box>
)

const shopCard = (
  <Box sx={{ display: 'flex', gap: '14px', alignItems: 'center', p: '16px 18px', borderRadius: '18px', bgcolor: '#fff', border: '1px solid #EAEAE7', textAlign: 'left' }}>
    <Box component="span" aria-hidden sx={{ flex: 'none', display: 'inline-flex', width: 48, height: 48, borderRadius: '14px', bgcolor: '#F5EDE5', color: '#7D4A24', alignItems: 'center', justifyContent: 'center', font: '800 17px/1 Manrope, sans-serif' }}>AC</Box>
    <Box component="span" sx={{ display: 'grid', gap: '4px' }}>
      <Box component="span" sx={{ font: '800 16px/1.2 Manrope, sans-serif' }}>Achieng’s Closet</Box>
      <Box component="span" sx={{ font: '500 13.5px/1.3 "Open Sans", sans-serif', color: '#5F5F59' }}>Pieces in a shop · 18 pieces listed</Box>
    </Box>
  </Box>
)

const otherArgs = {
  icon: 'inventory_2',
  tone: 'earth',
  shape: 'rounded',
  title: 'This account sells pieces',
  description: 'Bales need a separate account with its own phone number.',
  children: shopCard,
  actionsLayout: 'inline',
} as const

/** Inline actions with the other-kind screen's content (laptop, 400 px body). */
export const InlineActions: Story = {
  parameters: { chromatic: { viewports: [1280] } },
  args: { ...otherArgs, actions: (<><MitumbaPrimaryButton variant="greenDark" label="Go to your shop" height={52} />{quietLink('How to sell bales too')}</>) },
}

/** The chosen "This account sells pieces" screen on a laptop (round1 `other`, option A Card). */
export const ChosenOtherKindLaptop: Story = {
  parameters: { chromatic: { viewports: [1280] } },
  decorators: [(S) => <Box sx={{ width: 400 }}><S /></Box>],
  args: { ...otherArgs, actions: (<><MitumbaPrimaryButton variant="greenDark" label="Go to your shop" height={52} />{quietLink('How to sell bales too')}</>) },
}

/** The same screen on a phone: the button full width, the link centred under it (307 px body). */
export const ChosenOtherKindPhone: Story = {
  parameters: { viewport: { defaultViewport: 'mobile' }, chromatic: { viewports: [375] } },
  decorators: [(S) => <Box sx={{ width: 307 }}><S /></Box>],
  args: { ...otherArgs, actions: (<><MitumbaPrimaryButton variant="greenDark" label="Go to your shop" height={52} fullWidth />{quietLink('How to sell bales too')}</>) },
}