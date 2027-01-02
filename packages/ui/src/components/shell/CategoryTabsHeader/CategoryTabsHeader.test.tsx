// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { CategoryTabsHeader } from './CategoryTabsHeader'
import type { CategoryTabsHeaderProps } from './CategoryTabsHeader.types'
import { Logo, SearchStub, slots } from '../MegaMenuHeader/MegaMenuHeader.fixtures'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const tabs = ['Dresses', 'Tops', 'Bottoms', 'Outerwear'].map((label) => ({ id: label.toLowerCase(), label, href: `/c/${label.toLowerCase()}` }))
const base: CategoryTabsHeaderProps = { logo: <Logo />, tabs, activeTabId: 'tops', search: <SearchStub />, slots, labels: { tabsLabel: 'Shop by category', more: 'More categories' }, compact: false }
const wrap = (props: Partial<CategoryTabsHeaderProps> = {}) =>
  render(
    <MitumbaThemeProvider>
      <CategoryTabsHeader {...base} {...props} />
    </MitumbaThemeProvider>,
  )

describe('CategoryTabsHeader', () => {
  it('lays out the logo, search, slots and a labelled row of tab links', () => {
    wrap()
    expect(screen.getByRole('navigation', { name: 'Shop by category' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Dresses|Tops|Bottoms|Outerwear/ })).toHaveLength(4)
    expect(screen.getByRole('searchbox')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cart, 3' })).toBeInTheDocument()
  })

  it('marks only the active tab with aria-current="page"', () => {
    wrap()
    expect(screen.getByRole('link', { name: 'Tops' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Dresses' })).not.toHaveAttribute('aria-current')
  })

  it('moves between tabs with the arrow keys, Home and End', () => {
    wrap()
    screen.getByRole('link', { name: 'Dresses' }).focus()
    fireEvent.keyDown(screen.getByRole('link', { name: 'Dresses' }), { key: 'ArrowRight' })
    expect(screen.getByRole('link', { name: 'Tops' })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('link', { name: 'Tops' }), { key: 'End' })
    expect(screen.getByRole('link', { name: 'Outerwear' })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('link', { name: 'Outerwear' }), { key: 'ArrowRight' })
    expect(screen.getByRole('link', { name: 'Outerwear' })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('link', { name: 'Outerwear' }), { key: 'Home' })
    expect(screen.getByRole('link', { name: 'Dresses' })).toHaveFocus()
  })

  it('reports the chosen tab and keeps the link', () => {
    const onTabSelect = vi.fn()
    wrap({ onTabSelect })
    fireEvent.click(screen.getByRole('link', { name: 'Bottoms' }))
    expect(onTabSelect).toHaveBeenCalledWith('bottoms')
    expect(screen.getByRole('link', { name: 'Bottoms' })).toHaveAttribute('href', '/c/bottoms')
  })

  it('shows edge fades and a scroll button when the row overflows', () => {
    const client = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(300)
    const scroll = vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(900)
    wrap()
    const more = screen.getByRole('button', { name: 'More categories' })
    expect(document.querySelector('[data-fade="end"]')).toBeInTheDocument()
    expect(document.querySelector('[data-fade="start"]')).toBeNull()
    const nav = screen.getByRole('navigation', { name: 'Shop by category' })
    nav.scrollBy = vi.fn()
    fireEvent.click(more)
    expect(nav.scrollBy).toHaveBeenCalled()
    Object.defineProperty(nav, 'scrollLeft', { value: 200, configurable: true })
    fireEvent.scroll(nav)
    expect(document.querySelector('[data-fade="start"]')).toBeInTheDocument()
    client.mockRestore()
    scroll.mockRestore()
  })

  it('shows no fades or scroll button when the row fits', () => {
    wrap()
    expect(screen.queryByRole('button', { name: 'More categories' })).toBeNull()
  })

  it('compact: shows notifications and cart only, tabs as chips', () => {
    wrap({ compact: true })
    expect(screen.getByRole('button', { name: 'Cart, 3' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Notifications, 3' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Saved' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'Account' })).toBeNull()
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('draws a chevron on a tab with a menu and a trailing link at the end of the row (laptop)', () => {
    wrap({ tabs: [{ id: 'a', label: 'Alpha', href: '/a', hasMenu: true }, { id: 'b', label: 'Beta', href: '/b' }], trailingLink: { label: 'New today', href: '/new' } })
    expect(screen.getByRole('link', { name: 'New today' })).toHaveAttribute('href', '/new')
    expect(screen.getByRole('link', { name: /Alpha/ }).textContent).toContain('expand_more')
    expect(screen.getByRole('link', { name: /Beta/ }).textContent).not.toContain('expand_more')
  })
})
