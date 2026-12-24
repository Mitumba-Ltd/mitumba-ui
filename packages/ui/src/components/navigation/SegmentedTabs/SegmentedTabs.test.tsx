// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { SegmentedTabs } from './SegmentedTabs'
import type { SegmentedTab, SegmentedTabsProps } from './SegmentedTabs.types'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const { colors } = tokens

const tabs: SegmentedTab[] = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly', disabled: true },
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
]

function Harness({ initial, onChange, ...rest }: Partial<SegmentedTabsProps> & { initial: string }) {
  const [value, setValue] = useState(initial)
  return (
    <MitumbaThemeProvider>
      <SegmentedTabs label="Period" tabs={tabs} {...rest} value={value} onChange={(v) => { setValue(v); onChange?.(v) }} />
    </MitumbaThemeProvider>
  )
}

function stubReducedMotion(matches: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: matches && query.includes('reduce'),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }))
}

describe('SegmentedTabs', () => {
  it('is a radio group by default, the chosen segment filled with the primary text colour', () => {
    render(<Harness initial="daily" />)
    expect(screen.getByRole('radiogroup', { name: 'Period' })).toBeInTheDocument()
    const daily = screen.getByRole('radio', { name: 'Daily' })
    expect(daily).toHaveAttribute('aria-checked', 'true')
    expect(daily).toHaveStyle({ backgroundColor: colors.textPrimary, color: colors.white, height: '30px', fontSize: '12.5px' })
    expect(screen.getByRole('radio', { name: 'Monthly' })).toHaveStyle({ color: colors.textPrimary })
  })

  it('is a tablist with aria-selected and aria-controls in tabs mode', () => {
    render(<Harness initial="daily" mode="tabs" panelId={(v) => `p-${v}`} />)
    expect(screen.getByRole('tablist', { name: 'Period' })).toBeInTheDocument()
    const daily = screen.getByRole('tab', { name: 'Daily' })
    expect(daily).toHaveAttribute('aria-selected', 'true')
    expect(daily).toHaveAttribute('aria-controls', 'p-daily')
    expect(screen.getByRole('tab', { name: 'Monthly' })).toHaveAttribute('aria-selected', 'false')
  })

  it('has one tab stop, moves and chooses with the arrows, Home and End, and skips disabled segments', () => {
    const onChange = vi.fn()
    render(<Harness initial="daily" onChange={onChange} />)
    const daily = screen.getByRole('radio', { name: 'Daily' })
    expect(daily).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('radio', { name: 'Monthly' })).toHaveAttribute('tabindex', '-1')
    daily.focus()
    fireEvent.keyDown(daily, { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith('monthly')
    expect(screen.getByRole('radio', { name: 'Monthly' })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Monthly' }), { key: 'End' })
    expect(onChange).toHaveBeenLastCalledWith('yearly')
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Yearly' }), { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith('daily')
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Daily' }), { key: 'ArrowLeft' })
    expect(onChange).toHaveBeenLastCalledWith('yearly')
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Yearly' }), { key: 'Home' })
    expect(onChange).toHaveBeenLastCalledWith('daily')
    expect(onChange).not.toHaveBeenCalledWith('weekly')
    expect(screen.getByRole('radio', { name: 'Weekly' })).toBeDisabled()
    expect(screen.getByRole('radio', { name: 'Weekly' })).toHaveStyle({ color: colors.textTertiary })
  })

  it('chooses on click and does not call onChange for the chosen segment', () => {
    const onChange = vi.fn()
    render(<Harness initial="daily" onChange={onChange} />)
    fireEvent.click(screen.getByRole('radio', { name: 'Daily' }))
    expect(onChange).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('radio', { name: 'Monthly' }))
    expect(onChange).toHaveBeenCalledWith('monthly')
    expect(screen.getByRole('radio', { name: 'Monthly' })).toHaveAttribute('aria-checked', 'true')
  })

  it('puts counts in the accessible name, and only on the selected tab with countOnSelectedOnly', () => {
    const withCounts: SegmentedTab[] = [
      { value: 'needs', label: 'Needs you', count: 5 },
      { value: 'done', label: 'Done', count: 0 },
    ]
    const { unmount } = render(<Harness initial="needs" tabs={withCounts} />)
    expect(screen.getByRole('radio', { name: 'Needs you, 5' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Done, 0' })).toBeInTheDocument()
    unmount()
    render(<Harness initial="needs" tabs={withCounts} appearance="track" size={34} fullWidth countOnSelectedOnly />)
    expect(screen.getByRole('radio', { name: 'Needs you, 5' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Done' })).toBeInTheDocument()
    const counts = screen.getAllByTestId('segmented-tabs-count')
    expect(counts).toHaveLength(1)
    expect(counts[0]).toHaveStyle({ color: colors.warningText })
  })

  it('draws the track look with a white thumb and the phone holders on the flat track', () => {
    const { unmount } = render(<Harness initial="daily" appearance="track" size={34} />)
    expect(screen.getByTestId('segmented-tabs')).toHaveStyle({ backgroundColor: colors.backgroundSunken, borderRadius: '14px' })
    expect(screen.getByRole('radio', { name: 'Daily' })).toHaveStyle({ backgroundColor: colors.white, color: colors.textPrimary, fontSize: '13px', borderRadius: '10px' })
    expect(screen.getByRole('radio', { name: 'Monthly' })).toHaveStyle({ color: colors.textSecondary })
    unmount()
    render(<Harness initial="daily" appearance="track" size={34} fullWidth />)
    expect(screen.getByTestId('segmented-tabs')).toHaveStyle({ backgroundColor: colors.segmentTrack, display: 'flex' })
    expect(screen.getByRole('radio', { name: 'Daily' })).toHaveStyle({ fontSize: '12.5px' })
  })

  it('draws the trackless look with unchosen segments on the page background', () => {
    render(<Harness initial="daily" trackless size={28} />)
    expect(screen.getByRole('radio', { name: 'Monthly' })).toHaveStyle({ backgroundColor: colors.background, color: colors.textPrimary, height: '28px', fontSize: '12px', borderRadius: '9px' })
  })

  it('does not animate under reduced motion', () => {
    stubReducedMotion(true)
    render(<Harness initial="daily" />)
    expect(screen.getByTestId('segmented-tabs')).toHaveAttribute('data-reduced-motion', 'true')
    expect(screen.getByRole('radio', { name: 'Daily' })).toHaveStyle({ transition: 'none' })
  })

  it('has no accessibility violations in both modes', async () => {
    const { container, unmount } = render(<Harness initial="daily" />)
    expect(await axe(container)).toHaveNoViolations()
    unmount()
    const r = render(
      <>
        <Harness initial="daily" mode="tabs" />
        <div id="daily-panel" role="tabpanel" aria-labelledby="daily-panel-tab">Daily</div>
        <div id="monthly-panel" role="tabpanel" hidden>Monthly</div>
        <div id="weekly-panel" role="tabpanel" hidden>Weekly</div>
        <div id="yearly-panel" role="tabpanel" hidden>Yearly</div>
      </>,
    )
    expect(await axe(r.container)).toHaveNoViolations()
  })
})
