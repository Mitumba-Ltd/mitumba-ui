/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { UptimeBar } from './UptimeBar'
import type { UptimeDay } from './UptimeBar.types'

const iso = (i: number) => new Date(Date.UTC(2026, 9, 5 + i)).toISOString().slice(0, 10)
const build = (n: number): UptimeDay[] => Array.from({ length: n }, (_, i) => {
  const base: UptimeDay = { date: iso(i), state: 'operational', measuredMinutes: 1440, uptimePercent: 100 }
  if (i === n - 3) return { ...base, state: 'down', uptimePercent: 94.9, downMinutes: 73, incidentIds: ['INC-12'] }
  if (i === n - 15 || i === n - 16) return { ...base, state: 'degraded', uptimePercent: 99.2, degradedMinutes: 12 }
  if (i === n - 30) return { ...base, state: 'maintenance', maintenanceMinutes: 45 }
  if (i < 6) return { ...base, measuredMinutes: 0, uptimePercent: null }
  return base
})

const meta: Meta<typeof UptimeBar> = {
  title: 'Status/UptimeBar',
  component: UptimeBar,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { days: build(90), label: 'Listings', count: 90 },
  render: (args) => <Box sx={{ width: 760, maxWidth: '100%', pt: 6 }}><UptimeBar {...args} /></Box>,
}
export default meta
type Story = StoryObj<typeof UptimeBar>

/** 90 days. Hover, or Tab into the strip and use the arrow keys. */
export const Default: Story = {}
export const Short: Story = { args: { height: 'short' } }
export const Tall: Story = { args: { height: 'tall' } }
export const Loading: Story = { args: { loading: true } }
/** Fewer days than the strip holds: padded on the left with no-data cells. */
export const FewDays: Story = { args: { days: build(12) } }
/** Phone 375: 45 days, 26 px high, 1 px between cells. */
export const Phone: Story = { args: { days: build(45), count: 45 }, parameters: { viewport: { defaultViewport: 'mobile1' } }, render: (args) => <Box sx={{ width: 343, pt: 6 }}><UptimeBar {...args} /></Box> }
/** A tooltip text in another language through `renderDay`. */
export const CustomTooltip: Story = { args: { renderDay: (d, date) => (d ? `Siku ${date}: ${d.state}` : `Siku ${date}: hakuna data`) } }
/** Dark theme: outage `#E5554A` and maintenance `#4A9AD4`. */
export const Dark: Story = {
  render: (args) => (
    <ThemeProvider theme={createTheme({ palette: { mode: 'dark' } })}>
      <Box sx={{ width: 760, maxWidth: '100%', p: 3, pt: 8, bgcolor: tokens.colors.backgroundDark }}><UptimeBar {...args} /></Box>
    </ThemeProvider>
  ),
}
