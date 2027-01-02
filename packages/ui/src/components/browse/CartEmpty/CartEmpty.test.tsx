// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { CartEmpty } from './CartEmpty'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const categories = ['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Shoes', 'Bags', 'Kids', 'Accessories', 'Home'].map((label) => ({ id: label, label, href: `/c/${label.toLowerCase()}`, imageUrl: `https://example.test/${label}.jpg` }))
const show = (recent = [{ id: 'a', label: 'denim jacket', href: '/search?q=denim' }]) => render(
  <MitumbaThemeProvider><CartEmpty title="Nothing in your cart yet" subtitle="Start with what you were looking for." recent={recent} recentLabel="Recent searches" categories={categories} categoriesLabel="Categories" /></MitumbaThemeProvider>,
)

describe('CartEmpty', () => {
  it('has the page heading and line, recent searches and at most eight category links', () => {
    show()
    expect(screen.getByRole('heading', { level: 1, name: 'Nothing in your cart yet' })).toBeInTheDocument()
    expect(screen.getByText('Start with what you were looking for.')).toBeInTheDocument()
    expect(within(screen.getByRole('list', { name: 'Recent searches' })).getByRole('link', { name: /denim jacket/ })).toHaveAttribute('href', '/search?q=denim')
    const links = within(screen.getByRole('list', { name: 'Categories' })).getAllByRole('link')
    expect(links).toHaveLength(8)
    expect(links[0]).toHaveAttribute('href', '/c/dresses')
  })

  it('draws no recent list when there are none', () => {
    show([])
    expect(screen.queryByRole('list', { name: 'Recent searches' })).not.toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = show()
    expect(await axe(container)).toHaveNoViolations()
  })
})
