// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import * as ui from '../../../index'
import { SwipeRow } from './SwipeRow'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
const { colors } = tokens

const SLIDE = 300
const GAP = 12
const BLEED = 14

beforeEach(() => {
  // jsdom has no layout: place each slide by its position, and run frames at once.
  Object.defineProperty(HTMLElement.prototype, 'offsetLeft', {
    configurable: true,
    get() {
      const i = (this as HTMLElement).getAttribute('data-swipe-index')
      return i === null ? 0 : BLEED + Number(i) * (SLIDE + GAP)
    },
  })
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    cb(0)
    return 1
  })
  vi.stubGlobal('cancelAnimationFrame', () => {})
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const cards = (n: number) => Array.from({ length: n }, (_, i) => <div key={`c${String(i)}`}>Card {i + 1}</div>)

function mark() {
  document.querySelectorAll('[data-swipe-slide]').forEach((el, i) => el.setAttribute('data-swipe-index', String(i)))
}

function Harness({ n = 3, onIndexChange }: { n?: number; onIndexChange?: (i: number) => void }) {
  return (
    <MitumbaThemeProvider>
      <SwipeRow label="Quotes" onIndexChange={onIndexChange}>
        {cards(n)}
      </SwipeRow>
    </MitumbaThemeProvider>
  )
}

