import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { SegmentedChoice } from './SegmentedChoice'
import type { SegmentedChoiceOption } from './SegmentedChoice.types'

const meta: Meta<typeof SegmentedChoice> = {
  title: 'Selection/SegmentedChoice',
  component: SegmentedChoice,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 468 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof SegmentedChoice>

const two: SegmentedChoiceOption[] = [
  { value: 'company', title: 'Registered business', description: 'A company or a business name' },
  { value: 'person', title: 'Just me', description: 'You trade under your own name' },
]
const three: SegmentedChoiceOption[] = [...two, { value: 'group', title: 'A group', description: 'Several people trade together' }]

function Demo({ options, initial, showLabel, disabled }: { options: SegmentedChoiceOption[]; initial: string | null; showLabel?: boolean; disabled?: boolean }) {
  const [value, setValue] = useState<string | null>(initial)
  return <SegmentedChoice label="Who sells the bales" showLabel={showLabel} options={options} value={value} onChange={setValue} disabled={disabled} />
}

/** Two options, the first chosen: the chosen business screen. */
export const TwoOptions: Story = { render: () => <Demo options={two} initial="company" /> }

/** None chosen: the first option is the tab stop. */
export const NoneChosen: Story = { render: () => <Demo options={two} initial={null} /> }

/** Three options side by side. */
export const ThreeOptions: Story = { render: () => <Demo options={three} initial="person" /> }

/** The label shown above the options. */
export const WithVisibleLabel: Story = { render: () => <Demo options={two} initial="company" showLabel /> }

/** Disabled. */
export const Disabled: Story = { render: () => <Demo options={two} initial="company" disabled /> }

/** Two options fit side by side on a 343 px phone column. */
export const Phone: Story = {
  render: () => <Demo options={two} initial="company" />,
  decorators: [(S) => <Box sx={{ width: 343 }}><S /></Box>],
}

/** Arrow keys move and choose; Tab enters and leaves the group once. */
export const Keyboard: Story = { render: () => <Demo options={three} initial="company" showLabel /> }
