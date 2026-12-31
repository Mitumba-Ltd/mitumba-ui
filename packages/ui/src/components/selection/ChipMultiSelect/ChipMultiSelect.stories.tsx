import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { ChipMultiSelect } from './ChipMultiSelect'

const meta: Meta<typeof ChipMultiSelect> = {
  title: 'Selection/ChipMultiSelect',
  component: ChipMultiSelect,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 468 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof ChipMultiSelect>

const options = [
  { value: 'uk', label: 'UK' },
  { value: 'ca', label: 'Canada' },
  { value: 'us', label: 'USA' },
  { value: 'cn', label: 'China' },
]

function Demo({ initial, withOther, error, helperText, max }: { initial: string[]; withOther?: boolean; error?: string; helperText?: string; max?: number }) {
  const [value, setValue] = useState<string[]>(initial)
  const [text, setText] = useState('')
  return (
    <ChipMultiSelect
      label="Where your bales come from"
      options={options}
      value={value}
      onChange={setValue}
      other={withOther ? { label: 'Other', fieldLabel: 'Which country', value: text, onChange: setText } : undefined}
      error={error}
      helperText={helperText}
      max={max}
    />
  )
}

/** None on. */
export const NoneOn: Story = { render: () => <Demo initial={[]} withOther /> }

/** Three on (UK, Canada, USA): the chosen store screen. */
export const ThreeOn: Story = { render: () => <Demo initial={['uk', 'ca', 'us']} withOther /> }

/** Other on: a labelled field appears below. */
export const OtherOn: Story = { render: () => <Demo initial={['uk', 'other']} withOther /> }

/** With a help line. */
export const WithHelp: Story = { render: () => <Demo initial={['uk']} helperText="Choose all that apply." /> }

/** Error line under the chips. */
export const WithError: Story = { render: () => <Demo initial={[]} error="Choose at least one." /> }

/** At the maximum of three, the chips that are off are disabled. */
export const AtMax: Story = { render: () => <Demo initial={['uk', 'ca', 'us']} max={3} withOther /> }

/** The chips wrap on a 343 px phone column. */
export const Phone: Story = {
  render: () => <Demo initial={['uk', 'ca', 'us']} withOther />,
  decorators: [(S) => <Box sx={{ width: 343 }}><S /></Box>],
}

const conditions = [
  { value: 'new', label: 'New with tags' },
  { value: 'like', label: 'Like new' },
  { value: 'good', label: 'Good' },
  { value: 'fair', label: 'Fair' },
]
const audiences = [
  { value: 'women', label: 'Women' },
  { value: 'men', label: 'Men' },
  { value: 'kids', label: 'Kids' },
  { value: 'all', label: 'Unisex' },
]

function SingleDemo({
  label = 'Condition',
  items = conditions,
  initial,
  rounding = 'pill',
  textSize = 'md',
  helperText,
}: {
  label?: string
  items?: typeof conditions
  initial: string
  rounding?: 'pill' | 'rounded'
  textSize?: 'md' | 'sm'
  helperText?: string
}) {
  const [value, setValue] = useState<string[] | string>(initial)
  return (
    <ChipMultiSelect
      label={label}
      selection="single"
      rounding={rounding}
      textSize={textSize}
      options={items}
      value={value}
      onChange={setValue}
      helperText={helperText}
    />
  )
}

/** Single choice with pill corners: one chip is on; picking another clears the first. Arrow keys move and choose. */
export const SinglePill: Story = { render: () => <SingleDemo initial="like" /> }

/** Single choice with rounded corners (12 px) and 13.5 px text, as drawn for Condition and For. */
export const SingleRounded: Story = { render: () => <SingleDemo initial="like" rounding="rounded" textSize="sm" /> }

/** Nothing chosen yet: the first chip is the tab stop. */
export const SingleNoneChosen: Story = { render: () => <SingleDemo initial="" rounding="rounded" textSize="sm" /> }

/** Locked to one value (a category sold new only): the one chip on, the others disabled, with a help line from the caller. */
export const SingleLocked: Story = {
  render: () => (
    <ChipMultiSelect
      label="Condition"
      selection="single"
      rounding="rounded"
      textSize="sm"
      options={conditions.map((c) => ({ ...c, disabled: c.value !== 'new' }))}
      value="new"
      onChange={() => {}}
      helperText="This category is sold new only."
    />
  ),
}

/** Every chip disabled except the chosen one, shown beside the enabled look. */
export const SingleDisabled: Story = {
  render: () => (
    <ChipMultiSelect
      label="Condition"
      selection="single"
      rounding="rounded"
      textSize="sm"
      options={conditions.map((c) => ({ ...c, disabled: true }))}
      value="good"
      onChange={() => {}}
    />
  ),
}

/** The Condition and For rows of the details step, one under the other. */
export const ReproducesConditionAndFor: Story = {
  render: () => (
    <Box sx={{ display: 'grid', gap: '18px' }}>
      <SingleDemo label="Condition" items={conditions} initial="like" rounding="rounded" textSize="sm" />
      <SingleDemo label="For" items={audiences} initial="women" rounding="rounded" textSize="sm" />
    </Box>
  ),
}

const categories = ['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Shoes', 'Bags', 'Kids', 'Accessories'].map((c) => ({ value: c.toLowerCase(), label: c }))
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '40', '42'].map((c) => ({ value: c, label: c }))

function Prefs() {
  const [cats, setCats] = useState(['dresses', 'tops', 'bottoms'])
  const [sz, setSz] = useState(['M', 'L'])
  return (
    <Box sx={{ display: 'grid', gap: '16px', width: 654 }}>
      <ChipMultiSelect appearance="solid" label="Categories" options={categories} value={cats} onChange={setCats} />
      <ChipMultiSelect appearance="solid" label="Sizes" options={sizes} value={sz} onChange={setSz} />
    </Box>
  )
}
/** The marketplace Preferences page (ac-prefs, choice B): solid pills under uppercase group labels. */
export const MarketplacePreferences: Story = { decorators: [], render: () => <Prefs /> }
