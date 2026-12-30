/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { HowToMeasure, SizeGuideTable } from './SizeGuide'

const meta: Meta = { title: 'Browse/SizeGuide', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const rows = [{ label: 'Chest', values: ['82', '88', '94', '100', '106', '112'] }, { label: 'Waist', values: ['64', '70', '76', '82', '88', '94'] }, { label: 'Hip', values: ['90', '96', '102', '108', '114', '120'] }]
export const Table: Story = { render: () => <div style={{ maxWidth: 720 }}><SizeGuideTable columns={sizes} rows={rows} caption="Dresses and tops, in cm" /></div> }
/** Phone (375): a wide table scrolls with the measurement column in view. */
export const WideTableOnPhone: Story = { render: () => <SizeGuideTable columns={sizes} rows={rows} caption="Dresses and tops, in cm" />, parameters: { viewport: { defaultViewport: 'mobile1' } } }
function Units() {
  const [unit, setUnit] = useState('cm')
  return <div style={{ maxWidth: 720 }}><SizeGuideTable columns={sizes} rows={rows} caption={`Dresses and tops, in ${unit}`} unitLabel="Unit" unit={{ value: unit, onChange: setUnit, options: [{ value: 'cm', label: 'cm' }, { value: 'in', label: 'in' }] }} /></div>
}
export const UnitToggle: Story = { render: () => <Units /> }
const steps = [{ title: 'Chest', text: 'Measure around the fullest part, under the arms.' }, { title: 'Waist', text: 'Measure around the narrowest part of the waist.' }, { title: 'Hip', text: 'Measure around the fullest part of the hips.' }]
export const HowToWithoutIllustrations: Story = { render: () => <div style={{ maxWidth: 560 }}><HowToMeasure title="How to measure" steps={steps} /></div> }
export const HowToWithIllustrations: Story = { render: () => <div style={{ maxWidth: 560 }}><HowToMeasure title="How to measure" steps={steps.map((s) => ({ ...s, illustration: <div style={{ height: 96, background: '#EAF5EC', borderRadius: 12 }} /> }))} /></div> }
