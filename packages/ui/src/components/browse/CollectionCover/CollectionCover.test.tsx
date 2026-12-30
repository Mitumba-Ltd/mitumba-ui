// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { CollectionCover } from '.'
import type { CollectionCoverProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const show = (props: CollectionCoverProps) => render(<MitumbaThemeProvider><CollectionCover {...props} /></MitumbaThemeProvider>)

describe('CollectionCover', () => {
  it('is one link with a heading, the line and the count as a card', () => {
    show({ variant: 'card', title: 'Rainy season layers', description: 'Coats and knits', countLabel: '42 pieces', href: '/collections/rainy', imageUrl: '/c.jpg' })
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/collections/rainy')
    expect(screen.getByRole('heading', { level: 2, name: 'Rainy season layers' })).toBeInTheDocument()
    expect(screen.getByText('42 pieces')).toBeInTheDocument()
    expect(screen.getAllByRole('link')).toHaveLength(1)
  })

  it('draws a card without a photo, and without a link when there is no href', () => {
    show({ variant: 'card', title: 'No photo' })
    expect(screen.queryByRole('link')).toBeNull()
    expect(screen.getByRole('article')).toBeInTheDocument()
  })

  it('uses the heading level the app sets', () => {
    show({ variant: 'card', title: 'T', headingLevel: 3, href: '/x' })
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
  })

  it('shows the page cover as a named region with the chips beneath', () => {
    show({ variant: 'page-cover', title: 'Rainy season layers', headingLevel: 1, imageUrl: '/c.jpg', chips: <button type="button">Coats</button> })
    expect(screen.getByRole('region', { name: 'Rainy season layers' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Coats' })).toBeInTheDocument()
  })

  it('has no axe violations in both variants', async () => {
    const a = show({ variant: 'card', title: 'T', href: '/x', imageUrl: '/c.jpg', countLabel: '3 pieces' })
    expect(await axe(a.container)).toHaveNoViolations()
    cleanup()
    const b = show({ variant: 'page-cover', title: 'T', headingLevel: 1, chips: <button type="button">Coats</button> })
    expect(await axe(b.container)).toHaveNoViolations()
  })
})
