/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { ResponseGraph } from './ResponseGraph'
import type { ResponseSeries } from './ResponseGraph.types'

const series = (n: number, stepMin: number, scale: number, seed: number) => Array.from({ length: n }, (_, i) => ({
  t: new Date(Date.UTC(2027, 0, 2, 0, i * stepMin)).toISOString(),
  value: Math.round(scale * (1 + 0.35 * Math.sin((i + seed) / 5) + (i % 37 === 0 ? 1.4 : 0))),
}))
const median: ResponseSeries = { label: 'Median', tone: 'primary', points: series(288, 5, 320, 0) }
const slow: ResponseSeries = { label: 'Slowest 5%', tone: 'warning', points: series(288, 5, 780, 3) }
const formatTime = (iso: string) => new Date(iso).toLocaleTimeString('en-GB', { timeZone: 'Africa/Nairobi', hour: '2-digit', minute: '2-digit' })

const meta: Meta<typeof ResponseGraph> = {
  title: 'Status/ResponseGraph',
  component: ResponseGraph,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { series: [median, slow], formatTime, formatValue: (ms) => `${ms} ms`, emptyText: 'No measurements yet.' },
  render: (args) => <Box sx={{ width: 600, maxWidth: '100%' }}><ResponseGraph {...args} /></Box>,
}
export default meta
type Story = StoryObj<typeof ResponseGraph>

/** 24 hours of five-minute points, two series. */
export const Default: Story = {}
export const OneSeries: Story = { args: { series: [median] } }
export const Tall: Story = { args: { height: 220 } }
export const Empty: Story = { args: { series: [{ label: 'Median', tone: 'primary', points: [] }] } }
/** Phone 320: the chart keeps its content and does not scroll sideways. */
export const Narrow: Story = { render: (args) => <Box sx={{ width: 320 }}><ResponseGraph {...args} /></Box> }
export const Dark: Story = {
  render: (args) => (
    <ThemeProvider theme={createTheme({ palette: { mode: 'dark' } })}>
      <Box sx={{ width: 600, maxWidth: '100%', p: 3, bgcolor: tokens.colors.backgroundDark }}><ResponseGraph {...args} /></Box>
    </ThemeProvider>
  ),
}
