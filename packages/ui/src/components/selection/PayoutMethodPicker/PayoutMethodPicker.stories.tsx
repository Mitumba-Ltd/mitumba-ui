/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { PayoutMethodPicker } from './PayoutMethodPicker'
import type { PayoutMethod, PayoutMethodPickerProps } from './PayoutMethodPicker.types'
import { PhoneInput } from '../../forms/PhoneInput'

const meta: Meta<typeof PayoutMethodPicker> = {
  title: 'Selection/PayoutMethodPicker',
  component: PayoutMethodPicker,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 460 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof PayoutMethodPicker>

const green = { background: '#E6F4EA', foreground: '#1E7B34' }
const red = { background: '#FDECEA', foreground: '#B3261E' }

const methods = (withField: boolean): PayoutMethod[] => [
  { id: 'first', mark: 'Alpha', markTone: green, title: 'Alpha Pay', description: '0700 *** 678, your verified number' },
  {
    id: 'second',
    mark: 'beta',
    markTone: red,
    title: 'Beta Money',
    description: 'Enter the Beta number',
    children: withField ? <PhoneInput label="Beta Money number" value="" onChange={() => {}} /> : undefined,
  },
]

function Picker({ value: initial, ...rest }: PayoutMethodPickerProps) {
  const [value, setValue] = useState<string | null>(initial)
  return <PayoutMethodPicker {...rest} value={value} onChange={setValue} />
}

const base = {
  methods: methods(true),
  value: 'first',
  onChange: () => {},
  more: { label: 'More ways: a till or a bank account', onClick: () => {} },
  note: 'The number must be registered in your name, Jane Doe. We check it before your first payout.',
  'aria-label': 'How you get paid',
}

/** A way is chosen and needs no number. */
export const FirstChosen: Story = { args: base, render: (a) => <Picker {...a} /> }

/** A way that needs a number shows its field under the row. */
export const SecondChosenWithField: Story = { args: { ...base, value: 'second' }, render: (a) => <Picker {...a} /> }

/** Nothing chosen yet: the first row is the tab stop. */
export const NothingChosen: Story = { args: { ...base, value: null }, render: (a) => <Picker {...a} /> }

/** Without the more-ways row and the note. */
export const ListOnly: Story = { args: { ...base, more: undefined, note: undefined }, render: (a) => <Picker {...a} /> }

/** Phone width (375 px). */
export const Phone: Story = {
  args: { ...base, value: 'second' },
  render: (a) => <Box sx={{ width: 343 }}><Picker {...a} /></Box>,
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

/** The chosen payout step: a verified number chosen, a second way, more ways and the name rule. */
export const ChosenPayoutStep: Story = { args: base, render: (a) => <Picker {...a} /> }
