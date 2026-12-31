import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { MitumbaSlider } from './MitumbaSlider'

const meta: Meta<typeof MitumbaSlider> = {
  title: 'Selection/MitumbaSlider',
  component: MitumbaSlider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof MitumbaSlider>

function SingleSliderComponent() {
  const [val, setVal] = useState<number | number[]>(40)
  return (
    <Box sx={{ width: 400, p: 4 }}>
      <MitumbaSlider 
        label="Single Value" 
        value={val} 
        onChange={setVal} 
      />
    </Box>
  )
}

export const SingleSlider: Story = {
  render: () => <SingleSliderComponent />,
}

function RangeSliderComponent() {
  const [val, setVal] = useState<number | number[]>([20, 80])
  return (
    <Box sx={{ width: 400, p: 4 }}>
      <MitumbaSlider 
        label="Price Range (KES)" 
        value={val} 
        onChange={setVal} 
        min={0}
        max={10000}
        step={500}
      />
    </Box>
  )
}

export const RangeSlider: Story = {
  render: () => <RangeSliderComponent />,
}

export const States: Story = {
  render: () => (
    <Stack spacing={4} sx={{ width: 400, p: 4 }}>
      <MitumbaSlider label="Disabled State" value={50} onChange={() => {}} disabled />
      <Box>
        <Typography variant="body2" sx={{ mb: 4 }}>Hover / Drag Physics (Interactive)</Typography>
        <MitumbaSlider value={30} onChange={() => {}} />
      </Box>
    </Stack>
  ),
}

// ---------------------------------------------------------------- meter look
const listed = 18000
const meterText = (v: number) => (v > listed ? `${v.toLocaleString('en')}, above the listing` : `${v.toLocaleString('en')}, at or below the listing`)

function MeterDemo({ start, disabled, phone }: { start: number; disabled?: boolean; phone?: boolean }) {
  const [value, setValue] = React.useState(start)
  return (
    <div style={{ width: phone ? 343 : 520, display: 'grid', gap: 16 }}>
      <span id="meter-price-label" style={{ fontWeight: 700, fontSize: 13 }}>Your price</span>
      <input
        aria-labelledby="meter-price-label"
        inputMode="numeric"
        value={value}
        onChange={(e) => setValue(Number(e.target.value.replace(/\D/g, '')) || 0)}
        disabled={disabled}
        style={{ height: phone ? 48 : 56, padding: '0 16px', borderRadius: 14, border: '2px solid #2C7A3E', fontWeight: 800, fontSize: phone ? 20 : 24 }}
      />
      <MitumbaSlider look="meter" value={value} onChange={(v) => setValue(v as number)} min={14400} max={19800} step={100} reference={{ value: listed, label: 'Listed 18,000' }} zones valueText={meterText} aria-label="Your price" disabled={disabled} />
      <div style={{ display: 'flex', gap: 8 }}>
        {[['Listed 18,000', listed], ['Their ask 17,000', 17000], ['−10%', 16200]].map(([l, v]) => (
          <button key={l as string} type="button" onClick={() => setValue(v as number)} style={{ height: 30, padding: '0 12px', borderRadius: 15, border: '1px solid #D8D8D2', background: '#fff', fontWeight: 600 }}>{l}</button>
        ))}
      </div>
    </div>
  )
}

export const MeterBelowReference: StoryObj = { render: () => <MeterDemo start={16200} /> }
export const MeterAtReference: StoryObj = { render: () => <MeterDemo start={18000} /> }
export const MeterAboveReference: StoryObj = { render: () => <MeterDemo start={19100} /> }
export const MeterDisabled: StoryObj = { render: () => <MeterDemo start={18000} disabled /> }
export const MeterPhone: StoryObj = { render: () => <MeterDemo start={17000} phone />, parameters: { viewport: { defaultViewport: 'mobile' } } }
/** The chosen "Send a quote": the meter with its field and quick picks. */
export const ChosenSendAQuote: StoryObj = { render: () => <MeterDemo start={17500} /> }

/** Chosen filter rail price range: thin dark-green track, 24 px ring thumbs. */
export const FilterPriceRange: Story = {
  render: () => <div style={{ width: 240 }}><MitumbaSlider look="filter" value={[500, 1500]} onChange={() => undefined} min={0} max={2500} step={100} aria-label="Price" /></div>,
}
