// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { StatusPanel } from './StatusPanel'
import type { StatusPanelProps } from './StatusPanel.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

function ui(props: Partial<StatusPanelProps> = {}) {
  return (
    <MitumbaThemeProvider>
      {/* eslint-disable-next-line react/jsx-props-no-spreading */}
      <StatusPanel title="Your payouts are ready" description="Payouts can go out." {...props} />
    </MitumbaThemeProvider>
  )
}

describe('StatusPanel', () => {
  it('is a polite status by default and an alert on request', () => {
    const { unmount } = render(ui())
    const status = screen.getByRole('status')
    expect(status).toHaveAttribute('aria-live', 'polite')
    unmount()
    render(ui({ role: 'alert' }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('renders the title as an h2 by default and as the given level', () => {
    const { unmount } = render(ui())
    expect(screen.getByRole('heading', { level: 2, name: 'Your payouts are ready' })).toBeInTheDocument()
    unmount()
    render(ui({ titleLevel: 1 }))
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('moves focus to the title when it appears', () => {
    render(ui())
    expect(screen.getByRole('heading', { name: 'Your payouts are ready' })).toHaveFocus()
  })

  it('shows the description and the actions in a column', () => {
    render(ui({ actions: <button type="button">Continue</button> }))
    expect(screen.getByText('Payouts can go out.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Continue' })).toBeInTheDocument()
  })

  it.each([
    ['done', 'rgb(234, 245, 236)', 'rgb(44, 122, 62)'],
    ['info', 'rgb(232, 244, 253)', 'rgb(27, 79, 114)'],
    ['warn', 'rgb(254, 243, 226)', 'rgb(160, 74, 6)'],
    ['error', 'rgb(252, 236, 235)', 'rgb(165, 39, 20)'],
    ['earth', 'rgb(245, 237, 229)', 'rgb(125, 74, 36)'],
  ] as const)('tints the %s circle', (tone, bg, fg) => {
    const { container } = render(ui({ icon: 'verified', tone }))
    const circle = container.querySelector('[data-shape="circle"]') as HTMLElement
    expect(getComputedStyle(circle).backgroundColor).toBe(bg)
    expect(getComputedStyle(circle).color).toBe(fg)
    expect(getComputedStyle(circle).borderRadius).toBe('9999px')
  })

  it('sizes the circle at 68 px with a glyph at 52% of it', () => {
    const { container } = render(ui({ icon: 'verified', iconSize: 68 }))
    const circle = container.querySelector('[data-shape="circle"]') as HTMLElement
    expect(circle).toHaveStyle({ width: '68px', height: '68px' })
    expect(container.querySelector('[data-icon="verified"]')).toHaveStyle({ fontSize: '35px' })
  })

  it('draws a 64 px rounded square with radius cardLg', () => {
    const { container } = render(ui({ icon: 'wifi_off', shape: 'rounded', tone: 'error' }))
    const square = container.querySelector('[data-shape="rounded"]') as HTMLElement
    expect(square).toHaveStyle({ width: '64px', height: '64px', borderRadius: '20px' })
  })

  it('draws a spinner at 55% of the circle and hides it from assistive tech', () => {
    const { container } = render(ui({ icon: 'spinner', tone: 'done', iconSize: 68 }))
    const ring = screen.getByTestId('status-spinner')
    expect(ring).toHaveStyle({ width: '37px', height: '37px' })
    expect(ring).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('[data-shape="circle"]')).toHaveAttribute('aria-hidden', 'true')
  })

  it('draws the spinner alone at 44 px with shape="none"', () => {
    const { container } = render(ui({ icon: 'spinner', shape: 'none' }))
    const ring = screen.getByTestId('status-spinner')
    expect(ring).toHaveStyle({ width: '44px', height: '44px' })
    const mark = container.querySelector('[data-shape="none"]')
    expect(mark).toHaveAttribute('aria-hidden', 'true')
    expect(mark).not.toHaveStyle({ borderRadius: '50%' })
    expect(container.querySelector('[data-shape="circle"]')).toBeNull()
  })

  it('takes iconSize for the bare spinner', () => {
    render(ui({ icon: 'spinner', shape: 'none', iconSize: 48 }))
    expect(screen.getByTestId('status-spinner')).toHaveStyle({ width: '48px', height: '48px' })
  })

  it('has no axe violations', async () => {
    const { container } = render(ui({ icon: 'verified', tone: 'done', actions: <button type="button">Continue</button> }))
    expect(await axe(container)).toHaveNoViolations()
  })
})
