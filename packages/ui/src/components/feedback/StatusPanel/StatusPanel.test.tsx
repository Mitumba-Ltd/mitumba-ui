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

/** Answers `(min-width:Npx)` queries for a viewport of `width`. */
function viewport(width: number) {
  window.matchMedia = ((query: string) => {
    const min = /min-width:\s*([\d.]+)px/.exec(query)
    const max = /max-width:\s*([\d.]+)px/.exec(query)
    let matches = true
    if (min) matches = width >= Number(min[1])
    if (max) matches = matches && width <= Number(max[1])
    return { matches, media: query, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false }
  }) as unknown as typeof window.matchMedia
}

describe('StatusPanel actionsLayout', () => {
  const actions = (
    <>
      <button type="button">Go to your shop</button>
      <a href="#bales">How to sell bales too</a>
    </>
  )
  const box = (container: HTMLElement) => container.querySelector('[data-actions-layout]') as HTMLElement

  it('keeps the full-width column by default and for stack, at any width', () => {
    viewport(1280)
    const { container, unmount } = render(ui({ actions }))
    expect(box(container)).toHaveAttribute('data-actions-layout', 'stack')
    expect(box(container)).toHaveStyle({ flexDirection: 'column', gap: '12px', alignItems: 'stretch' })
    unmount()
    const again = render(ui({ actions, actionsLayout: 'stack' }))
    expect(box(again.container)).toHaveStyle({ flexDirection: 'column', gap: '12px' })
  })

  it.each([600, 1280])('puts inline actions in a centred row with gap lgPlus at %i px', (width) => {
    viewport(width)
    const { container } = render(ui({ actions, actionsLayout: 'inline' }))
    expect(box(container)).toHaveAttribute('data-actions-layout', 'row')
    expect(box(container)).toHaveStyle({ flexDirection: 'row', gap: '18px', alignItems: 'center', justifyContent: 'center' })
  })

  it('falls back to the button full width with the link centred under it under 600 px', () => {
    viewport(599)
    const { container } = render(ui({ actions, actionsLayout: 'inline' }))
    expect(box(container)).toHaveAttribute('data-actions-layout', 'inline-stacked')
    expect(box(container)).toHaveStyle({ flexDirection: 'column', gap: '16px', alignItems: 'stretch' })
  })

  it('keeps the DOM order of the actions', () => {
    viewport(1280)
    render(ui({ actions, actionsLayout: 'inline' }))
    const [first, second] = [screen.getByRole('button', { name: 'Go to your shop' }), screen.getByRole('link', { name: 'How to sell bales too' })]
    expect(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})