describe('SwipeRow', () => {
  it('is a carousel region with a named group per card', () => {
    render(<Harness />)
    const region = screen.getByRole('region', { name: 'Quotes' })
    expect(region).toHaveAttribute('aria-roledescription', 'carousel')
    const groups = screen.getAllByRole('group', { name: /of 3$/ })
    expect(groups.map((g) => g.getAttribute('aria-label'))).toEqual(['1 of 3', '2 of 3', '3 of 3'])
    groups.forEach((g) => expect(g).toHaveAttribute('aria-roledescription', 'slide'))
  })

  it('snaps card by card with no scrollbar drawn, and is focusable', () => {
    render(<Harness />)
    const track = screen.getByTestId('swipe-track')
    expect(track).toHaveStyle({ overflowX: 'auto', scrollSnapType: 'x mandatory', gap: '12px', padding: '0px 14px', margin: '0px -14px' })
    expect(track).toHaveAttribute('tabindex', '0')
    const first = screen.getAllByRole('group', { name: '1 of 3' })[0]
    expect(first).toHaveStyle({ width: '300px', scrollSnapAlign: 'start' })
  })

  it('takes an item width, a gap and a bleed', () => {
    render(
      <MitumbaThemeProvider>
        <SwipeRow label="Metrics" itemWidth={130} gap={8} bleed={16}>
          {cards(5)}
        </SwipeRow>
      </MitumbaThemeProvider>,
    )
    expect(screen.getByTestId('swipe-track')).toHaveStyle({ gap: '8px', padding: '0px 16px', margin: '0px -16px' })
    expect(screen.getAllByRole('group', { name: '2 of 5' })[0]).toHaveStyle({ width: '130px' })
  })

  it('draws dots with the active one 18 by 6 in green, the others 6 by 6 in border colour', () => {
    render(<Harness />)
    const dots = screen.getAllByTestId('swipe-dot')
    expect(dots).toHaveLength(3)
    expect(dots[0]).toHaveStyle({ width: '18px', height: '6px', backgroundColor: colors.green })
    expect(dots[1]).toHaveStyle({ width: '6px', height: '6px', backgroundColor: colors.border })
    expect(screen.getByRole('button', { name: 'Show card 2' })).toBeInTheDocument()
  })

  it('draws no dots and no snapping for one card', () => {
    render(<Harness n={1} />)
    expect(screen.queryAllByTestId('swipe-dot')).toHaveLength(0)
    expect(screen.getByTestId('swipe-track')).toHaveStyle({ scrollSnapType: 'none' })
  })

  it('scrolls to a card when its dot is pressed, and the dot follows', () => {
    const onIndexChange = vi.fn()
    render(<Harness onIndexChange={onIndexChange} />)
    mark()
    const track = screen.getByTestId('swipe-track')
    const scrollTo = vi.fn()
    ;(track as unknown as { scrollTo: typeof scrollTo }).scrollTo = scrollTo
    fireEvent.click(screen.getByRole('button', { name: 'Show card 3' }))
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ left: 2 * (SLIDE + GAP) }))
    expect(onIndexChange).toHaveBeenCalledWith(2)
    expect(screen.getByRole('button', { name: 'Show card 3' })).toHaveAttribute('aria-current', 'true')
  })

  it('moves the active dot as the row scrolls', () => {
    const onIndexChange = vi.fn()
    render(<Harness onIndexChange={onIndexChange} />)
    mark()
    const track = screen.getByTestId('swipe-track')
    track.scrollLeft = SLIDE + GAP + 10
    fireEvent.scroll(track)
    expect(onIndexChange).toHaveBeenLastCalledWith(1)
    expect(screen.getByRole('button', { name: 'Show card 2' })).toHaveAttribute('aria-current', 'true')
  })

  it('moves a card with the arrow keys when the row has focus', () => {
    const onIndexChange = vi.fn()
    render(<Harness onIndexChange={onIndexChange} />)
    mark()
    const track = screen.getByTestId('swipe-track')
    track.focus()
    fireEvent.keyDown(track, { key: 'ArrowRight' })
    expect(onIndexChange).toHaveBeenLastCalledWith(1)
    fireEvent.keyDown(track, { key: 'ArrowRight' })
    fireEvent.keyDown(track, { key: 'ArrowRight' })
    expect(onIndexChange).toHaveBeenLastCalledWith(2)
    fireEvent.keyDown(track, { key: 'ArrowLeft' })
    expect(onIndexChange).toHaveBeenLastCalledWith(1)
  })

  it('leaves the arrow keys alone inside a card', () => {
    const onIndexChange = vi.fn()
    render(
      <MitumbaThemeProvider>
        <SwipeRow label="Quotes" onIndexChange={onIndexChange}>
          <input aria-label="Amount" />
          <div>Two</div>
        </SwipeRow>
      </MitumbaThemeProvider>,
    )
    fireEvent.keyDown(screen.getByLabelText('Amount'), { key: 'ArrowRight' })
    expect(onIndexChange).not.toHaveBeenCalled()
  })

  it('announces the position politely after a move, not on first render', () => {
    render(<Harness />)
    mark()
    const status = screen.getByRole('status')
    expect(status).toHaveTextContent('')
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Show card 2' }))
    })
    expect(status).toHaveTextContent('2 of 3')
  })

  it('follows a controlled position and scrolls when it changes', () => {
    function Controlled() {
      const [i, setI] = useState(0)
      return (
        <MitumbaThemeProvider>
          <SwipeRow label="Quotes" index={i} onIndexChange={setI}>
            {cards(3)}
          </SwipeRow>
          <button type="button" onClick={() => setI(2)}>
            Go to the last
          </button>
        </MitumbaThemeProvider>
      )
    }
    render(<Controlled />)
    mark()
    const track = screen.getByTestId('swipe-track')
    const scrollTo = vi.fn()
    ;(track as unknown as { scrollTo: typeof scrollTo }).scrollTo = scrollTo
    fireEvent.click(screen.getByRole('button', { name: 'Go to the last' }))
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ left: 2 * (SLIDE + GAP) }))
    expect(screen.getByRole('button', { name: 'Show card 3' })).toHaveAttribute('aria-current', 'true')
  })

  it('jumps instead of animating under reduced motion', () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('reduce'), media: q, addEventListener: () => {}, removeEventListener: () => {}, addListener: () => {}, removeListener: () => {} }))
    render(<Harness />)
    mark()
    const track = screen.getByTestId('swipe-track')
    const scrollTo = vi.fn()
    ;(track as unknown as { scrollTo: typeof scrollTo }).scrollTo = scrollTo
    fireEvent.click(screen.getByRole('button', { name: 'Show card 2' }))
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'auto' }))
  })

  it('is exported from the package entry', () => {
    expect(typeof (ui as Record<string, unknown>).SwipeRow).toBe('function')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Harness />)
    expect(await axe(container)).toHaveNoViolations()
  })
})