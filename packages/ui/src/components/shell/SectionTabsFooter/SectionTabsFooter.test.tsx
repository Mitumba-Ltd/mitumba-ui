// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SectionTabsFooter } from '.'
import type { SectionTabsFooterProps } from '.'
import { footerBrand, footerLabel, footerLegal, footerMarket, footerSections } from './SectionTabsFooter.fixtures'

expect.extend(toHaveNoViolations)
afterEach(() => { cleanup(); vi.unstubAllGlobals() })

function AppLink({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a data-app-link="" {...props}>{children}</a>
}

const base: SectionTabsFooterProps = { brand: footerBrand, sections: footerSections, market: footerMarket, legal: footerLegal, label: footerLabel }
const show = (props: Partial<SectionTabsFooterProps> = {}) => render(<MitumbaThemeProvider><SectionTabsFooter {...base} {...props} /></MitumbaThemeProvider>)
const phone = () => vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('max-width'), media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }))

describe('SectionTabsFooter on a laptop', () => {
  it('shows every section as a column with its links as plain anchors', () => {
    show()
    const nav = screen.getByRole('navigation', { name: 'Footer' })
    expect(within(nav).getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual(['Shop', 'Sell', 'Help', 'Mitumba'])
    expect(within(nav).getByRole('link', { name: 'Fees' })).toHaveAttribute('href', '/sell/fees')
    expect(within(nav).getAllByRole('link')).toHaveLength(15)
    expect(screen.queryByRole('tablist')).toBeNull()
    expect(screen.queryByRole('button', { name: 'Shop' })).toBeNull()
  })

  it('puts the market pill and the legal row beneath', () => {
    show()
    expect(screen.getByRole('button', { name: 'Kenya' })).toBeInTheDocument()
    expect(screen.getByText('© Mitumba Ltd · Privacy · Terms')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('uses the app link component', () => {
    show({ linkComponent: AppLink })
    expect(document.querySelectorAll('[data-app-link]')).toHaveLength(15)
  })

  it('has no axe violations', async () => {
    const { container } = show()
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('SectionTabsFooter on a phone', () => {
  it('shows accordion rows, all closed, with no links reachable', () => {
    phone()
    show()
    const rows = ['Shop', 'Sell', 'Help', 'Mitumba'].map((name) => screen.getByRole('button', { name }))
    expect(rows).toHaveLength(4)
    rows.forEach((row) => expect(row).toHaveAttribute('aria-expanded', 'false'))
    expect(screen.queryAllByRole('link')).toHaveLength(0)
  })

  it('opens and closes a row, and several can be open', () => {
    phone()
    show()
    const help = screen.getByRole('button', { name: 'Help' })
    fireEvent.click(help)
    expect(help).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Delivery' })).toHaveAttribute('href', '/help/delivery')
    fireEvent.click(screen.getByRole('button', { name: 'Shop' }))
    expect(screen.getByRole('link', { name: 'Dresses' })).toBeInTheDocument()
    fireEvent.click(help)
    expect(screen.queryByRole('link', { name: 'Delivery' })).toBeNull()
  })

  it('starts with the sections in defaultOpenIds open, and rows are 52 px or more', () => {
    phone()
    show({ defaultOpenIds: ['sell'] })
    expect(screen.getByRole('button', { name: 'Sell' })).toHaveAttribute('aria-expanded', 'true')
    expect(getComputedStyle(screen.getByRole('button', { name: 'Shop' })).minHeight).toBe('52px')
  })

  it('keeps the market pill and the legal row under the rows', () => {
    phone()
    show()
    expect(screen.getByRole('button', { name: 'Kenya' })).toBeInTheDocument()
    expect(screen.getByText('© Mitumba Ltd · Privacy · Terms')).toBeInTheDocument()
  })

  it('has no axe violations with a row open', async () => {
    phone()
    const { container } = show({ defaultOpenIds: ['help'] })
    expect(await axe(container)).toHaveNoViolations()
  })
})
