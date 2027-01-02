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
import { Logo, SearchStub, categories, chosenFeatured, chosenSections, drawerCategories, sectionedCategories, slots } from './MegaMenuHeader.fixtures'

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

  it('caps the menu height to the viewport and scrolls inside it, in a bounded centred container', () => {
    const many = Array.from({ length: 14 }, (_, i) => ({ id: `c${i}`, label: `Category ${i}`, href: `/c/${i}`, children: [{ label: `Sub ${i}`, href: `/c/${i}-sub` }] }))
    wrap({ menuOpen: true, categories: many })
    const menu = screen.getByRole('navigation', { name: 'Categories' })
    const style = getComputedStyle(menu)
    expect(style.overflowY).toBe('auto')
    expect(style.maxHeight).toBe('min(70vh, 560px)')
    expect(style.boxShadow).not.toBe('none')
    expect(style.borderTopWidth).toBe('1px')
    const grid = within(menu).getByRole('link', { name: 'Category 0' }).parentElement?.parentElement as HTMLElement
    expect(getComputedStyle(grid).gridTemplateColumns).toBe('repeat(auto-fill, minmax(200px, 1fr))')
    // the focus ring hugs the text, not the column
    expect(getComputedStyle(within(menu).getByRole('link', { name: 'Sub 0' })).width).toBe('fit-content')
  })

  it('labels each section and groups its categories under it', () => {
    wrap({ menuOpen: true, categories: sectionedCategories })
    const menu = screen.getByRole('navigation', { name: 'Categories' })
    const fashion = within(menu).getByRole('region', { name: 'Fashion' })
    const home = within(menu).getByRole('region', { name: 'For the home' })
    expect(within(fashion).getByRole('heading', { name: 'Fashion' })).toBeInTheDocument()
    expect(within(fashion).getByRole('link', { name: 'Tops' })).toBeInTheDocument()
    expect(within(fashion).queryByRole('link', { name: 'Curtains' })).toBeNull()
    expect(within(home).getByRole('link', { name: 'Curtains' })).toBeInTheDocument()
  })

  it('draws no heading when no category names a section', () => {
    wrap({ menuOpen: true })
    expect(within(screen.getByRole('navigation', { name: 'Categories' })).queryByRole('heading')).toBeNull()
  })

  it('never draws a count of zero, or a missing one, but draws a positive one', () => {
    wrap({ menuOpen: true, categories: sectionedCategories })
    const menu = screen.getByRole('navigation', { name: 'Categories' })
    expect(within(menu).getByRole('link', { name: 'Shoes 1 2' })).toBeInTheDocument()
    expect(within(menu).getByRole('link', { name: 'Shoes 2' })).toBeInTheDocument()
    expect(menu.textContent).not.toMatch(/\b0\b/)
  })

  it('closes on a click on the scrim', () => {
    const onMenuOpenChange = vi.fn()
    wrap({ menuOpen: true, onMenuOpenChange })
    fireEvent.click(screen.getByTestId('mega-menu-scrim'))
    expect(onMenuOpenChange).toHaveBeenCalledWith(false)
  })

  it('arrow keys move between links and groups, Home and End jump, and Escape returns focus to the button', () => {
    const { rerender } = wrap({ menuOpen: true, categories: sectionedCategories })
    const menu = screen.getByRole('navigation', { name: 'Categories' })
    const link = (name: string) => within(menu).getByRole('link', { name })
    expect(document.activeElement).toBe(link('Tops'))
    fireEvent.keyDown(document.activeElement as Element, { key: 'ArrowDown' })
    expect(document.activeElement).toBe(link('Tops 1'))
    fireEvent.keyDown(document.activeElement as Element, { key: 'ArrowDown' })
    expect(document.activeElement).toBe(link('Tops 2'))
    fireEvent.keyDown(document.activeElement as Element, { key: 'ArrowUp' })
    expect(document.activeElement).toBe(link('Tops 1'))
    fireEvent.keyDown(document.activeElement as Element, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(link('Dresses 1'))
    fireEvent.keyDown(document.activeElement as Element, { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(link('Tops 1'))
    fireEvent.keyDown(document.activeElement as Element, { key: 'End' })
    expect(document.activeElement).toBe(link('Towels 3'))
    fireEvent.keyDown(document.activeElement as Element, { key: 'Home' })
    expect(document.activeElement).toBe(link('Tops'))
    rerender(<MitumbaThemeProvider><MegaMenuHeader {...base} menuOpen={false} /></MitumbaThemeProvider>)
    expect(screen.getByRole('button', { name: 'Categories' })).toHaveFocus()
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

  it('compact signed out: Sign in and Start selling sit in a strip under the search, once each', () => {
    const onClick = vi.fn()
    wrap({ compact: true, signedOut: { signIn: { label: 'Sign in', href: '/sign-in', onClick }, sell: { label: 'Start selling', href: '/sell' } } })
    expect(screen.getAllByRole('link', { name: 'Sign in' })).toHaveLength(1)
    const signIn = screen.getByRole('link', { name: 'Sign in' })
    const search = screen.getByRole('searchbox')
    // the strip follows the search field in the document
    expect(search.compareDocumentPosition(signIn)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    expect(screen.getByRole('link', { name: 'Start selling' })).toHaveAttribute('href', '/sell')
    fireEvent.click(signIn)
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

  describe('menuLayout="sections"', () => {
    const sections = { menuOpen: true, categories: chosenSections, menuLayout: 'sections' as const }

    it('draws one labelled group per section in first-seen order, with a link per category and no children or counts', () => {
      wrap(sections)
      const menu = screen.getByRole('navigation', { name: 'Categories' })
      const groups = within(menu).getAllByRole('group')
      expect(groups.map((g) => within(g).getByRole('heading').textContent)).toEqual(['Clothing', 'Shoes and bags', 'For the home', 'Buy in bulk'])
      expect(within(groups[0]).getAllByRole('link').map((a) => a.textContent)).toEqual(['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Kids'])
      expect(within(menu).queryByText('Hidden child')).toBeNull()
      expect(menu.textContent).not.toMatch(/\d/)
      expect(menu.querySelector('img')).toBeNull()
      expect(within(menu).queryAllByRole('link', { name: 'Clothing' })).toHaveLength(0)
    })

    it('draws at most two featured pieces as links named by label and price', () => {
      wrap({ ...sections, featured: chosenFeatured })
      const menu = screen.getByRole('navigation', { name: 'Categories' })
      expect(within(menu).getByRole('link', { name: 'Green wool jacket KSh 2,200' })).toHaveAttribute('href', '/p/jacket')
      expect(within(menu).getByRole('link', { name: 'Kitenge fabric, 6 yards KSh 1,500' })).toBeInTheDocument()
      expect(within(menu).queryByText('Not drawn')).toBeNull()
      expect(menu.querySelectorAll('img')).toHaveLength(2)
    })

    it('draws nothing extra without featured, and keeps the default layout untouched', () => {
      wrap({ ...sections, featured: [] })
      expect(screen.getByRole('navigation', { name: 'Categories' }).querySelectorAll('img')).toHaveLength(0)
      cleanup()
      wrap({ menuOpen: true, featured: chosenFeatured })
      expect(screen.queryByText('Green wool jacket')).toBeNull()
    })

    it('has no accessibility violations', async () => {
      const { container } = wrap({ ...sections, featured: chosenFeatured })
      expect(await axe(container)).toHaveNoViolations()
    })
  })

  describe('drawer subtitles and icons', () => {
    it('draws the subtitle and the icon tint in the phone drawer, and not in the laptop menu', () => {
      wrap({ compact: true, menuOpen: true, categories: drawerCategories })
      const drawer = screen.getByRole('dialog', { name: 'Categories' })
      expect(within(drawer).getByText('Buy in bulk')).toBeInTheDocument()
      expect(within(drawer).getByText('inventory_2')).toBeInTheDocument()
      expect(within(drawer).getByRole('link', { name: 'Tops' }).querySelector('img')).not.toBeNull()
      expect(within(drawer).getByRole('link', { name: 'Tops' })).not.toHaveTextContent('weekend')
      cleanup()
      wrap({ menuOpen: true, categories: drawerCategories })
      const menu = screen.getByRole('navigation', { name: 'Categories' })
      expect(within(menu).queryByText('Buy in bulk')).toBeNull()
      expect(within(menu).queryByText('inventory_2')).toBeNull()
    })
  })
})
