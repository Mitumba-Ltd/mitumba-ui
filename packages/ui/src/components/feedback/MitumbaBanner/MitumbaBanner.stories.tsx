import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { tokens } from '@mitumba/tokens'
import { MitumbaBanner } from './MitumbaBanner'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'

const meta: Meta<typeof MitumbaBanner> = {
  title: 'Feedback/MitumbaBanner',
  component: MitumbaBanner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof MitumbaBanner>

export const PassiveAlerts: Story = {
  render: () => (
    <Stack spacing={4} sx={{ width: 600, py: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Benchmark Showcase</Typography>
      
      <MitumbaBanner severity="success" title="Congratulations" onClose={() => {}}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.
      </MitumbaBanner>

      <MitumbaBanner severity="error" title="Error" onClose={() => {}}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.
      </MitumbaBanner>

      <MitumbaBanner severity="warning" title="Warning" onClose={() => {}}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.
      </MitumbaBanner>

      <MitumbaBanner severity="info" title="Information" onClose={() => {}}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.
      </MitumbaBanner>

      <MitumbaBanner severity="neutral" title="Neutral" onClose={() => {}}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.
      </MitumbaBanner>
    </Stack>
  )
}

export const WithAction: Story = {
  args: {
    severity: 'info',
    title: 'Update Available',
    children: 'A new version of the Mitumba UI library is available. Update now to get the latest features.',
    action: (
      <MitumbaPrimaryButton 
        label="Update" 
        size="small" 
        variant="primary" 
        sx={{ height: 28, borderRadius: tokens.radius.full }} 
      />
    ),
  },
}

export const MobileWithHeading: Story = {
  args: {
    severity: 'info',
    title: 'Update Available',
    children: 'A new version is available. Update now to get the latest features.',
    titleLevel: 2,
    onClose: () => {},
  },
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

export const DesktopWithHeading: Story = {
  args: {
    severity: 'error',
    title: 'Payment failed',
    children: 'We could not process your payment. Please try again.',
    titleLevel: 2,
    onClose: () => {},
  },
  parameters: { viewport: { defaultViewport: 'desktop' } },
}


// ---------------------------------------------------------------- appearance="strip"

const strip = (story: React.ReactNode) => <div style={{ width: 420 }}>{story}</div>

export const StripError: Story = {
  render: () => strip(<MitumbaBanner appearance="strip" severity="error">That code didn’t work. You have 2 tries left.</MitumbaBanner>),
}

export const StripInfo: Story = {
  render: () => strip(<MitumbaBanner appearance="strip" severity="info" icon="badge">Payouts only go to a number registered in your name.</MitumbaBanner>),
}

export const StripDone: Story = {
  render: () => strip(<MitumbaBanner appearance="strip" severity="success">Your number is verified.</MitumbaBanner>),
}

export const StripWarn: Story = {
  render: () => strip(<MitumbaBanner appearance="strip" severity="warning" icon="link_off">That link was taken while you were filling this in. Nothing was created.</MitumbaBanner>),
}

export const StripWithAction: Story = {
  render: () =>
    strip(
      <MitumbaBanner appearance="strip" severity="error" actionLabel="Try again" onAction={() => {}}>
        We couldn’t save your details. Nothing you typed is lost.
      </MitumbaBanner>,
    ),
}

/** The chosen code screen: a wrong code, under the code boxes. */
export const StripChosenWrongCode: Story = {
  render: () =>
    strip(
      <Stack spacing={2}>
        <MitumbaBanner appearance="strip" severity="error">That code didn’t work. You have 2 tries left.</MitumbaBanner>
        <MitumbaBanner appearance="strip" severity="info" icon="badge">Payouts only go to a number registered in your name.</MitumbaBanner>
      </Stack>,
    ),
}
