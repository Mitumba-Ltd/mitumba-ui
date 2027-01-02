/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { IncidentTimeline } from './IncidentTimeline'

const formatTime = (iso: string) => `${new Date(iso).toLocaleString('en-GB', { timeZone: 'Africa/Nairobi', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} EAT`
const updates = [
  { at: '2027-01-02T07:05:00Z', status: 'Investigating', body: 'Some people cannot load their listings. We are looking into it.' },
  { at: '2027-01-02T07:40:00Z', status: 'Identified', body: 'A slow database query is the cause. We are moving it to a faster path.' },
  { at: '2027-01-02T08:30:00Z', status: 'Resolved', body: 'Listings load normally again. Read more at https://status.example.test/incidents/INC-12-a-very-long-address-that-must-wrap-and-never-overflow.' },
]

const meta: Meta<typeof IncidentTimeline> = {
  title: 'Status/IncidentTimeline',
  component: IncidentTimeline,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { updates, formatTime, label: 'Updates' },
  render: (args) => <Box sx={{ width: 560, maxWidth: '100%' }}><IncidentTimeline {...args} /></Box>,
}
export default meta
type Story = StoryObj<typeof IncidentTimeline>

/** Given oldest first, shown newest first. */
export const Default: Story = {}
export const OneUpdate: Story = { args: { updates: updates.slice(0, 1) } }
/** Phone 320: a long address wraps and nothing overflows. */
export const Narrow: Story = { render: (args) => <Box sx={{ width: 320 }}><IncidentTimeline {...args} /></Box> }
export const Dark: Story = {
  render: (args) => (
    <ThemeProvider theme={createTheme({ palette: { mode: 'dark' } })}>
      <Box sx={{ width: 560, maxWidth: '100%', p: 3, bgcolor: tokens.colors.backgroundDark }}><IncidentTimeline {...args} /></Box>
    </ThemeProvider>
  ),
}
