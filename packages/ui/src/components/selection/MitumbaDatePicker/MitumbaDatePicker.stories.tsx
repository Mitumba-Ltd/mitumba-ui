import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { MitumbaDatePicker } from './MitumbaDatePicker'

const meta: Meta<typeof MitumbaDatePicker> = {
  title: 'Selection/MitumbaDatePicker',
  component: MitumbaDatePicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof MitumbaDatePicker>

function DefaultComponent() {
  const [date, setDate] = useState<Date | null>(new Date())
  return (
    <Box sx={{ width: 400 }}>
      <MitumbaDatePicker 
        label="Select Appointment Date" 
        value={date} 
        onChange={setDate} 
      />
    </Box>
  )
}

export const Default: Story = {
  render: () => <DefaultComponent />,
}

export const Sizes: Story = {
  render: () => (
    <Box sx={{ width: 400, display: 'flex', flexDirection: 'column', gap: 4 }}>
      <MitumbaDatePicker size="small" label="Small Picker" value={null} onChange={() => {}} />
      <MitumbaDatePicker size="medium" label="Medium Picker" value={null} onChange={() => {}} />
      <MitumbaDatePicker size="large" label="Large Picker" value={null} onChange={() => {}} />
    </Box>
  ),
}

function AboveDemo({ initial = null, help, error, minDate, maxDate, disabled }: Partial<React.ComponentProps<typeof MitumbaDatePicker>> & { initial?: Date | null }) {
  const [date, setDate] = useState<Date | null>(initial)
  return (
    <Box sx={{ width: 343 }}>
      <MitumbaDatePicker
        labelPlacement="above"
        label="Date of birth"
        value={date}
        onChange={setDate}
        help={help}
        error={error}
        minDate={minDate}
        maxDate={maxDate}
        disabled={disabled}
      />
    </Box>
  )
}

/** The labelled field, empty: the placeholder shows the order of the locale. */
export const LabelledEmpty: Story = { render: () => <AboveDemo /> }

/** The chosen identity screen: a date of birth. */
export const LabelledResting: Story = { render: () => <AboveDemo initial={new Date(1994, 2, 14)} /> }

/** With a help line. */
export const LabelledHelp: Story = { render: () => <AboveDemo initial={new Date(1994, 2, 14)} help="As it is on your ID." /> }

/** Error: a 2 px `errorDark` border and the message under the field. */
export const LabelledError: Story = { render: () => <AboveDemo error="Enter a date of birth, for example 14 / 03 / 1994." /> }

/** Disabled. */
export const LabelledDisabled: Story = { render: () => <AboveDemo initial={new Date(1994, 2, 14)} disabled /> }

/** Only dates in a range can be typed or picked; days outside it are disabled in the calendar. */
export const LabelledRange: Story = {
  render: () => <AboveDemo initial={new Date(1994, 2, 14)} minDate={new Date(1900, 0, 1)} maxDate={new Date(2008, 11, 31)} help="You must be 18 or over." />,
}

/** The calendar dialog, open on load. */
export const LabelledCalendarOpen: Story = {
  render: () => <AboveDemo initial={new Date(1994, 2, 14)} />,
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector<HTMLButtonElement>('button[aria-label="Choose date"]')
    button?.click()
  },
}