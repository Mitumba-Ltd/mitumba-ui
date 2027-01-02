// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import type React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { StatusBanner } from './StatusBanner'
import type { StatusBannerState } from './StatusBanner.types'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const wrap = (ui: React.ReactElement) => render(<MitumbaThemeProvider>{ui}</MitumbaThemeProvider>)
function hex(value: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16))
  return `rgb(${r}, ${g}, ${b})`
}
const edge = (el: HTMLElement) => getComputedStyle(el).borderLeftColor

describe('StatusBanner', () => {
  it('draws the headline as an h1 by default, focusable but not a tab stop, with detail and meta', () => {
    wrap(<StatusBanner state="operational" title="All systems operational" description="Everything works." meta="Updated 2 Jan 2027, 13:49 EAT" />)
    const h = screen.getByRole('heading', { level: 1, name: 'All systems operational' })
    expect(h).toHaveAttribute('tabindex', '-1')
    expect(screen.getByText('Everything works.')).toBeInTheDocument()
    expect(screen.getByText('Updated 2 Jan 2027, 13:49 EAT')).toBeInTheDocument()
  })

  it('takes a heading level of 2 or 3', () => {
    wrap(<StatusBanner state="degraded" title="Some problems" headingLevel={2} />)
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
  })

  it('is a polite live region with a 6 px left border', () => {
    const { container } = wrap(<StatusBanner state="outage" title="Outage" />)
    const banner = container.querySelector('section') as HTMLElement
    expect(banner).toHaveAttribute('aria-live', 'polite')
    expect(getComputedStyle(banner).borderLeftWidth).toBe('6px')
  })

  it('sets the tone from the state: success, warning, error and muted', () => {
    const colourOf = (state: StatusBannerState) => {
      const { container, unmount } = wrap(<StatusBanner state={state} title="x" />)
      const c = edge(container.querySelector('section') as HTMLElement)
      unmount()
      return c
    }
    expect(colourOf('operational')).toBe(colourOf('maintenance'))
    expect(colourOf('degraded')).not.toBe(colourOf('operational'))
    expect(colourOf('outage')).not.toBe(colourOf('degraded'))
    expect(colourOf('stale')).toBe(colourOf('failed'))
    expect(colourOf('stale')).not.toBe(colourOf('operational'))
  })

  it('shows the matching icon for each state', () => {
    const icon = (state: StatusBannerState) => {
      const { container, unmount } = wrap(<StatusBanner state={state} title="x" />)
      const name = container.querySelector('[data-icon]')?.getAttribute('data-icon')
      unmount()
      return name
    }
    expect([icon('operational'), icon('degraded'), icon('outage'), icon('stale'), icon('failed'), icon('loading')]).toEqual(['check_circle', 'error', 'cancel', 'schedule', 'error', 'progress_activity'])
  })

  it('marks loading as busy', () => {
    const { container } = wrap(<StatusBanner state="loading" title="Loading" />)
    expect(container.querySelector('section')).toHaveAttribute('aria-busy', 'true')
  })

  it('offers the action, for example Try again', () => {
    const onClick = vi.fn()
    wrap(<StatusBanner state="failed" title="Could not load" action={{ label: 'Try again', onClick }} />)
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('uses the dark status colours in the dark theme', () => {
    const { container } = render(<ThemeProvider theme={createTheme({ palette: { mode: 'dark' } })}><StatusBanner state="outage" title="Outage" /></ThemeProvider>)
    expect(edge(container.querySelector('section') as HTMLElement)).toBe(hex(tokens.colors.statusBadDark))
  })

  it('has no accessibility violations in any state', async () => {
    const states: StatusBannerState[] = ['operational', 'degraded', 'outage', 'maintenance', 'stale', 'loading', 'failed']
    const { container } = wrap(<div>{states.map((s) => <StatusBanner key={s} state={s} title={`Title ${s}`} description="Detail" headingLevel={2} />)}</div>)
    expect(await axe(container)).toHaveNoViolations()
  })
})
