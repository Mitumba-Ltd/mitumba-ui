/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { TextLink } from './TextLink'

const meta: Meta<typeof TextLink> = {
  title: 'Navigation/TextLink',
  component: TextLink,
  tags: ['autodocs'],
  args: { children: 'Start again', href: '#' },
}
export default meta
type Story = StoryObj<typeof TextLink>

export const Medium: Story = {}
export const Small: Story = { args: { size: 'sm', children: 'Get help' } }
export const OnGreen: Story = {
  args: { tone: 'onGreen' },
  render: (args) => (
    <Box sx={{ p: 3, bgcolor: tokens.colors.greenDark }}>
      <TextLink {...args} />
    </Box>
  ),
}
/** The underline is 2 px thick on hover; the wrapper pins that state so the snapshot is stable. */
export const Hover: Story = {
  render: (args) => (
    <Box sx={{ '& a': { textDecorationThickness: '2px' } }}>
      <TextLink {...args} />
    </Box>
  ),
}
/** A 2 px greenDark outline, 2 px offset, radius xs; the wrapper pins the focus-visible look. */
export const Focus: Story = {
  render: (args) => (
    <Box sx={{ '& a': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: '2px', borderRadius: `${tokens.radius.xs}px` } }}>
      <TextLink {...args} />
    </Box>
  ),
}
export const Disabled: Story = { args: { disabled: true } }
export const AsAnchor: Story = { args: { href: '#restart' } }
export const AsButton: Story = { args: { href: undefined, onClick: () => undefined } }

/** Continue opening your shop: the button with "Start again" beside it, as in the chosen resume screen. */
export const ChosenResume: Story = {
  render: () => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
      <MitumbaPrimaryButton variant="greenDark" label="Continue" />
      <TextLink href="#start-again">Start again</TextLink>
    </Box>
  ),
}
