// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SearchHero } from '.'
import type { SearchHeroProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const props: SearchHeroProps = {
  title: 'Find your next favourite piece',
  subtitle: 'Second-hand fashion from shops near you',
  search: <input aria-label="Search Mitumba" type="search" />,
  popular: [{ label: 'Denim jacket', href: '/search?q=denim+jacket' }, { label: 'Sneakers', href: '/search?q=sneakers' }],
  categories: [{ label: 'Dresses', href: '/c/dresses', icon: 'checkroom' }, { label: 'Shoes', href: '/c/shoes', imageUrl: '/shoes.jpg' }, { label: 'Bales', href: '/c/bales' }],
  labels: { popular: 'Popular searches', categories: 'Shop by category' },
}
const show = (extra: Partial<SearchHeroProps> = {}) => render(<MitumbaThemeProvider><SearchHero {...props} {...extra} /></MitumbaThemeProvider>)

describe('SearchHero', () => {
  it('has one h1 and the search field', () => {
    show()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('searchbox', { name: 'Search Mitumba' })).toBeInTheDocument()
    expect(screen.getByText('Second-hand fashion from shops near you')).toBeInTheDocument()
  })

  it('lists the popular searches as links in a labelled list', () => {
    show()
    const list = screen.getByRole('list', { name: 'Popular searches' })
    expect(within(list).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(['/search?q=denim+jacket', '/search?q=sneakers'])
  })

  it('draws no popular list without popular searches', () => {
    show({ popular: [] })
    expect(screen.queryByText('Popular searches')).toBeNull()
  })

  it('lists the category pills as links in a labelled nav', () => {
    show()
    const nav = screen.getByRole('navigation', { name: 'Shop by category' })
    expect(within(nav).getAllByRole('link')).toHaveLength(3)
    expect(within(nav).getByRole('link', { name: 'Dresses' })).toHaveAttribute('href', '/c/dresses')
  })

  it('has no axe violations', async () => {
    const { container } = show()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('look="marketplace" draws no tinted band and keeps the same content', () => {
    const { container } = show({ look: 'marketplace', subtitle: undefined })
    const section = container.querySelector('section') as HTMLElement
    expect(getComputedStyle(section).backgroundColor).toBe('rgba(0, 0, 0, 0)')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'Denim jacket' })).toBeInTheDocument()
  })

  it('the default look keeps the green band', () => {
    const { container } = show()
    const section = container.querySelector('section') as HTMLElement
    expect(getComputedStyle(section).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
  })
})
