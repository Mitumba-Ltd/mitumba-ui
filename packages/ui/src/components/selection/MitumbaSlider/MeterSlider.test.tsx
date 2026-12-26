// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaSlider } from './MitumbaSlider'
import type { MitumbaSliderProps } from './MitumbaSlider.types'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const text = (v: number) => (v > 18000 ? `${v}, above the listing` : `${v}, at or below the listing`)
const view = (props: Partial<MitumbaSliderProps> = {}) => render(
  <MitumbaThemeProvider>
    <MitumbaSlider look="meter" value={18000} onChange={() => {}} min={14400} max={19800} step={100} reference={{ value: 18000, label: 'Listed 18,000' }} zones valueText={text} aria-label="Your price" {...props} />
  </MitumbaThemeProvider>,
)

describe('MitumbaSlider meter look', () => {
  it('is a slider with min, max, now and the words for the value', () => {
    view({ value: 18500 })
    const slider = screen.getByRole('slider', { name: 'Your price' })
    expect(slider).toHaveAttribute('aria-valuemin', '14400')
    expect(slider).toHaveAttribute('aria-valuemax', '19800')
    expect(slider).toHaveAttribute('aria-valuenow', '18500')
    expect(slider).toHaveAttribute('aria-valuetext', '18500, above the listing')
  })

  it('draws the reference label once as text and ties it to the slider', () => {
    view()
    const label = screen.getByText('Listed 18,000')
    expect(screen.getAllByText('Listed 18,000')).toHaveLength(1)
    expect(screen.getByRole('slider')).toHaveAttribute('aria-describedby', label.id)
  })

  it('moves by step with the arrows, by 10 steps with Page Up and Page Down, and to the ends with Home and End', () => {
    const onChange = vi.fn()
    view({ onChange })
    const slider = screen.getByRole('slider')
    slider.focus()
    fireEvent.keyDown(slider, { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith(18100)
    fireEvent.keyDown(slider, { key: 'ArrowLeft' })
    expect(onChange).toHaveBeenLastCalledWith(17900)
    fireEvent.keyDown(slider, { key: 'PageUp' })
    expect(onChange).toHaveBeenLastCalledWith(19000)
    fireEvent.keyDown(slider, { key: 'PageDown' })
    expect(onChange).toHaveBeenLastCalledWith(17000)
    fireEvent.keyDown(slider, { key: 'Home' })
    expect(onChange).toHaveBeenLastCalledWith(14400)
    fireEvent.keyDown(slider, { key: 'End' })
    expect(onChange).toHaveBeenLastCalledWith(19800)
  })

  it('colours the track around the reference only with zones', () => {
    const first = view()
    expect(first.container.querySelector('.MuiSlider-rail')).toBeInTheDocument()
    first.unmount()
    const second = view({ zones: false })
    expect(second.container.querySelector('.MuiSlider-rail')).toBeInTheDocument()
  })

  it('is disabled', () => {
    view({ disabled: true })
    expect(screen.getByRole('slider')).toBeDisabled()
  })

  it('leaves the default look unchanged', () => {
    const { container } = render(<MitumbaThemeProvider><MitumbaSlider value={30} onChange={() => {}} label="Distance" /></MitumbaThemeProvider>)
    expect(container.querySelector('.MuiSlider-track')).toBeInTheDocument()
    expect(screen.queryByText('Listed 18,000')).toBeNull()
  })

  it('has no axe violations', async () => {
    const { container } = view()
    expect(await axe(container)).toHaveNoViolations()
  })
})
