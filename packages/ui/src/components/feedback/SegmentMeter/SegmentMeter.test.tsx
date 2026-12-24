// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { SegmentMeter } from './SegmentMeter'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const wrap = (ui: React.ReactElement) => render(<MitumbaThemeProvider>{ui}</MitumbaThemeProvider>)

describe('SegmentMeter', () => {
  it('is a progressbar with values and the caption as value text', () => {
    wrap(<SegmentMeter label="New listing progress" total={5} filled={2} caption="Step 2 of 5 · Details" />)
    const bar = screen.getByRole('progressbar', { name: 'New listing progress' })
    expect(bar).toHaveAttribute('aria-valuemin', '0')
    expect(bar).toHaveAttribute('aria-valuemax', '5')
    expect(bar).toHaveAttribute('aria-valuenow', '2')
    expect(bar).toHaveAttribute('aria-valuetext', 'Step 2 of 5 · Details')
    const segs = screen.getAllByTestId('segment-meter-segment')
    expect(segs).toHaveLength(5)
    expect(segs[1]).toHaveStyle({ backgroundColor: colors.green, height: '5px', borderRadius: '3px' })
    expect(segs[2]).toHaveStyle({ backgroundColor: colors.divider })
    expect(screen.getByText('Step 2 of 5 · Details')).toHaveStyle({ fontSize: '12px', color: colors.textSecondary })
  })

  it('is a meter for usage, with fixed sizes and sunken empty segments', () => {
    wrap(<SegmentMeter kind="usage" label="Open requests" total={5} filled={2} segment={{ width: 16, height: 6 }} gap={3} empty="sunken" caption="2 of 5 open requests" captionPlacement="after" />)
    const meter = screen.getByRole('meter', { name: 'Open requests' })
    expect(meter).toHaveAttribute('aria-valuenow', '2')
    const segs = screen.getAllByTestId('segment-meter-segment')
    expect(segs[0]).toHaveStyle({ width: '16px', height: '6px' })
    expect(segs[4]).toHaveStyle({ backgroundColor: colors.backgroundSunken })
  })

  it('marks the current step in warning, or error when overdue', () => {
    const { unmount } = wrap(<SegmentMeter label="Order" total={6} filled={2} current="warn" />)
    expect(screen.getAllByTestId('segment-meter-segment')[2]).toHaveStyle({ backgroundColor: colors.warning })
    unmount()
    wrap(<SegmentMeter label="Order" total={6} filled={2} current="error" />)
    expect(screen.getAllByTestId('segment-meter-segment')[2]).toHaveAttribute('data-state', 'current')
    expect(screen.getAllByTestId('segment-meter-segment')[2]).toHaveStyle({ backgroundColor: colors.error })
  })

  it('clamps values outside the range', () => {
    const { unmount } = wrap(<SegmentMeter label="Shops" total={3} filled={7} />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '3')
    expect(screen.getAllByTestId('segment-meter-segment').every((s) => s.dataset.state === 'filled')).toBe(true)
    unmount()
    wrap(<SegmentMeter label="Shops" total={3} filled={-2} />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '0 of 3')
  })

  it('draws proportional parts as an image named by its parts, skips a zero part and keeps it in the legend', () => {
    wrap(
      <SegmentMeter
        label="Orders by stage"
        parts={[
          { label: 'Completed', value: 12, tone: 'green' },
          { label: 'In progress', value: 0, tone: 'warn' },
          { label: 'Cancelled', value: 4, tone: 'muted' },
        ]}
      />,
    )
    expect(screen.getByRole('img', { name: 'Orders by stage: Completed 12, In progress 0, Cancelled 4' })).toBeInTheDocument()
    const parts = screen.getAllByTestId('segment-meter-part')
    expect(parts).toHaveLength(2)
    expect(parts[0]).toHaveStyle({ width: '75%', backgroundColor: colors.green })
    expect(parts[1]).toHaveStyle({ width: '25%', backgroundColor: colors.border })
    expect(screen.getByText('In progress 0')).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap(
      <>
        <SegmentMeter label="Steps" total={5} filled={2} caption="Step 2 of 5 · Details" />
        <SegmentMeter kind="usage" label="Open requests" total={5} filled={2} segment={{ width: 16, height: 6 }} gap={3} caption="2 of 5 open requests" captionPlacement="before" />
        <SegmentMeter label="Orders by stage" parts={[{ label: 'Completed', value: 12, tone: 'green' }, { label: 'Cancelled', value: 3, tone: 'muted' }]} />
      </>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
