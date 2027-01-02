// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { BrandIndex } from '.'
import type { BrandIndexProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const props: BrandIndexProps = {
  current: { name: 'Levi\u2019s', countLabel: '118 pieces' },
  letters: [
    { letter: 'A', brands: [{ name: 'Adidas', href: '/brand/adidas', countLabel: '60' }, { name: 'Asos', href: '/brand/asos' }] },
    { letter: 'B', brands: [] },
    { letter: 'L', brands: [{ name: 'Levi\u2019s', href: '/brand/levis' }] },
  ],
  labels: { title: 'Brands', all: 'All brands', jump: 'Jump to a letter' },
}
const show = (extra: Partial<BrandIndexProps> = {}) => render(<MitumbaThemeProvider><BrandIndex {...props} {...extra} /></MitumbaThemeProvider>)

describe('BrandIndex', () => {
  it('shows the current brand as the h1 with its count', () => {
    show()
    expect(screen.getByRole('heading', { level: 1, name: 'Levi\u2019s' })).toBeInTheDocument()
    expect(screen.getByText('118 pieces')).toBeInTheDocument()
  })

  it('has a jump bar nav with a link for each letter that has brands, and a disabled one for an empty letter', () => {
    show()
    const nav = screen.getByRole('navigation', { name: 'Jump to a letter' })
    expect(within(nav).getAllByRole('link')).toHaveLength(2)
    expect(within(nav).getByText('B')).toHaveAttribute('aria-disabled', 'true')
  })

  it('has a heading and the brand links per letter, and none for an empty letter', () => {
    show()
    expect(screen.getByRole('heading', { level: 2, name: 'A' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 2, name: 'B' })).toBeNull()
    expect(screen.getByRole('link', { name: /Adidas/ })).toHaveAttribute('href', '/brand/adidas')
  })

  it('points each jump link at its section and reports the letter', () => {
    const onLetter = vi.fn()
    show({ onLetter, activeLetter: 'L' })
    const link = within(screen.getByRole('navigation')).getByRole('link', { name: 'A' })
    const target = link.getAttribute('href')?.slice(1) as string
    expect(document.getElementById(target)).toBeInTheDocument()
    fireEvent.click(link)
    expect(onLetter).toHaveBeenCalledWith('A')
    expect(within(screen.getByRole('navigation')).getByRole('link', { name: 'L' })).toHaveAttribute('aria-current', 'true')
  })

  it('shows a skeleton while loading', () => {
    show({ loading: true })
    expect(screen.getByTestId('brand-skeleton')).toBeInTheDocument()
    expect(screen.queryByRole('navigation')).toBeNull()
  })

  it('works without a current brand', () => {
    show({ current: undefined })
    expect(screen.queryByRole('heading', { level: 1 })).toBeNull()
  })

  it('draws one grid with letter dividers for layout grid and sections for layout letters', () => {
    const { unmount } = show({ layout: 'grid' })
    expect(screen.getByTestId('brand-grid')).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2)
    unmount()
    show({ layout: 'letters' })
    expect(screen.queryByTestId('brand-grid')).toBeNull()
    expect(screen.getAllByRole('region')).toHaveLength(2 + 1)
  })

  it('defaults to the grid on a phone, lets the toggle change the view and remembers it on the device', () => {
    window.localStorage.clear()
    const onLayoutChange = vi.fn()
    const { unmount } = show({ onLayoutChange })
    expect(screen.getByTestId('brand-grid')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('radio', { name: 'A to Z' }))
    expect(screen.queryByTestId('brand-grid')).toBeNull()
    expect(onLayoutChange).toHaveBeenCalledWith('letters')
    expect(window.localStorage.getItem('mitumba:brand-index-layout')).toBe('letters')
    unmount()
    show()
    expect(screen.queryByTestId('brand-grid')).toBeNull()
    window.localStorage.clear()
  })

  it('hides the toggle when asked', () => {
    show({ showViewToggle: false })
    expect(screen.queryByRole('radiogroup')).toBeNull()
  })

  it('moves between the letters with the arrow keys, Home and End', () => {
    show()
    const nav = screen.getByRole('navigation', { name: 'Jump to a letter' })
    const [a, l] = within(nav).getAllByRole('link')
    a.focus()
    fireEvent.keyDown(a, { key: 'ArrowRight' })
    expect(l).toHaveFocus()
    fireEvent.keyDown(l, { key: 'ArrowRight' })
    expect(a).toHaveFocus()
    fireEvent.keyDown(a, { key: 'End' })
    expect(l).toHaveFocus()
    fireEvent.keyDown(l, { key: 'Home' })
    expect(a).toHaveFocus()
  })

  it('has no axe violations', async () => {
    const { container } = show()
    expect(await axe(container)).toHaveNoViolations()
  })
})
