import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { ChipMultiSelect } from './ChipMultiSelect'

const meta: Meta<typeof ChipMultiSelect> = {
  title: 'Selection/ChipMultiSelect',
  component: ChipMultiSelect,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 468 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof ChipMultiSelect>

const options = [
  { value: 'uk', label: 'UK' },
  { value: 'ca', label: 'Canada' },
  { value: 'us', label: 'USA' },
  { value: 'cn', label: 'China' },
]

function Demo({ initial, withOther, error, helperText, max }: { initial: string[]; withOther?: boolean; error?: string; helperText?: string; max?: number }) {
  const [value, setValue] = useState<string[]>(initial)
  const [text, setText] = useState('')
  return (
    <ChipMultiSelect
      label="Where your bales come from"
      options={options}
      value={value}
      onChange={setValue}
      other={withOther ? { label: 'Other', fieldLabel: 'Which country', value: text, onChange: setText } : undefined}
      error={error}
      helperText={helperText}
      max={max}
    />
  )
}

/** None on. */
export const NoneOn: Story = { render: () => <Demo initial={[]} withOther /> }

/** Three on (UK, Canada, USA): the chosen store screen. */
export const ThreeOn: Story = { render: () => <Demo initial={['uk', 'ca', 'us']} withOther /> }

/** Other on: a labelled field appears below. */
export const OtherOn: Story = { render: () => <Demo initial={['uk', 'other']} withOther /> }

/** With a help line. */
export const WithHelp: Story = { render: () => <Demo initial={['uk']} helperText="Choose all that apply." /> }

/** Error line under the chips. */
export const WithError: Story = { render: () => <Demo initial={[]} error="Choose at least one." /> }

/** At the maximum of three, the chips that are off are disabled. */
export const AtMax: Story = { render: () => <Demo initial={['uk', 'ca', 'us']} max={3} withOther /> }

/** The chips wrap on a 343 px phone column. */
export const Phone: Story = {
  render: () => <Demo initial={['uk', 'ca', 'us']} withOther />,
  decorators: [(S) => <Box sx={{ width: 343 }}><S /></Box>],
}
