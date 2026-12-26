import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { LinkAvailability } from './LinkAvailability'

const meta: Meta<typeof LinkAvailability> = {
  title: 'Forms/LinkAvailability',
  component: LinkAvailability,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 420 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof LinkAvailability>

const base = { base: 'go.example.com/s/', freeLabel: 'is yours', takenLabel: 'is taken. Pick one of these:' }

export const Free: Story = { args: { ...base, status: 'free', slug: 'mama-njeri-fashions' } }
export const FreeShort: Story = { args: { ...base, status: 'free', slug: 'mama-njeri-fashions', short: true }, decorators: [(S) => <Box sx={{ width: 335 }}><S /></Box>] }
export const FreeLongSlug: Story = { args: { ...base, status: 'free', slug: 'mama-njeri-fashions-and-second-hand-clothes-of-the-old-market' } }
export const Taken: Story = {
  args: { ...base, status: 'taken', slug: 'mama-njeri', suggestions: ['mama-njeri-fashions', 'mama-njeri-nairobi'], selected: 'mama-njeri-fashions' },
}
export const TakenNoneChosen: Story = { args: { ...base, status: 'taken', slug: 'mama-njeri', suggestions: ['mama-njeri-fashions', 'mama-njeri-nairobi'] } }
export const Pending: Story = { args: { ...base, status: 'free', slug: 'mama-njeri-fashions', pending: true } }

function ChooseDemo() {
  const [selected, setSelected] = useState('mama-njeri-fashions')
  // eslint-disable-next-line react/jsx-props-no-spreading
  return <LinkAvailability {...base} status="taken" slug="mama-njeri" suggestions={['mama-njeri-fashions', 'mama-njeri-nairobi']} selected={selected} onSelect={setSelected} />
}

/** The chosen shop step: taken, the first suggestion chosen; press the other chip to choose it. */
export const ChosenShopStepTaken: Story = { render: () => <ChooseDemo /> }

// ---------------------------------------------------------------- line look
const line = { ...base, look: 'line' as const, checkingLabel: 'is being checked' }
export const LineFree: Story = { args: { ...line, status: 'free', slug: 'wanjiru-shoes', freeLabel: 'is free' } }
export const LineChecking: Story = { args: { ...line, status: 'checking', slug: 'wanjiru-shoes' } }
export const LineTaken: Story = { args: { ...line, status: 'taken', slug: 'wanjiru', takenLabel: 'is taken' } }
export const LineTakenWithSuggestions: Story = { args: { ...line, status: 'taken', slug: 'wanjiru', takenLabel: 'is taken', suggestions: ['wanjiru-shoes', 'wanjiru-nairobi'] } }
/** The chosen name field's check. */
export const ChosenNameFieldCheck: Story = LineFree
