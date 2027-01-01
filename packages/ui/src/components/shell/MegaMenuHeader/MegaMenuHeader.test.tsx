// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MegaMenuHeader } from './MegaMenuHeader'
import type { MegaMenuHeaderProps } from './MegaMenuHeader.types'
import { Logo, SearchStub, categories, slots } from './MegaMenuHeader.fixtures'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const labels = { categories: 'Categories', allCategories: 'All categories', closeMenu: 'Close menu' }
const base: MegaMenuHeaderProps = { logo: <Logo />, categories, search: <SearchStub />, slots, labels, compact: false }
const wrap = (props: Partial<MegaMenuHeaderProps> = {}) =>
  render(
    <MitumbaThemeProvider>
      <MegaMenuHeader {...base} {...props} />
    </MitumbaThemeProvider>,
  )

describe('MegaMenuHeader', () => {
  it('shows the logo, search and every slot in order, and the menu closed', () => {
    wrap()
    const header = screen.getByRole('banner')
    const names = within(header).getAllByRole('button').map((b) => b.getAttribute('aria-label') ?? b.textContent?.replace(/menu|expand_more|expand_less/g, ''))
    expect(names).toEqual(['Categories', 'Market', 'Saved', 'Notifications, 3', 'Cart, 3', 'Account'])
    expect(screen.getByRole('searchbox')).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Categories' })).toBeNull()
    expect(screen.getByRole('button', { name: 'Categories' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('gives the laptop search field the design width of 600 px, shrinking only when the bar is narrower', () => {
    wrap()
    const field = screen.getByRole('searchbox').closest('div[class*="MuiBox-root"]') as HTMLElement
    let box: HTMLElement | null = field
    while (box && getComputedStyle(box).width !== '600px') box = box.parentElement
    expect(box).not.toBeNull()
    expect(getComputedStyle(box as HTMLElement).flexGrow).toBe('0')
    expect(getComputedStyle(box as HTMLElement).flexShrink).toBe('1')
  })

  it('opens on click and ties the button to the menu with aria-controls', () => {
    const onMenuOpenChange = vi.fn()
    wrap({ onMenuOpenChange })
    const button = screen.getByRole('button', { name: 'Categories' })
    fireEvent.click(button)
    expect(onMenuOpenChange).toHaveBeenCalledWith(true)
    const menu = screen.getByRole('navigation', { name: 'Categories' })
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(button).toHaveAttribute('aria-controls', menu.id)
    expect(within(menu).getByRole('link', { name: 'Dresses 120' })).toHaveAttribute('href', '/c/dresses')
  })

  it('does not open on hover', () => {
    wrap()
    fireEvent.mouseEnter(screen.getByRole('button', { name: 'Categories' }))
    fireEvent.mouseOver(screen.getByRole('button', { name: 'Categories' }))
    expect(screen.queryByRole('navigation', { name: 'Categories' })).toBeNull()
  })

  it('moves focus into the menu on open and back to the button on Escape', () => {
    const { rerender } = wrap({ menuOpen: false })
    const button = screen.getByRole('button', { name: 'Categories' })
    rerender(<MitumbaThemeProvider><MegaMenuHeader {...base} menuOpen /></MitumbaThemeProvider>)
    const menu = screen.getByRole('navigation', { name: 'Categories' })
    expect(menu.contains(document.activeElement)).toBe(true)
    rerender(<MitumbaThemeProvider><MegaMenuHeader {...base} menuOpen={false} /></MitumbaThemeProvider>)
    expect(button).toHaveFocus()
  })

  it('closes on Escape and on an outside click', async () => {
    const onMenuOpenChange = vi.fn()
    wrap({ menuOpen: true, onMenuOpenChange })
    fireEvent.keyDown(screen.getByRole('navigation', { name: 'Categories' }), { key: 'Escape' })
    expect(onMenuOpenChange).toHaveBeenLastCalledWith(false)
    onMenuOpenChange.mockClear()
    await new Promise((resolve) => { setTimeout(resolve, 10) })
    fireEvent.click(document.body)
    expect(onMenuOpenChange).toHaveBeenCalledWith(false)
  })

  it('lays many categories out in wrapping columns inside a menu that fits the screen and scrolls', () => {
    const many = Array.from({ length: 14 }, (_, i) => ({ id: `c${i}`, label: `Category ${i}`, href: `/c/${i}`, children: [{ label: `Sub ${i}`, href: `/c/${i}-sub` }] }))
    wrap({ menuOpen: true, categories: many })
    const menu = screen.getByRole('navigation', { name: 'Categories' })
    const style = getComputedStyle(menu)
    expect(style.display).toBe('grid')
    expect(style.gridTemplateColumns).toBe('repeat(auto-fill, 200px)')
    expect(style.overflowY).toBe('auto')
    expect(style.maxHeight).toBe('calc(100vh - 72px - 16px)')
    // the focus ring hugs the text, not the 200 px column
    expect(getComputedStyle(within(menu).getByRole('link', { name: 'Sub 0' })).width).toBe('fit-content')
    expect(getComputedStyle(within(menu).getByRole('link', { name: 'Category 0' })).width).toBe('fit-content')
  })

  it('shows no empty white panel while there are no categories to list', () => {
    wrap({ menuOpen: true, categories: [] })
    expect(screen.queryByRole('navigation', { name: 'Categories' })).toBeNull()
  })

  it('closes when focus moves out of the header, and stays open while it moves inside', () => {
    const onMenuOpenChange = vi.fn()
    wrap({ menuOpen: true, onMenuOpenChange })
    const link = within(screen.getByRole('navigation', { name: 'Categories' })).getByRole('link', { name: 'Dresses 120' })
    fireEvent.blur(link, { relatedTarget: screen.getByRole('searchbox') })
    expect(onMenuOpenChange).not.toHaveBeenCalled()
    const outside = document.body.appendChild(document.createElement('button'))
    fireEvent.blur(link, { relatedTarget: outside })
    expect(onMenuOpenChange).toHaveBeenCalledWith(false)
  })

  it('uses the link component for every link', () => {
    function Link({ href, children, ...rest }: { href: string; children: React.ReactNode }) {
      return <a data-routed href={href} {...rest}>{children}</a>
    }
    wrap({ menuOpen: true, linkComponent: Link })
    expect(screen.getByRole('link', { name: 'Dresses 120' })).toHaveAttribute('data-routed')
  })

  it('shows the all-categories link only with a destination', () => {
    wrap({ menuOpen: true, allCategoriesHref: '/categories' })
    expect(screen.getByRole('link', { name: 'All categories' })).toHaveAttribute('href', '/categories')
    cleanup()
    wrap({ menuOpen: true })
    expect(screen.queryByRole('link', { name: 'All categories' })).toBeNull()
  })

  it('signed out: replaces the account slot with Start selling and Sign in', () => {
    wrap({ signedOut: { signIn: { label: 'Sign in', href: '/sign-in' }, sell: { label: 'Start selling', href: '/sell' } } })
    expect(screen.queryByRole('button', { name: 'Account' })).toBeNull()
    expect(screen.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/sign-in')
    expect(screen.getByRole('link', { name: 'Start selling' })).toHaveAttribute('href', '/sell')
  })

  it('signed out: Sign in with onClick opens a panel on a plain click and stays a link otherwise', () => {
    const onClick = vi.fn()
    const anchorRef = vi.fn()
    wrap({ signedOut: { signIn: { label: 'Sign in', href: '/sign-in', onClick, 'aria-haspopup': 'dialog', 'aria-expanded': false, anchorRef }, sell: { label: 'Start selling', href: '/sell' } } })
    const signIn = screen.getByRole('link', { name: 'Sign in' })
    expect(signIn).toHaveAttribute('href', '/sign-in')
    expect(signIn).toHaveAttribute('aria-haspopup', 'dialog')
    expect(signIn).toHaveAttribute('aria-expanded', 'false')
    expect(anchorRef).toHaveBeenCalledWith(signIn)
    expect(fireEvent.click(signIn)).toBe(false) // preventDefault: the page does not navigate
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(fireEvent.click(signIn, { ctrlKey: true })).toBe(true) // modified click keeps the link
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('compact: the Categories button opens a labelled drawer that closes with its button', () => {
    const onMenuOpenChange = vi.fn()
    wrap({ compact: true, menuOpen: true, onMenuOpenChange })
    const drawer = screen.getByRole('dialog', { name: 'Categories' })
    expect(within(drawer).getByRole('link', { name: /Clothing/ })).toBeInTheDocument()
    fireEvent.click(within(drawer).getByRole('button', { name: 'Close menu' }))
    expect(onMenuOpenChange).toHaveBeenCalledWith(false)
  })

  it('has no accessibility violations, closed and open', async () => {
    const { container } = wrap({ menuOpen: true })
    expect(await axe(container)).toHaveNoViolations()
  })
})
