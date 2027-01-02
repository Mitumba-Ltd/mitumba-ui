/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { StatusBanner } from './StatusBanner'
import type { StatusBannerProps } from './StatusBanner.types'

const meta: Meta<typeof StatusBanner> = {
  title: 'Status/StatusBanner',
  component: StatusBanner,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { state: 'operational', title: 'All systems operational', description: 'Everything is working as expected.', meta: 'Updated 2 Jan 2027, 13:49 EAT' },
}
export default meta
type Story = StoryObj<typeof StatusBanner>

const frame = (props: StatusBannerProps, width = 760) => <Box sx={{ width, maxWidth: '100%' }}><StatusBanner {...props} /></Box>

export const Operational: Story = { render: (args) => frame(args) }
export const Degraded: Story = { args: { state: 'degraded', title: 'Some things are slower than usual', description: 'Listings load slowly. We are working on it.' }, render: (args) => frame(args) }
export const Outage: Story = { args: { state: 'outage', title: 'Mitumba is down', description: 'Payments and listings are not working.' }, render: (args) => frame(args) }
export const Maintenance: Story = { args: { state: 'maintenance', title: 'Planned maintenance', description: 'Payments are paused until 14:00 EAT.' }, render: (args) => frame(args) }
export const Stale: Story = { args: { state: 'stale', title: 'We cannot confirm the current state', description: 'The last check was 25 minutes ago.' }, render: (args) => frame(args) }
export const Loading: Story = { args: { state: 'loading', title: 'Checking the status', description: 'One moment.', meta: undefined }, render: (args) => frame(args) }
export const Failed: Story = { args: { state: 'failed', title: 'Could not load the status', description: 'Check your connection.', meta: undefined, action: { label: 'Try again', onClick: () => {} } }, render: (args) => frame(args) }

/** Phone 375: 16 px padding and a 21 px headline. */
export const Phone: Story = { args: Degraded.args, parameters: { viewport: { defaultViewport: 'mobile1' } }, render: (args) => frame(args, 375) }

/** Dark theme: the dark status tints, and the same icons. */
export const Dark: Story = {
  render: () => (
    <ThemeProvider theme={createTheme({ palette: { mode: 'dark' } })}>
      <Box sx={{ width: 760, maxWidth: '100%', p: 2, bgcolor: tokens.colors.backgroundDark, display: 'grid', gap: 2 }}>
        <StatusBanner state="operational" title="All systems operational" description="Everything is working." meta="Updated 2 Jan 2027, 13:49 EAT" />
        <StatusBanner state="degraded" title="Slower than usual" description="We are working on it." />
        <StatusBanner state="outage" title="Mitumba is down" />
        <StatusBanner state="stale" title="Out of date" />
      </Box>
    </ThemeProvider>
  ),
}
