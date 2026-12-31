import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { MitumbaSwitch } from './MitumbaSwitch'

const meta: Meta<typeof MitumbaSwitch> = {
  title: 'Selection/MitumbaSwitch',
  component: MitumbaSwitch,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof MitumbaSwitch>

export const BasicStates: Story = {
  render: () => (
    <Box sx={{ p: 4, bgcolor: '#fcfcfc', borderRadius: 4, minWidth: 400 }}>
      <Typography variant="h6" sx={{ mb: 4 }}>Switch States (Benchmark)</Typography>
      <Stack spacing={3}>
        <MitumbaSwitch label="On" on />
        <MitumbaSwitch label="Off" on={false} />
        <MitumbaSwitch label="Disabled On" disabled on />
        <MitumbaSwitch label="Disabled Off" disabled on={false} />
      </Stack>
    </Box>
  ),
}

function InteractiveComponent() {
  const [on, setOn] = useState(false)
  return (
    <MitumbaSwitch 
      label="Enable notifications" 
      on={on} 
      onChange={setOn} 
    />
  )
}

export const Interactive: Story = {
  render: () => <InteractiveComponent />,
}

export const WithoutLabel: Story = {
  render: () => (
    <Stack direction="row" spacing={4}>
      <MitumbaSwitch on />
      <MitumbaSwitch on={false} />
    </Stack>
  ),
}

function Row({ children }: { children: React.ReactNode }) {
  return <Box sx={{ width: 520, p: 2, bgcolor: '#fff' }}>{children}</Box>
}

export const CompactStates: Story = {
  render: () => (
    <Row>
      <Stack spacing={2}>
        <MitumbaSwitch size="sm" on ariaLabel="On" />
        <MitumbaSwitch size="sm" on={false} ariaLabel="Off" />
        <MitumbaSwitch size="sm" disabled on={false} ariaLabel="Disabled off" />
        <MitumbaSwitch size="sm" disabled on ariaLabel="Disabled on" />
      </Stack>
    </Row>
  ),
}

export const CompactWithDescriptionAtStart: Story = {
  render: () => (
    <Row>
      <MitumbaSwitch size="sm" on label="It comes in options" description="Lengths, sizes or colours, each with its own price and stock." />
    </Row>
  ),
}

export const RowAtEnd: Story = {
  render: () => (
    <Row>
      <MitumbaSwitch size="sm" placement="end" on label="Away mode" description="Pause new orders while you are away." sx={{ p: '14px 18px', borderTop: '1px solid #EAEAE7' }} />
    </Row>
  ),
}

export const InATableCell: Story = {
  render: () => (
    <Row>
      <table>
        <caption style={{ position: 'absolute', left: -9999 }}>Options</caption>
        <tbody>
          <tr>
            <th scope="row">2 yards</th>
            <td><MitumbaSwitch size="sm" on ariaLabel="On sale, 2 yards" /></td>
          </tr>
          <tr>
            <th scope="row">4 yards</th>
            <td><MitumbaSwitch size="sm" on={false} ariaLabel="On sale, 4 yards" /></td>
          </tr>
        </tbody>
      </table>
    </Row>
  ),
}

export const DisabledWithText: Story = {
  render: () => (
    <Row>
      <MitumbaSwitch size="sm" disabled on={false} label="Closed for now" description="This setting can't be changed while the shop is closed." />
    </Row>
  ),
}

function OptionsSwitch() {
  const [on, setOn] = useState(true)
  return <MitumbaSwitch size="sm" on={on} onChange={setOn} label="It comes in options" description="Lengths, sizes or colours, each with a price and stock." />
}

/** The listings "It comes in options" switch. */
export const ListingOptionsSwitch: Story = {
  render: () => (
    <Row>
      <OptionsSwitch />
    </Row>
  ),
}

function AvailabilityRows() {
  const [a, setA] = useState(true)
  const [b, setB] = useState(false)
  const rowSx = { p: '14px 18px', borderTop: '1px solid #EAEAE7' }
  return (
    <Box sx={{ width: 520, border: '1px solid #EAEAE7', borderRadius: '14px', bgcolor: '#fff' }}>
      <MitumbaSwitch size="sm" placement="end" label="Accept orders" description="Buyers can place new orders." on={a} onChange={setA} sx={rowSx} />
      <MitumbaSwitch size="sm" placement="end" label="Away mode" description="Pause new orders while you are away." on={b} onChange={setB} sx={rowSx} />
    </Box>
  )
}

/** The shop availability rows. */
export const ShopAvailabilityRows: Story = {
  render: () => <AvailabilityRows />,
}

/** The marketplace look (48 x 28), as drawn in the chosen account settings screens. */
export const Large: StoryObj<typeof MitumbaSwitch> = {
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <MitumbaSwitch size="lg" on ariaLabel="On" />
      <MitumbaSwitch size="lg" on={false} ariaLabel="Off" />
      <MitumbaSwitch size="lg" on disabled ariaLabel="On, locked" />
    </div>
  ),
}

/** The marketplace settings rows (np-follow, choice A): a 48 x 28 switch at the right, the title in Manrope 15; `titleVariant="heading"` is the 17 px section switch. */
export const MarketplaceRows: StoryObj<typeof MitumbaSwitch> = {
  render: () => (
    <div style={{ width: 654, background: '#fff', padding: '0 20px', boxSizing: 'border-box' }}>
      <MitumbaSwitch size="lg" placement="end" label="New pieces from shops I follow" on onChange={() => {}} />
      <MitumbaSwitch size="lg" placement="end" label="Price drops on saved pieces" on onChange={() => {}} />
      <MitumbaSwitch size="lg" placement="end" label="A shop I follow is having a sale" on={false} onChange={() => {}} />
      <MitumbaSwitch size="lg" placement="end" titleVariant="heading" label="Quiet hours" on onChange={() => {}} />
    </div>
  ),
}
