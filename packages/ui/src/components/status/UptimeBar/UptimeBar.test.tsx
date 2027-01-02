// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import type React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { UptimeBar } from './UptimeBar'
import type { UptimeDay } from './UptimeBar.types'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

// jsdom has no PointerEvent: a MouseEvent with a pointerType carries the position to React's pointer handlers.
if (!('PointerEvent' in window)) {
  class TestPointerEvent extends MouseEvent {
    pointerType: string

    constructor(type: string, init: MouseEventInit & { pointerType?: string } = {}) {
      super(type, init)
      this.pointerType = init.pointerType ?? 'mouse'
    }
  }
  Object.defineProperty(window, 'PointerEvent', { value: TestPointerEvent, configurable: true })
}

const day = (n: number, extra: Partial<UptimeDay> = {}): UptimeDay => ({ date: `2027-01-${String(n).padStart(2, '0')}`, state: 'operational', measuredMinutes: 1440, uptimePercent: 100, ...extra })
const days: UptimeDay[] = [
  day(1),
  day(2, { state: 'degraded', uptimePercent: 99, degradedMinutes: 14 }),
  day(3, { state: 'down', uptimePercent: 95, downMinutes: 72, incidentIds: ['INC-7'] }),
  day(4, { state: 'maintenance', uptimePercent: 100, maintenanceMinutes: 30 }),
  day(5, { measuredMinutes: 0, uptimePercent: null }),
]
const wrap = (ui: React.ReactElement) => render(<MitumbaThemeProvider>{ui}</MitumbaThemeProvider>)
const cellsOf = (container: HTMLElement) => Array.from((container.querySelector('[role="group"]') as HTMLElement).children) as HTMLElement[]
const rgb = (value: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16)); return `rgb(${r}, ${g}, ${b})` }

describe('UptimeBar', () => {
  it('draws one cell per day, padded on the left with no-data cells', () => {
    const { container } = wrap(<UptimeBar days={days} count={8} label="Listings" />)
    const cells = cellsOf(container)
    expect(cells).toHaveLength(8)
    expect(cells.slice(0, 3).map((c) => c.dataset.state)).toEqual(['none', 'none', 'none'])
    expect(cells.slice(3).map((c) => c.dataset.state)).toEqual(['operational', 'degraded', 'down', 'maintenance', 'none'])
  })

  it('keeps the latest `count` days when there are more', () => {
    const { container } = wrap(<UptimeBar days={days} count={2} label="Listings" />)
    expect(cellsOf(container).map((c) => c.dataset.state)).toEqual(['maintenance', 'none'])
  })

  it('colours the cells from the tokens and gives a down day the dark outage colour on dark', () => {
    const { container } = wrap(<UptimeBar days={days} count={5} label="Listings" />)
    const bg = cellsOf(container).map((c) => getComputedStyle(c).backgroundColor)
    expect(bg).toEqual([tokens.colors.green, tokens.colors.warning, tokens.colors.error, tokens.colors.info, tokens.colors.border].map(rgb))
    cleanup()
    const dark = render(<ThemeProvider theme={createTheme({ palette: { mode: 'dark' } })}><UptimeBar days={days} count={5} label="Listings" /></ThemeProvider>)
    const darkBg = cellsOf(dark.container).map((c) => getComputedStyle(c).backgroundColor)
    expect(darkBg[2]).toBe(rgb(tokens.colors.statusBarBadDark))
    expect(darkBg[3]).toBe(rgb(tokens.colors.statusBarInfoDark))
  })

  it('is one tab stop whose label gives the uptime and the days with problems', () => {
    wrap(<UptimeBar days={days} count={5} label="Listings" />)
    const group = screen.getByRole('group')
    expect(group).toHaveAttribute('tabindex', '0')
    expect(group.getAttribute('aria-label')).toMatch(/^Listings, 98\.\d+% uptime over 4 days, 3 days with problems$/)
  })

  it('focus shows the last day, arrows move by one day, Home and End jump, Escape hides', () => {
    wrap(<UptimeBar days={days} count={5} label="Listings" />)
    const group = screen.getByRole('group')
    fireEvent.focus(group)
    const status = () => screen.getByRole('status').textContent
    expect(status()).toContain('5 Jan 2027: no data')
    fireEvent.keyDown(group, { key: 'ArrowLeft' })
    expect(status()).toContain('4 Jan 2027: Maintenance')
    fireEvent.keyDown(group, { key: 'ArrowLeft' })
    expect(status()).toContain('3 Jan 2027: Down')
    expect(status()).toContain('72 min down')
    expect(status()).toContain('INC-7')
    fireEvent.keyDown(group, { key: 'Home' })
    expect(status()).toContain('1 Jan 2027: Operational')
    fireEvent.keyDown(group, { key: 'End' })
    expect(status()).toContain('5 Jan 2027')
    fireEvent.keyDown(group, { key: 'Escape' })
    expect(status()).toBe('')
    expect(screen.queryByTestId('uptime-tooltip')).toBeNull()
  })

  it('finds the day under the pointer by position', () => {
    const { container } = wrap(<UptimeBar days={days} count={5} label="Listings" />)
    const group = screen.getByRole('group')
    group.getBoundingClientRect = () => ({ left: 0, right: 500, width: 500, top: 0, bottom: 30, height: 30, x: 0, y: 0, toJSON: () => ({}) })
    fireEvent.pointerMove(group, { clientX: 250, pointerType: 'mouse' })
    expect(screen.getByRole('status').textContent).toContain('3 Jan 2027')
    expect(cellsOf(container)[2]).toHaveStyle({ outline: `2px solid ${tokens.colors.textPrimary}` })
    fireEvent.pointerLeave(group, { pointerType: 'mouse' })
    expect(screen.getByRole('status').textContent).toBe('')
  })

  it('uses a custom renderDay for the tooltip and the live text', () => {
    wrap(<UptimeBar days={days} count={7} label="Listings" renderDay={(d, date) => `Siku ${date}: ${d?.state ?? 'hakuna'}`} />)
    const group = screen.getByRole('group')
    fireEvent.focus(group)
    expect(screen.getByRole('status').textContent).toBe('Siku 2027-01-05: operational')
    fireEvent.keyDown(group, { key: 'Home' })
    expect(screen.getByRole('status').textContent).toBe('Siku 2026-12-30: hakuna')
  })

  it('takes its label from describe', () => {
    wrap(<UptimeBar days={days} label="Orodha" describe={(s) => `${s.label}: ${s.problemDays} siku`} />)
    expect(screen.getByRole('group')).toHaveAttribute('aria-label', 'Orodha: 3 siku')
  })

  it('draws a skeleton of the same height while loading', () => {
    wrap(<UptimeBar days={[]} label="Listings" loading height="tall" />)
    const sk = screen.getByRole('status', { name: 'Listings' })
    expect(sk).toHaveAttribute('aria-busy', 'true')
    expect(getComputedStyle(sk).height).toBe('44px')
    expect(screen.queryByRole('group')).toBeNull()
  })

  it('has heights of 20, 30 and 44 px', () => {
    const heightOf = (height: 'short' | 'default' | 'tall') => {
      const { container, unmount } = wrap(<UptimeBar days={days} label="L" height={height} />)
      const h = getComputedStyle(container.querySelector('[role="group"]') as HTMLElement).height
      unmount()
      return h
    }
    expect([heightOf('short'), heightOf('default'), heightOf('tall')]).toEqual(['20px', '30px', '44px'])
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap(<UptimeBar days={days} label="Listings" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
