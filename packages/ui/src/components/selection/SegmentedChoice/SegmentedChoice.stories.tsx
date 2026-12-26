/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { SegmentedChoice } from './SegmentedChoice'
import type { SegmentedChoiceOption, SegmentedChoiceProps } from './SegmentedChoice.types'

const meta: Meta<typeof SegmentedChoice> = {
  title: 'Selection/SegmentedChoice',
  component: SegmentedChoice,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 468 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof SegmentedChoice>

const two: SegmentedChoiceOption[] = [
  { value: 'company', title: 'Registered business', description: 'A company or a business name' },
  { value: 'person', title: 'Just me', description: 'You trade under your own name' },
]
const three: SegmentedChoiceOption[] = [...two, { value: 'group', title: 'A group', description: 'Several people trade together' }]

function Demo({ options, initial, showLabel, disabled }: { options: SegmentedChoiceOption[]; initial: string | null; showLabel?: boolean; disabled?: boolean }) {
  const [value, setValue] = useState<string | null>(initial)
  return <SegmentedChoice label="Who sells the bales" showLabel={showLabel} options={options} value={value} onChange={setValue} disabled={disabled} />
}

/** Two options, the first chosen: the chosen business screen. */
export const TwoOptions: Story = { render: () => <Demo options={two} initial="company" /> }

/** None chosen: the first option is the tab stop. */
export const NoneChosen: Story = { render: () => <Demo options={two} initial={null} /> }

/** Three options side by side. */
export const ThreeOptions: Story = { render: () => <Demo options={three} initial="person" /> }

/** The label shown above the options. */
export const WithVisibleLabel: Story = { render: () => <Demo options={two} initial="company" showLabel /> }

/** Disabled. */
export const Disabled: Story = { render: () => <Demo options={two} initial="company" disabled /> }

/** Two options fit side by side on a 343 px phone column. */
export const Phone: Story = {
  render: () => <Demo options={two} initial="company" />,
  decorators: [(S) => <Box sx={{ width: 343 }}><S /></Box>],
}

/** Arrow keys move and choose; Tab enters and leaves the group once. */
export const Keyboard: Story = { render: () => <Demo options={three} initial="company" showLabel /> }

type LayoutProps = Pick<SegmentedChoiceProps, 'layout' | 'columns' | 'marker' | 'selectedFill' | 'density' | 'label'>

function Layout({ options, initial, ...rest }: LayoutProps & { options: SegmentedChoiceOption[]; initial: string | null }) {
  const [value, setValue] = useState<string | null>(initial)
  return <SegmentedChoice {...rest} label={rest.label ?? 'Choose one'} options={options} value={value} onChange={setValue} />
}

const parcel: SegmentedChoiceOption[] = [
  { value: 'drop', title: 'I\u2019ll drop it off (free)', description: 'Kimathi House, Kimathi Street. Open until 7 pm.' },
  { value: 'deliver', title: 'Deliver for me', description: 'A rider collects from your stall today.', aside: '\u2212 KES 150' },
]

/** Stacked cards with a radio dot, the light fill and a right-hand amount. */
export const StackWithRadio: Story = {
  render: () => <Layout layout="stack" marker="radio" selectedFill="light" options={parcel} initial="drop" label="How it reaches the pickup point" />,
}

/** The parcel choice of the order page. */
export const ParcelChoice: Story = {
  render: () => <Layout layout="stack" marker="radio" selectedFill="light" options={parcel} initial="deliver" label="How it reaches the pickup point" />,
}

const reasons: SegmentedChoiceOption[] = [
  { value: 'sold', title: 'I sold it elsewhere', description: 'The piece is marked sold.' },
  { value: 'damaged', title: 'It is damaged', description: 'The piece goes back to draft for you to check.' },
  { value: 'other', title: 'Another reason', description: 'The piece stays listed.' },
]

/** The cancel reasons. */
export const CancelReasons: Story = {
  render: () => <Layout layout="stack" marker="radio" selectedFill="light" options={reasons} initial="sold" label="Why you cannot sell it" />,
}

const prices: SegmentedChoiceOption[] = [
  { value: 'flat', title: 'Flat rate', description: 'One price for every order' },
  { value: 'item', title: 'Per item', description: 'A price for each piece' },
  { value: 'free', title: 'Free', description: 'You pay for delivery' },
]

/** Three columns with a radio dot: the shipping price. One column below 600 px. */
export const GridWithRadio: Story = {
  decorators: [(S) => <Box sx={{ width: 640 }}><S /></Box>],
  render: () => <Layout layout="grid" columns={3} marker="radio" selectedFill="light" options={prices} initial="flat" label="Shipping price" />,
}

const sizes: SegmentedChoiceOption[] = [
  { value: 'small', title: 'Small', description: 'Fits an envelope', icon: 'mail' },
  { value: 'medium', title: 'Medium', description: 'Fits a shoebox', icon: 'inventory_2' },
  { value: 'large', title: 'Large', description: 'Fits a suitcase', icon: 'package_2' },
  { value: 'oversize', title: 'Oversize', description: 'Needs a van', icon: 'local_shipping' },
]

/** Package sizes: icons in a compact two-column grid. */
export const GridWithIcons: Story = {
  render: () => <Layout layout="grid" columns={2} marker="icon" selectedFill="light" density="compact" options={sizes} initial="small" label="Package size" />,
}

export const WithDisabledOption: Story = {
  render: () => (
    <Layout
      layout="stack"
      marker="radio"
      selectedFill="light"
      options={[...parcel.slice(0, 1), { ...parcel[1], disabled: true, description: 'Not available at this pickup point.' }]}
      initial="drop"
      label="How it reaches the pickup point"
    />
  ),
}
