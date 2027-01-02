// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { Shelf } from '.'
import type { ShelfProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const labels = { previous: 'Previous', next: 'Next' }
const cards = [1, 2, 3, 4].map((n) => <a key={n} href={`/p/${n}`}>Piece {n}</a>)
const show = (props: Partial<ShelfProps> = {}) => render(<MitumbaThemeProvider><Shelf title="Fresh today" labels={labels} {...props}>{cards}</Shelf></MitumbaThemeProvider>)

function sizeScroller(scrollLeft: number) {
  const el = screen.getByRole('group', { name: 'Fresh today' })
  Object.defineProperty(el, 'clientWidth', { configurable: true, value: 400 })
  Object.defineProperty(el, 'scrollWidth', { configurable: true, value: 1000 })
  Object.defineProperty(el, 'scrollLeft', { configurable: true, writable: true, value: scrollLeft })
  el.scrollBy = vi.fn() as unknown as typeof el.scrollBy
  fireEvent.scroll(el)
  return el
}

describe('Shelf', () => {
  it('is a region named by its title with the cards in the tab order', () => {
    show({ subtitle: 'New in the last day' })
    expect(screen.getByRole('region', { name: 'Fresh today' })).toBeInTheDocument()
    expect(screen.getByText('New in the last day')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Piece/ })).toHaveLength(4)
  })

  it('shows a See all link', () => {
    show({ seeAll: { label: 'See all', href: '/new' } })
    expect(screen.getByRole('link', { name: 'See all' })).toHaveAttribute('href', '/new')
  })

  it('disables Previous at the start and enables Next', () => {
    show()
    sizeScroller(0)
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled()
  })

  it('scrolls by one visible width and enables both arrows in the middle', () => {
    show()
    const el = sizeScroller(300)
    expect(screen.getByRole('button', { name: 'Previous' })).toBeEnabled()
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(el.scrollBy).toHaveBeenCalledWith({ left: 400, behavior: 'smooth' })
    fireEvent.click(screen.getByRole('button', { name: 'Previous' }))
    expect(el.scrollBy).toHaveBeenCalledWith({ left: -400, behavior: 'smooth' })
  })

  it('disables Next at the end', () => {
    show()
    sizeScroller(600)
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled()
  })

  it('scrolls the focused row with the arrow keys', () => {
    show()
    const el = sizeScroller(0)
    fireEvent.keyDown(el, { key: 'ArrowRight' })
    expect(el.scrollBy).toHaveBeenCalledWith({ left: 120 })
  })

  it('shows placeholders while loading, and no arrows', () => {
    render(<MitumbaThemeProvider><Shelf title="Fresh today" labels={labels} loading skeletonCount={3} /></MitumbaThemeProvider>)
    expect(screen.getAllByTestId('shelf-skeleton')).toHaveLength(3)
    expect(screen.queryByTestId('shelf-arrows')).toBeNull()
  })

  it('renders nothing when empty', () => {
    const { container } = render(<MitumbaThemeProvider><Shelf title="Fresh today" labels={labels} /></MitumbaThemeProvider>)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders a custom header between the heading and the cards', () => {
    show({ header: <div>Wanjiru Vintage · Follow</div> })
    expect(screen.getByText('Wanjiru Vintage · Follow')).toBeInTheDocument()
  })

  it('uses the given card width', () => {
    show({ cardWidth: 220 })
    expect(getComputedStyle(screen.getByRole('link', { name: 'Piece 1' }).parentElement as HTMLElement).width).toBe('220px')
  })

  it('showArrows={false} draws no arrows', () => {
    show({ showArrows: false })
    expect(screen.queryByTestId('shelf-arrows')).not.toBeInTheDocument()
  })

  it('draws the arrows by default', () => {
    show()
    expect(screen.getByTestId('shelf-arrows')).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = show({ seeAll: { label: 'See all', href: '/new' } })
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Shelf action and shop header', () => {
  it('draws a Clear action after See all that runs its handler', () => {
    const onClick = vi.fn()
    show({ seeAll: { label: 'See all', href: '/all' }, action: { label: 'Clear', onClick } })
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('makes the action a link when it has an href', () => {
    show({ action: { label: 'Clear', href: '/clear' } })
    expect(screen.getByRole('link', { name: 'Clear' })).toHaveAttribute('href', '/clear')
  })

  it('draws the shop initials and the line under the shop name, which still names the region', () => {
    show({ title: 'Wanjiru Vintage', subtitle: 'Nairobi · 4.9 (214)', shop: { initials: 'WV' }, seeAll: { label: 'Visit shop', href: '/s/wv' } })
    expect(screen.getByTestId('shelf-shop-initials')).toHaveTextContent('WV')
    expect(screen.getByRole('heading', { level: 2, name: 'Wanjiru Vintage' })).toBeInTheDocument()
    expect(screen.getByText('Nairobi · 4.9 (214)')).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Wanjiru Vintage' })).toBeInTheDocument()
  })

  it('draws no action and no initials by default', () => {
    show()
    expect(screen.queryByTestId('shelf-shop-initials')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument()
  })

  it('takes a CSS card width and a gap', () => {
    show({ cardWidth: 'calc((100% - 60px) / 6)', gap: 12 })
    expect(screen.getByRole('group', { name: 'Fresh today' })).toHaveStyle({ gap: '12px' })
  })
})
