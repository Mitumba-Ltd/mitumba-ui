// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import type React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { ResponseGraph } from './ResponseGraph'
import type { ResponseSeries } from './ResponseGraph.types'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const pts = (values: number[]) => values.map((value, i) => ({ t: new Date(Date.UTC(2027, 0, 2, 0, i * 5)).toISOString(), value }))
const median: ResponseSeries = { label: 'Median', tone: 'primary', points: pts([120, 330, 540]) }
const slow: ResponseSeries = { label: 'Slowest 5%', tone: 'warning', points: pts([300, 900, 700]) }
const props = { formatTime: (iso: string) => `at ${iso.slice(11, 16)}`, formatValue: (ms: number) => `${ms} ms`, emptyText: 'No data yet' }
const wrap = (ui: React.ReactElement) => render(<MitumbaThemeProvider>{ui}</MitumbaThemeProvider>)
const rgb = (value: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16)); return `rgb(${r}, ${g}, ${b})` }

describe('ResponseGraph', () => {
  it('builds the text alternative from the series when ariaLabel is omitted', () => {
    wrap(<ResponseGraph series={[median]} {...props} />)
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', 'Median: 330 ms; 120 ms to 540 ms')
  })

  it('uses ariaLabel when given', () => {
    wrap(<ResponseGraph series={[median]} ariaLabel="Listings response time" {...props} />)
    expect(screen.getByRole('img', { name: 'Listings response time' })).toBeInTheDocument()
  })

  it('draws a line per series, the legend by text, the largest value and the first and last time', () => {
    const { container } = wrap(<ResponseGraph series={[median, slow]} {...props} />)
    expect(container.querySelectorAll('path')).toHaveLength(2)
    expect(screen.getByText('Median')).toBeInTheDocument()
    expect(screen.getByText('Slowest 5%')).toBeInTheDocument()
    expect(screen.getByText('900 ms')).toBeInTheDocument()
    expect(screen.getByText('at 00:00')).toBeInTheDocument()
    expect(screen.getByText('at 00:10')).toBeInTheDocument()
  })

  it('draws the lines 2 px wide with a non-scaling stroke, green for primary and orange for warning', () => {
    const { container } = wrap(<ResponseGraph series={[median, slow]} {...props} />)
    const [a, b] = Array.from(container.querySelectorAll('path'))
    expect(a).toHaveAttribute('stroke-width', '2')
    expect(a).toHaveAttribute('vector-effect', 'non-scaling-stroke')
    expect(a).toHaveAttribute('stroke', tokens.colors.successDark)
    expect(b).toHaveAttribute('stroke', tokens.colors.warningText)
  })

  it('starts the y axis at 0 and tops it at 110% of the largest value', () => {
    const { container } = wrap(<ResponseGraph series={[{ label: 'M', tone: 'primary', points: pts([0, 100]) }]} {...props} />)
    const d = (container.querySelector('path') as SVGPathElement).getAttribute('d') as string
    // 0 ms sits on the bottom (150), 100 ms at 150 - 100/110*150
    expect(d).toMatch(/^M0\.0 150\.0L600\.0 13\.6$/)
  })

  it('has three grid lines and a plot height that follows `height`', () => {
    const { container } = wrap(<ResponseGraph series={[median]} height={200} {...props} />)
    expect(container.querySelectorAll('line')).toHaveLength(3)
    expect(getComputedStyle(screen.getByRole('img')).height).toBe('200px')
  })

  it('shows emptyText with fewer than 2 points', () => {
    wrap(<ResponseGraph series={[{ label: 'M', tone: 'primary', points: pts([10]) }]} {...props} />)
    expect(screen.getByText('No data yet')).toBeInTheDocument()
    expect(screen.queryByRole('img')).toBeNull()
  })

  it('uses the dark status colours in the dark theme', () => {
    const { container } = render(<ThemeProvider theme={createTheme({ palette: { mode: 'dark' } })}><ResponseGraph series={[median, slow]} {...props} /></ThemeProvider>)
    const [a, b] = Array.from(container.querySelectorAll('path'))
    expect(a).toHaveAttribute('stroke', tokens.colors.statusOkDark)
    expect(b).toHaveAttribute('stroke', tokens.colors.statusWarnDark)
    expect(getComputedStyle(screen.getByRole('img')).backgroundColor).toBe(rgb(tokens.colors.sunkenDark))
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap(<ResponseGraph series={[median, slow]} {...props} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
