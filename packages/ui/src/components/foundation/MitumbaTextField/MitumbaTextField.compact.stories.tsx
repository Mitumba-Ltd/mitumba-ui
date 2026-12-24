/* eslint-disable react/jsx-props-no-spreading, react/destructuring-assignment */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { MitumbaTextField } from './MitumbaTextField'
import { MitumbaSelect } from '../MitumbaSelect'
import type { MitumbaTextFieldProps } from './MitumbaTextField.types'

const meta: Meta<typeof MitumbaTextField> = {
  title: 'Foundation/MitumbaTextField/Console sizes',
  component: MitumbaTextField,
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof MitumbaTextField>

function F(props: Partial<MitumbaTextFieldProps>) {
  const [value, setValue] = useState(props.value ?? '')
  return <MitumbaTextField label="Label" hint="Placeholder" {...props} value={value} onChange={setValue} />
}
const col = { display: 'grid', gap: '18px', width: 360 } as const

export const CompactStates: Story = {
  render: () => (
    <Box sx={col}>
      <F label="Default" size="compact" />
      <F label="Filled" value="EC-NBO-1042" size="compact" />
      <F label="Focus (click in)" size="compact" value="EC-NBO-" />
      <F label="With help" size="compact" helperText="Women's blouses: usually Small to send" />
      <F label="With error" size="compact" error="Add a price of at least 50 to publish." value="20" />
      <F label="Disabled" size="compact" disabled value="Locked" />
      <F label="Price" size="compact" prefix="KES" hint="500" />
      <F label="Handling time" size="compact" suffix="days" hint="2" />
      <F label="Quantity" size="compact" suffix="min 2" hint="10" />
    </Box>
  ),
}

export const Compact: Story = { render: () => <Box sx={col}><F size="compact" label="Waybill number" value="EC-NBO-" /></Box> }

export const CellInATable: Story = {
  render: () => (
    <Box sx={{ ...col, width: 420 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr 90px', gap: '8px' }}>
        <F size="cell" label={undefined} aria-label="Option" hint="Option" value="Small" />
        <F size="cell" label={undefined} aria-label="Stock" hint="Stock" value="12" />
        <F size="cell" label={undefined} aria-label="Price" hint="Price" prefix="KES" value="500" />
      </Box>
      <MitumbaSelect size="cell" label="Role" value="manager" options={[{ value: 'owner', label: 'Owner' }, { value: 'manager', label: 'Manager' }]} onChange={() => undefined} />
    </Box>
  ),
}

export const MultilineHeights: Story = {
  render: () => (
    <Box sx={col}>
      {[56, 64, 72, 76, 88, 96].map((h) => <F key={h} size="compact" multiline minHeight={h} label={`Min height ${h}`} />)}
    </Box>
  ),
}

export const Counters: Story = {
  render: () => (
    <Box sx={col}>
      <F size="compact" label="Tagline" counter={{ max: 80 }} value="Fresh pieces every week" />
      <F size="compact" multiline minHeight={88} label="Description" counter={{ min: 30, placement: 'below' }} value="A soft cotton blouse in very good condition." />
      <F size="compact" label="Over the limit" counter={{ max: 10 }} value="This is too long" />
    </Box>
  ),
}

export const Selects: Story = {
  render: () => (
    <Box sx={col}>
      <MitumbaSelect size="compact" label="Category" value="" placeholder="Choose a category" options={[{ value: 'tops', label: 'Tops' }, { value: 'shoes', label: 'Shoes' }]} onChange={() => undefined} />
      <MitumbaSelect size="compact" label="Condition" value="good" options={[{ value: 'good', label: 'Very good' }, { value: 'fair', label: 'Fair' }]} onChange={() => undefined} />
      <MitumbaSelect size="compact" label="Role" value="" error="Choose a role." options={[{ value: 'manager', label: 'Manager' }]} onChange={() => undefined} />
      <MitumbaSelect size="compact" label="Locked" value="manager" disabled options={[{ value: 'manager', label: 'Manager' }]} onChange={() => undefined} />
    </Box>
  ),
}

/** The listing details step: title, price, category, condition and a described field. */
export const ListingDetailsStep: Story = {
  render: () => (
    <Box sx={{ ...col, width: 420 }}>
      <F size="compact" label="Title" hint="What is it?" counter={{ max: 80 }} value="Linen shirt, size M" />
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <F size="compact" label="Price" prefix="KES" value="1,200" />
        <MitumbaSelect size="compact" label="Condition" value="good" options={[{ value: 'good', label: 'Very good' }]} onChange={() => undefined} />
      </Box>
      <F size="compact" multiline minHeight={88} label="Description" counter={{ min: 30, placement: 'below' }} hint="Fit, fabric, flaws" />
    </Box>
  ),
}

/** The phone quote form: price per piece and a note. */
export const PhoneQuoteForm: Story = {
  parameters: { viewport: { defaultViewport: 'mobile' } },
  render: () => (
    <Box sx={{ ...col, width: 343 }}>
      <F size="compact" label="Price per piece" prefix="KES" value="450" />
      <F size="compact" label="Days to ship" suffix="days" value="3" />
      <F size="compact" multiline minHeight={72} label="Note to the buyer" hint="Anything she should know" />
    </Box>
  ),
}
