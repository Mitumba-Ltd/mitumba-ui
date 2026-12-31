/* eslint-disable react/jsx-props-no-spreading, react/destructuring-assignment */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { SearchField, SortButton } from './SearchField'
import type { SearchFieldProps } from './SearchField.types'

const meta: Meta<typeof SearchField> = {
  title: 'Forms/SearchField',
  component: SearchField,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SearchField>

function S(props: Partial<SearchFieldProps>) {
  const [v, setV] = useState(props.value ?? '')
  return <SearchField label="Search your listings" {...props} value={v} onChange={setV} />
}
const col = { display: 'grid', gap: '14px', width: 320 } as const

export const Empty: Story = { render: () => <Box sx={col}><S /></Box> }
export const Filled: Story = { render: () => <Box sx={col}><S value="linen shirt" /></Box> }

export const Sizes: Story = {
  render: () => (
    <Box sx={col}>
      {([36, 38, 40, 42] as const).map((s) => <S key={s} size={s} label={`Size ${s}`} />)}
    </Box>
  ),
}

export const Tones: Story = {
  render: () => (
    <Box sx={{ ...col, p: '16px', bgcolor: tokens.colors.white }}>
      <S tone="surface" label="Surface" />
      <Box sx={{ p: '12px', bgcolor: tokens.colors.background, borderRadius: '12px' }}><S tone="muted" label="Muted" /></Box>
    </Box>
  ),
}

/** Click into the field to see the 2 px focus border. */
export const Focus: Story = { render: () => <Box sx={col}><S value="blo" /></Box> }

export const SortClosed: Story = {
  render: () => (
    <SortButton label="Newest" value="new" options={[{ value: 'new', label: 'Newest' }, { value: 'price', label: 'Price' }]} onChange={() => undefined} />
  ),
}

function SortDemo() {
  const [v, setV] = useState('new')
  const options = [{ value: 'new', label: 'Newest' }, { value: 'old', label: 'Oldest' }, { value: 'price', label: 'Price, low to high' }]
  return <SortButton label={options.find((o) => o.value === v)?.label ?? ''} value={v} options={options} onChange={setV} />
}

export const SortOpen: Story = {
  render: () => <SortDemo />,
  parameters: { docs: { description: { story: 'Click the button to open the menu.' } } },
}

/** The Listings head: a 300 px search and a sort pill. */
function HeadDemo() {
  const [v, setV] = useState('new')
  const options = [{ value: 'new', label: 'Newest' }, { value: 'price', label: 'Price' }]
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <S width={300} />
      <SortButton label={options.find((o) => o.value === v)?.label ?? ''} value={v} options={options} onChange={setV} />
    </Box>
  )
}

export const ListingsHead: Story = {
  render: () => <HeadDemo />,
}

/** The inbox list head: a 38 px muted field, full width. */
export const InboxListHead: Story = {
  render: () => (
    <Box sx={{ width: 340, p: '12px', bgcolor: tokens.colors.white }}>
      <S size={38} tone="muted" label="Search messages" />
    </Box>
  ),
}

/** The phone: 42 px, full width. */
export const Phone: Story = {
  parameters: { viewport: { defaultViewport: 'mobile' } },
  render: () => <Box sx={{ width: 343 }}><S size={42} /></Box>,
}

const chosenSorts = [
  { value: 'best', label: 'Best match' },
  { value: 'new', label: 'Newest' },
  { value: 'low', label: 'Price: low to high' },
  { value: 'high', label: 'Price: high to low' },
]

/** Chosen category page: the plain label and chevron at the end of the count row. */
export const SortText: StoryObj<typeof SortButton> = {
  render: () => <SortButton appearance="text" label="Newest" options={chosenSorts} value="new" onChange={() => undefined} />,
}

/** Chosen search results head: a 40 px outlined select with "Sort" on its border. */
export const SortField: StoryObj<typeof SortButton> = {
  render: () => <SortButton appearance="field" label="Best match" options={chosenSorts} value="best" onChange={() => undefined} />,
}
