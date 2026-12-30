import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { QuietHoursField } from './QuietHoursField'
import type { QuietHoursValue } from './QuietHoursField.types'

const meta: Meta<typeof QuietHoursField> = {
  title: 'Notifications/QuietHoursField',
  component: QuietHoursField,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: {
    value: { enabled: true, start: '21:00', end: '07:00' },
    onChange: () => undefined,
    timeZoneLabel: 'Africa/Nairobi',
    description: 'Push, WhatsApp, Telegram and SMS wait until the end. Security alerts still arrive.',
  },
}

export default meta

type Story = StoryObj<typeof QuietHoursField>

function Interactive({ value, timeZoneLabel, description }: { value: QuietHoursValue; timeZoneLabel?: string; description?: string }) {
  const [current, setCurrent] = useState(value)
  return <QuietHoursField value={current} onChange={setCurrent} timeZoneLabel={timeZoneLabel} description={description} />
}

export const Overnight: Story = {
  render: ({ value, timeZoneLabel, description }) => <Interactive value={value} timeZoneLabel={timeZoneLabel} description={description} />,
}

export const SameDay: Story = { args: { value: { enabled: true, start: '13:00', end: '14:30' } } }

export const Off: Story = { args: { value: { enabled: false, start: '21:00', end: '07:00' } } }

export const Disabled: Story = { args: { disabled: true } }

export const Mobile: Story = {
  render: ({ value, timeZoneLabel, description }) => <Interactive value={value} timeZoneLabel={timeZoneLabel} description={description} />,
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

const PRESETS = [
  { id: 'nights', label: 'Nights · 22:00 to 07:00', value: { enabled: true, start: '22:00', end: '07:00' } },
  { id: 'work', label: 'Work day · 09:00 to 17:00', value: { enabled: true, start: '09:00', end: '17:00' } },
  { id: 'weekends', label: 'Weekends · Sat and Sun', value: { enabled: true, start: '00:00', end: '23:59' } },
  { id: 'custom', label: 'Custom', value: { enabled: true, start: '21:00', end: '07:00' } },
]

function WithPresets({ initial = 'nights' }: { initial?: string }) {
  const [current, setCurrent] = useState<QuietHoursValue>({ enabled: true, start: '22:00', end: '07:00' })
  const [chosen, setChosen] = useState(initial)
  return (
    <QuietHoursField
      value={current}
      onChange={setCurrent}
      presets={PRESETS}
      presetId={chosen}
      onPreset={(id) => { setChosen(id); setCurrent(PRESETS.find((preset) => preset.id === id)!.value) }}
      description="Messages that can wait arrive after quiet hours end."
      sx={{ maxWidth: 696 }}
    />
  )
}

/** Presets as chips (the chosen quiet hours option B). */
export const PresetChosen: Story = { render: () => <WithPresets /> }
export const CustomTimes: Story = { render: () => <WithPresets initial="custom" /> }
export const PresetsPhone: Story = { render: () => <WithPresets />, parameters: { viewport: { defaultViewport: 'mobile' } } }
