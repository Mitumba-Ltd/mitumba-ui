/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { MeasurementsPanel } from './MeasurementsPanel'
import type { MeasurementsPanelProps } from './MeasurementsPanel.types'

const meta: Meta = { title: 'Product/MeasurementsPanel', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const base: MeasurementsPanelProps = {
  sizeLabel: 'M', fitLabel: 'Fits true to size', sizeGuideHref: '#',
  rows: [{ label: 'Chest', value: '96 cm' }, { label: 'Waist', value: '78 cm' }, { label: 'Length', value: '112 cm' }, { label: 'Sleeve', value: '24 cm' }],
  labels: { show: 'Show measurements', hide: 'Hide measurements', sizeGuide: 'Size guide', title: 'Measurements', unit: 'Unit' },
}
export const Folded: Story = { render: () => <div style={{ maxWidth: 420 }}><MeasurementsPanel {...base} /></div> }
export const Open: Story = { render: () => <div style={{ maxWidth: 420 }}><MeasurementsPanel {...base} defaultOpen /></div> }
export const SizeOnly: Story = { render: () => <div style={{ maxWidth: 420 }}><MeasurementsPanel {...base} rows={[]} fitLabel={undefined} /></div> }
function WithUnits() {
  const [unit, setUnit] = useState('cm')
  return <div style={{ maxWidth: 420 }}><MeasurementsPanel {...base} defaultOpen unitToggle={{ value: unit, onChange: setUnit, options: [{ value: 'cm', label: 'cm' }, { value: 'in', label: 'in' }] }} /></div>
}
export const UnitToggle: Story = { render: () => <WithUnits /> }

/** The chosen product page size block: Size, Measurements and Size guide as folded rows in one card. */
export const MarketplaceFolded: Story = { render: () => <div style={{ maxWidth: 343 }}><MeasurementsPanel {...base} look="marketplace" sizeLabel="Size M" fitLabel="EU 38" rows={[{ label: 'Chest', value: '96 cm' }, { label: 'Waist', value: '78 cm' }, { label: 'Hip', value: '102 cm' }, { label: 'Length', value: '112 cm' }]} /></div> }
