// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import * as ui from '../../../index'
import { HighlightBand, HighlightBandAction } from './HighlightBand'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const wrap = (el: React.ReactElement) => render(<MitumbaThemeProvider>{el}</MitumbaThemeProvider>)

const rgb = (hex: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number]
const lum = ([r, g, b]: number[]) => {
  const c = [r, g, b].map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
const contrast = (a: number[], b: number[]) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const positive = { tone: 'positive' as const, label: 'Next payout · Thursday', amount: 'KES 1,724', note: '3 orders · after the buyers’ 48 hours', chip: { icon: 'smartphone', text: '•••678' } }

describe('HighlightBand', () => {
  it('is a section named by its label, with the amount, note and chip', () => {
    wrap(<HighlightBand {...positive} />)
    const band = screen.getByRole('region', { name: 'Next payout · Thursday' })
    expect(band).toHaveStyle({ backgroundColor: colors.greenDark, color: colors.white, borderRadius: `${tokens.radius.cardLg}px`, overflow: 'hidden' })
    expect(screen.getByText('KES 1,724')).toHaveStyle({ fontSize: '36px', fontWeight: '800' })
    expect(screen.getByText('3 orders · after the buyers’ 48 hours')).toHaveStyle({ fontSize: '13px' })
    expect(screen.getByTestId('highlight-band-chip')).toHaveTextContent('•••678')
    expect(screen.getByTestId('highlight-band-chip')).toHaveStyle({ height: '34px', borderRadius: '17px' })
  })

  it('hides the decorative circle from assistive tech', () => {
    wrap(<HighlightBand {...positive} />)
    const circle = screen.getByTestId('highlight-band-circle')
    expect(circle).toHaveAttribute('aria-hidden', 'true')
    expect(circle).toHaveStyle({ width: '180px', height: '180px' })
  })

  it('keeps the label readable on the green: white at its opacity is at least 4.5:1', () => {
    wrap(<HighlightBand {...positive} />)
    const opacity = Number(getComputedStyle(screen.getByText('Next payout · Thursday')).opacity)
    expect(opacity).toBeGreaterThanOrEqual(0.85)
    const bg = rgb(colors.greenDark)
    const blended = [0, 1, 2].map((i) => Math.round(255 * opacity + bg[i] * (1 - opacity)))
    expect(contrast(blended, bg)).toBeGreaterThanOrEqual(4.5)
    expect(contrast([255, 255, 255], bg)).toBeGreaterThanOrEqual(5.2)
  })

  it('names the section by its amount when there is no label', () => {
    wrap(<HighlightBand tone="positive" amount="KES 900" />)
    expect(screen.getByRole('region', { name: 'KES 900' })).toBeInTheDocument()
  })

  it('shows the failed band as an alert with the title in words, the line and the action', () => {
    const onClick = vi.fn()
    wrap(
      <HighlightBand
        tone="failed"
        title="A payout of 1,724 didn’t go through"
        description="Check the number it was sent to."
        action={<HighlightBandAction onClick={onClick}>Check payout details</HighlightBandAction>}
      />,
    )
    const alert = screen.getByRole('alert')
    expect(alert).toHaveStyle({ backgroundColor: colors.errorLight, borderRadius: `${tokens.radius.cardLg}px` })
    expect(alert).toHaveTextContent('A payout of 1,724 didn’t go through')
    expect(alert.querySelector('[data-icon="error"]')).not.toBeNull()
    expect(screen.getByText('A payout of 1,724 didn’t go through')).toHaveStyle({ fontSize: '14.5px', fontWeight: '800', color: colors.textPrimary })
    const button = screen.getByRole('button', { name: 'Check payout details' })
    expect(button).toHaveStyle({ height: '38px', backgroundColor: colors.errorDark, color: colors.white })
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('makes the action a link when it has a destination', () => {
    wrap(<HighlightBand tone="failed" title="Failed" action={<HighlightBandAction href="/payouts/destinations">Check payout details</HighlightBandAction>} />)
    expect(screen.getByRole('link', { name: 'Check payout details' })).toHaveAttribute('href', '/payouts/destinations')
  })

  it('is not an alert when positive', () => {
    wrap(<HighlightBand {...positive} />)
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('is exported from the package entry', () => {
    expect(typeof (ui as Record<string, unknown>).HighlightBand).toBe('function')
    expect(typeof (ui as Record<string, unknown>).HighlightBandAction).toBe('function')
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap(
      <>
        <HighlightBand {...positive} />
        <HighlightBand tone="failed" title="A payout didn’t go through" description="Check the number." action={<HighlightBandAction onClick={() => {}}>Check payout details</HighlightBandAction>} />
      </>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})