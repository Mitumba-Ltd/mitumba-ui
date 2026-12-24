/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { FilterChips } from './FilterChips'
import type { FilterChipOption, FilterChipsProps } from './FilterChips.types'

const meta: Meta<typeof FilterChips> = {
  title: 'Selection/FilterChips',
  component: FilterChips,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof FilterChips>

const states: FilterChipOption[] = [
  { value: 'all', label: 'All' },
  { value: 'answer', label: 'To answer', count: 3 },
  { value: 'quoted', label: 'Quoted', count: 5 },
  { value: 'closed', label: 'Closed', count: 0 },
]

function Live(props: Partial<FilterChipsProps> & { initial: string | string[] }) {
  const { initial, ...rest } = props
  const [value, setValue] = useState(initial)
  return <FilterChips label="Filter" options={states} {...rest} value={value} onChange={setValue} />
}

export const Single: Story = { render: () => <Live initial="all" /> }

export const Sizes: Story = {
  render: () => (
    <Box sx={{ display: 'grid', gap: '16px' }}>
      <Live initial="all" size={34} label="34 px" />
      <Live initial="all" size={32} label="32 px" />
      <Live initial="all" size={30} label="30 px" />
    </Box>
  ),
}

export const Rounded: Story = { render: () => <Live initial="all" size={34} shape="rounded" label="Listing status" /> }

export const WithIcons: Story = {
  render: () => (
    <Live
      initial="live"
      label="Status"
      options={[
        { value: 'live', label: 'Live', icon: 'check_circle' },
        { value: 'draft', label: 'Draft', icon: 'edit' },
        { value: 'sold', label: 'Sold', icon: 'sell' },
      ]}
    />
  ),
}

export const Disabled: Story = {
  render: () => <Live initial="all" options={[...states.slice(0, 3), { value: 'closed', label: 'Closed', disabled: true }]} />,
}

const counties = ['Nairobi', 'Mombasa', 'Kisumu', 'Kisii', 'Nakuru', 'Eldoret', 'Thika', 'Nyeri', 'Machakos', 'Kakamega']
const countyOptions: FilterChipOption[] = counties.map((c) => ({ value: c.toLowerCase(), label: c }))

export const MultipleWithChecks: Story = {
  render: () => <Live initial={['kisii', 'nairobi']} multiple checkOnSelected size={30} label="Counties" options={countyOptions} />,
}

export const MoreAndSelectAll: Story = {
  render: () => <Live initial={['kisii']} multiple checkOnSelected size={30} label="Counties" options={countyOptions} collapseAfter={5} onSelectAll={() => undefined} />,
}

export const Scroll: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <Box sx={{ width: 375, p: '14px', boxSizing: 'border-box', overflow: 'hidden' }}>
      <Live initial="quoted" overflow="scroll" bleed={14} size={34} options={[...states, { value: 'declined', label: 'Declined', count: 2 }, { value: 'expired', label: 'Expired', count: 1 }]} />
    </Box>
  ),
}

/** The incoming quote requests filters: 34 px chips with counts. */
export const QuoteFilters: Story = {
  render: () => <Live initial="answer" size={34} label="Filter requests" options={[{ value: 'answer', label: 'To answer', count: 3 }, { value: 'quoted', label: 'Quoted', count: 5 }, { value: 'declined', label: 'Declined', count: 2 }]} />,
}

/** The money phone state filters: 32 px chips, one line, edge to edge. */
export const MoneyPhoneFilters: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <Box sx={{ width: 375, p: '14px', boxSizing: 'border-box', overflow: 'hidden' }}>
      <Live initial="all" overflow="scroll" bleed={14} size={32} label="Filter by state" options={[{ value: 'all', label: 'All' }, { value: 'escrow', label: 'In escrow', count: 8 }, { value: 'paid', label: 'Paid out' }, { value: 'failed', label: 'Failed' }]} />
    </Box>
  ),
}

/** The shipping page's counties: 30 px chips with checks, collapsed to the first eight. */
export const ShippingCounties: Story = {
  render: () => <Live initial={['nairobi', 'kisii']} multiple checkOnSelected size={30} label="Counties you deliver to" options={countyOptions} collapseAfter={8} onSelectAll={() => undefined} />,
}
