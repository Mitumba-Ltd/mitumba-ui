import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { MitumbaStepper } from './MitumbaStepper'

const meta: Meta<typeof MitumbaStepper> = {
  title: 'Navigation/MitumbaStepper/Compact and mini',
  component: MitumbaStepper,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ p: 2 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof MitumbaStepper>

const listing = [{ label: 'Photos' }, { label: 'Details' }, { label: 'Price and options' }, { label: 'Delivery' }, { label: 'Review' }]

export const CompactFirst: Story = { args: { look: 'compact', activeStep: 0, steps: listing } }
export const CompactMiddle: Story = { args: { look: 'compact', activeStep: 2, steps: listing } }
export const CompactLast: Story = { args: { look: 'compact', activeStep: 4, steps: listing } }

function Clickable() {
  const [at, setAt] = useState(3)
  return (
    <Box sx={{ display: 'grid', gap: 2 }}>
      <MitumbaStepper look="compact" activeStep={at} steps={listing} onStepClick={setAt} />
      <button type="button" onClick={() => setAt((n) => Math.min(n + 1, 4))}>Continue</button>
    </Box>
  )
}

/** Done steps go back when pressed. */
export const CompactClickable: Story = { render: () => <Clickable /> }

/** The listing wizard's head. */
export const ListingWizardHead: Story = {
  render: () => (
    <Box sx={{ p: '18px 32px', bgcolor: '#fff', borderBottom: '1px solid #EAEAE7' }}>
      <MitumbaStepper look="compact" activeStep={1} steps={listing} />
    </Box>
  ),
}

export const CompactBale: Story = {
  args: { look: 'compact', activeStep: 1, steps: [{ label: 'The bale' }, { label: 'Pieces and sizes' }, { label: 'Price and shares' }, { label: 'Review' }] },
}

const request = (answered: string, choose: string) => [{ label: 'Sent' }, { label: answered }, { label: choose }]

/** A request's progress with live labels. */
export const MiniWaiting: Story = { args: { look: 'mini', activeStep: 1, steps: request('0 of 3 answered', 'Choose one') } }
export const MiniAnswered: Story = { args: { look: 'mini', activeStep: 2, steps: request('2 of 3 answered', 'Choose one') } }
export const MiniAccepted: Story = { args: { look: 'mini', activeStep: 3, steps: request('3 of 3 answered', 'Accepted') } }
