// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { BaleBuyBox, BaleCard } from '.'
import type { BaleBuyBoxProps, BaleCardProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const wrap = (node: React.ReactElement) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)
const card: BaleCardProps = { title: 'Ladies summer mix', grade: { label: 'Grade A', color: '#3D9A52' }, originLabel: 'United Kingdom', weightLabel: '45 kg', priceLabel: 'KSh 18,000', pricePerKgLabel: 'KSh 400 / kg', piecesLabel: '120 pieces', wholesaler: { name: 'Gikomba Bales', trustLabel: 'Trust 92', href: '/wholesale/wholesalers/gb' }, stockLabel: '3 left', href: '/wholesale/bales/1' }

describe('BaleCard', () => {
  it('is one link to the bale, with the grade as text and the facts', () => {
    wrap(<BaleCard {...card} />)
    expect(screen.getByRole('link', { name: 'Ladies summer mix' })).toHaveAttribute('href', '/wholesale/bales/1')
    expect(screen.getByText('Grade A')).toBeInTheDocument()
    expect(screen.getByText('United Kingdom · 45 kg · 120 pieces')).toBeInTheDocument()
    expect(screen.getByText('KSh 400 / kg')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Gikomba Bales' })).toHaveAttribute('href', '/wholesale/wholesalers/gb')
    expect(screen.getByText('3 left')).toBeInTheDocument()
  })
  it('shows sold out in text, a save toggle, and a skeleton', () => {
    const onToggleSaved = vi.fn()
    wrap(<BaleCard {...card} stockLabel="Sold out" soldOut onToggleSaved={onToggleSaved} saved />)
    expect(screen.getByText('Sold out')).toBeInTheDocument()
    const heart = screen.getByRole('button', { name: 'Saved: Ladies summer mix' })
    expect(heart).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(heart)
    expect(onToggleSaved).toHaveBeenCalled()
    cleanup()
    wrap(<BaleCard {...card} skeleton />)
    expect(screen.getByTestId('bale-skeleton')).toBeInTheDocument()
  })
  it('has no axe violations', async () => {
    const { container } = wrap(<BaleCard {...card} onToggleSaved={() => {}} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('BaleBuyBox', () => {
  const labels = { quantity: 'Bales', decrease: 'Fewer bales', increase: 'More bales', handover: 'How will you get it?' }
  const props: BaleBuyBoxProps = {
    priceLabel: 'KSh 18,000', pricePerKgLabel: 'KSh 400 / kg', leftLabel: '3 bales left', quantity: { value: 1, max: 3, onChange: () => {} },
    handover: { value: 'pickup', onChange: () => {}, options: [{ value: 'pickup', label: 'Collect from the depot', detail: 'Gikomba', costLabel: 'Free' }, { value: 'freight', label: 'Freight to you', costLabel: 'KSh 1,500' }] },
    totalRows: [{ label: 'Bale', value: 'KSh 18,000' }, { label: 'Total', value: 'KSh 18,000' }], buyNow: { label: 'Order and pay into escrow', onClick: () => {} }, ask: { label: 'Ask for a price', onClick: () => {} }, escrowNote: 'Held until the bale is collected.', labels,
  }
  it('shows the price, the stock line, the handover radiogroup with costs and both paths', () => {
    wrap(<BaleBuyBox {...props} />)
    expect(screen.getByText('3 bales left')).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'How will you get it?' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /Freight to you/ })).toBeInTheDocument()
    expect(screen.getByText('KSh 1,500')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Order and pay into escrow' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Ask for a price' })).toBeInTheDocument()
  })
  it('caps the quantity and reports changes and the handover choice', () => {
    const onQ = vi.fn(); const onH = vi.fn()
    wrap(<BaleBuyBox {...props} quantity={{ value: 3, max: 3, onChange: onQ }} handover={{ ...props.handover, onChange: onH }} />)
    expect(screen.getByRole('button', { name: 'More bales' })).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: 'Fewer bales' }))
    expect(onQ).toHaveBeenCalledWith(2)
    fireEvent.click(screen.getByRole('radio', { name: /Freight to you/ }))
    expect(onH).toHaveBeenCalledWith('freight')
  })
  it('runs buy, add to cart and ask, and disables buy while loading', () => {
    const buy = vi.fn(); const add = vi.fn(); const ask = vi.fn()
    wrap(<BaleBuyBox {...props} buyNow={{ label: 'Order and pay into escrow', onClick: buy }} addToCart={{ label: 'Add to cart', onClick: add }} ask={{ label: 'Ask for a price', onClick: ask }} />)
    fireEvent.click(screen.getByRole('button', { name: 'Order and pay into escrow' }))
    fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }))
    fireEvent.click(screen.getByRole('button', { name: 'Ask for a price' }))
    expect([buy, add, ask].every((f) => f.mock.calls.length === 1)).toBe(true)
    cleanup()
    wrap(<BaleBuyBox {...props} buyNow={{ label: 'Order and pay into escrow', onClick: buy, loading: true }} />)
    expect(screen.getByRole('button', { name: 'Order and pay into escrow' })).toBeDisabled()
  })
  it('sold out keeps only the ask path', () => {
    wrap(<BaleBuyBox {...props} soldOut leftLabel="Sold out" />)
    expect(screen.queryByRole('button', { name: 'Order and pay into escrow' })).toBeNull()
    expect(screen.getByRole('button', { name: 'Ask for a price' })).toBeInTheDocument()
  })
  it('has no axe violations', async () => {
    const { container } = wrap(<BaleBuyBox {...props} />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('marketplace look: a solid grade chip, the price with its unit, the per-kg line and a verified wholesaler', () => {
    render(<MitumbaThemeProvider><BaleCard appearance="marketplace" title="Grade A mixed tops, 50 kg" grade={{ label: 'Grade A', color: '#2C7A3E' }} weightLabel="50 kg" piecesLabel="180 to 220 pieces" priceLabel="KSh 62,500" priceUnit="a bale" pricePerKgLabel="KSh 1,250 a kg" minOrderLabel="at least 2" wholesaler={{ name: 'Gikomba Bale Traders', verified: true, trustLabel: 'STI 92' }} href="/b/1" /></MitumbaThemeProvider>)
    expect(screen.getByText('Grade A')).toBeInTheDocument()
    expect(screen.getByText('a bale')).toBeInTheDocument()
    expect(screen.getByText('KSh 1,250 a kg · at least 2')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Verified' })).toBeInTheDocument()
    expect(screen.getByText('· STI 92')).toBeInTheDocument()
  })
})

describe('BaleBuyBox two ways and checkout', () => {
  it('draws the two ways to buy with Order and Ask', () => {
    const order = vi.fn(); const ask = vi.fn()
    wrap(<BaleBuyBox layout="two-ways" title="Two ways to buy" buyNow={{ title: 'Buy now', priceLabel: 'KSh 62,500', detail: 'a bale, 2 bales or more', unitLabel: 'a bale', action: { label: 'Order', onClick: order } }} ask={{ title: 'Ask for a price', text: 'Buying 10 bales or more?', action: { label: 'Ask', onClick: ask } }} />)
    expect(screen.getByRole('region', { name: 'Two ways to buy' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Buy now/ })).toBeInTheDocument()
    expect(screen.getByText('a bale, 2 bales or more')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Order' }))
    fireEvent.click(screen.getByRole('button', { name: 'Ask' }))
    expect(order).toHaveBeenCalled(); expect(ask).toHaveBeenCalled()
  })
  it('disables Order when sold out', () => {
    wrap(<BaleBuyBox layout="two-ways" title="Two ways" soldOut soldOutLabel="Sold out" buyNow={{ title: 'Buy now', priceLabel: 'KSh 1', action: { label: 'Order', onClick: () => {} } }} ask={{ title: 'Ask', action: { label: 'Ask', href: '/ask' } }} />)
    expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled()
    expect(screen.getByRole('link', { name: 'Ask' })).toHaveAttribute('href', '/ask')
  })
  it('draws the checkout card with chips and the pay button', async () => {
    const chip = vi.fn(); const pay = vi.fn()
    const { container } = wrap(<BaleBuyBox layout="checkout" item={{ title: 'Grade A mixed tops, 50 kg × 2', detail: 'Pickup (free)', totalLabel: 'KSh 128,125' }} chips={[{ id: 'd', label: 'Delivery: Pickup', onClick: chip }]} pay={{ label: 'Pay KSh 128,125 to escrow', onClick: pay }} note="Tap a chip to change it." />)
    fireEvent.click(screen.getByRole('button', { name: 'Delivery: Pickup' }))
    fireEvent.click(screen.getByRole('button', { name: 'Pay KSh 128,125 to escrow' }))
    expect(chip).toHaveBeenCalled(); expect(pay).toHaveBeenCalled()
    expect(screen.getByText('KSh 128,125')).toBeInTheDocument()
    expect(screen.getByText('Tap a chip to change it.')).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })
  it('shows a loading pay button as busy and disabled', () => {
    wrap(<BaleBuyBox layout="checkout" item={{ title: 'T', totalLabel: '1' }} chips={[]} pay={{ label: 'Pay', onClick: () => {}, loading: true }} />)
    const b = screen.getByRole('button', { name: 'Pay' })
    expect(b).toBeDisabled(); expect(b).toHaveAttribute('aria-busy', 'true')
  })
})
