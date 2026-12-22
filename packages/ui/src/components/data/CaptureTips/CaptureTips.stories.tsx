import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { CaptureTips } from './CaptureTips'

const meta: Meta<typeof CaptureTips> = {
  title: 'Data/CaptureTips',
  component: CaptureTips,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 460 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof CaptureTips>

const tips = ['Good light, no hat or glasses', 'Look straight at the camera', 'It takes about 10 seconds']

/** The default: the oval and three tips. */
export const Default: Story = { args: { tips, 'aria-label': 'Before your selfie' } }

/** A tip that is long wraps beside its tick, the oval keeps its size. */
export const LongTips: Story = {
  args: {
    'aria-label': 'Before your selfie',
    tips: ['Stand where the light is on your face, not behind you', 'Take off a hat, a cap or glasses before you start', 'It takes about 10 seconds'],
  },
}

/** One tip only. */
export const SingleTip: Story = { args: { 'aria-label': 'Before your selfie', tips: ['Look straight at the camera'] } }

/** The identity step on a 343 px phone column. */
export const OnIdentityStepPhone: Story = {
  args: { tips, 'aria-label': 'Before your selfie' },
  decorators: [(S) => <Box sx={{ width: 343 }}><S /></Box>],
}
