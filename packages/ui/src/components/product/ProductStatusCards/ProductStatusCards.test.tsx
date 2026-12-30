// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { NotInMarketCard, SoldCard } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const wrap = (node: React.ReactElement) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)

describe('NotInMarketCard', () => {
  it('is a region with its title and the market line', () => {
    wrap(<NotInMarketCard title="Not sold in your market yet" text="This shop cannot deliver to your market." marketLabel="Kenya · KSh" />)
    expect(screen.getByRole('region', { name: 'Not sold in your market yet' })).toBeInTheDocument()
    expect(screen.getByText('Kenya · KSh')).toBeInTheDocument()
    expect(screen.queryByRole('button')).toBeNull()
  })
  it('calls the real buttons', () => {
    const a = vi.fn(); const b = vi.fn()
    wrap(<NotInMarketCard title="T" text="x" marketLabel="m" primary={{ label: 'Notify me', onClick: a }} secondary={{ label: 'Change market', onClick: b }} />)
    fireEvent.click(screen.getByRole('button', { name: 'Notify me' }))
    fireEvent.click(screen.getByRole('button', { name: 'Change market' }))
    expect(a).toHaveBeenCalled(); expect(b).toHaveBeenCalled()
  })
  it('has no axe violations', async () => {
    const { container } = wrap(<NotInMarketCard title="T" text="x" marketLabel="m" primary={{ label: 'Notify me', onClick: () => {} }} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('SoldCard', () => {
  it('says when it sold and links to similar pieces and the shop', () => {
    wrap(<SoldCard title="This piece found a buyer" soldAtLabel="Sold 2 days ago" text="Pieces like it are below." primary={{ label: 'See similar pieces', href: '/similar' }} secondary={{ label: 'Visit the shop', href: '/shop' }} />)
    expect(screen.getByRole('region', { name: 'This piece found a buyer' })).toBeInTheDocument()
    expect(screen.getByText('Sold 2 days ago')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'See similar pieces' })).toHaveAttribute('href', '/similar')
    expect(screen.getByRole('link', { name: 'Visit the shop' })).toHaveAttribute('href', '/shop')
  })
  it('works without actions', () => {
    wrap(<SoldCard title="Sold" />)
    expect(screen.queryByRole('link')).toBeNull()
  })
  it('has no axe violations', async () => {
    const { container } = wrap(<SoldCard title="Sold" soldAtLabel="Sold today" primary={{ label: 'See similar', href: '/s' }} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
