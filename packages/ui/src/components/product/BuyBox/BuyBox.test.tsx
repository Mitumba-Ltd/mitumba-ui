// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { BuyBox } from '.'
import type { BuyBoxProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(() => { cleanup(); vi.unstubAllGlobals() })
const props: BuyBoxProps = {
  priceLabel: 'KSh 2,400', delivery: { title: 'Delivery to Nairobi', detail: 'Arrives Thursday, 2 January', costLabel: 'KSh 250' },
  primary: { label: 'Add to cart', onClick: () => {} }, secondary: { label: 'Buy now', onClick: () => {} }, saved: false, onToggleSaved: () => {},
  trust: [{ icon: 'verified_user', text: 'Pay safely, held until it arrives' }], labels: { save: 'Save', saved: 'Saved', price: 'Price' },
}
const show = (extra: Partial<BuyBoxProps> = {}) => render(<MitumbaThemeProvider><BuyBox {...props} {...extra} /></MitumbaThemeProvider>)
const phone = () => vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('max-width'), media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }))

describe('BuyBox on a laptop', () => {
  it('shows the price with a hidden label, the delivery line and the trust line', () => {
    show()
    expect(screen.getByText('Price')).toBeInTheDocument()
    expect(screen.getByText('KSh 2,400')).toBeInTheDocument()
    expect(screen.getByText('Delivery to Nairobi')).toBeInTheDocument()
    expect(screen.getByText('KSh 250')).toBeInTheDocument()
    expect(screen.getByText('Pay safely, held until it arrives')).toBeInTheDocument()
  })

  it('shows a struck was price on a price drop', () => {
    show({ wasPriceLabel: 'KSh 3,000' })
    expect(screen.getByText('KSh 3,000').tagName).toBe('S')
  })

  it('calls the primary and secondary actions', () => {
    const a = vi.fn(); const b = vi.fn()
    show({ primary: { label: 'Add to cart', onClick: a }, secondary: { label: 'Buy now', onClick: b } })
    fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }))
    fireEvent.click(screen.getByRole('button', { name: 'Buy now' }))
    expect(a).toHaveBeenCalled(); expect(b).toHaveBeenCalled()
  })

  it('disables the primary action while loading (and says it is busy) or until an option is chosen', () => {
    show({ primary: { label: 'Add to cart', onClick: () => {}, loading: true } })
    expect(screen.getByRole('button', { name: 'Add to cart' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Add to cart' })).toHaveAttribute('aria-busy', 'true')
    cleanup()
    show({ primary: { label: 'Choose a size', onClick: () => {}, disabled: true } })
    expect(screen.getByRole('button', { name: 'Choose a size' })).toBeDisabled()
  })

  it('toggles save with aria-pressed', () => {
    const onToggleSaved = vi.fn()
    show({ onToggleSaved, saved: true })
    const save = screen.getByRole('button', { name: 'Saved' })
    expect(save).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(save)
    expect(onToggleSaved).toHaveBeenCalled()
  })

  it('replaces the actions with the unavailable slot', () => {
    show({ unavailable: <p>Sold out</p> })
    expect(screen.getByText('Sold out')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Add to cart' })).toBeNull()
  })

  it('is sticky by default and can be switched off', () => {
    show()
    expect(getComputedStyle(screen.getByText('KSh 2,400').closest('section') as HTMLElement).position).toBe('sticky')
    cleanup()
    show({ sticky: false })
    expect(getComputedStyle(screen.getByText('KSh 2,400').closest('section') as HTMLElement).position).toBe('static')
  })

  it('has no axe violations', async () => {
    const { container } = show({ options: <div>Size M</div> })
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('BuyBox on a phone', () => {
  it('is a bottom bar with the price and the primary action only', () => {
    phone()
    show()
    expect(screen.getByTestId('buy-box-bar')).toBeInTheDocument()
    expect(getComputedStyle(screen.getByTestId('buy-box-bar')).position).toBe('fixed')
    expect(screen.getByRole('button', { name: 'Add to cart' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Buy now' })).toBeNull()
    expect(screen.queryByText('Delivery to Nairobi')).toBeNull()
  })
})

describe('BuyBox marketplace look', () => {
  const mp: Partial<BuyBoxProps> = {
    look: 'marketplace', priceNote: '+ delivery from KSh 250', delivery: undefined,
    deliveryRows: [{ icon: 'local_shipping', title: 'Delivery to Nairobi', detail: 'Arrives Wed', actionLabel: 'Change', onAction: vi.fn() }, { icon: 'store', title: 'Pick up', detail: 'Free' }],
    ask: { label: 'Ask about this item', onClick: vi.fn() }, barLabel: 'Add to cart · KSh 2,400',
  }
  it('draws the price note, two delivery rows, the Change link and the ask button', () => {
    const onAction = vi.fn(); const onAsk = vi.fn()
    show({ ...mp, deliveryRows: [{ ...mp.deliveryRows![0], onAction }, mp.deliveryRows![1]], ask: { label: 'Ask about this item', onClick: onAsk } })
    expect(screen.getByText('+ delivery from KSh 250')).toBeInTheDocument()
    expect(screen.getByText('Pick up')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Change' })); expect(onAction).toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Ask about this item' })); expect(onAsk).toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Buy now' })).toBeInTheDocument()
    expect(screen.queryByTestId('buy-box-bar')).toBeNull()
  })
  it('on a phone keeps the card and adds a bar with the price in the button label', async () => {
    phone(); show(mp)
    expect(screen.getByTestId('buy-box-bar')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add to cart · KSh 2,400' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Change' })).toBeInTheDocument()
  })
  it('has no axe violations', async () => { const { container } = show(mp); expect(await axe(container)).toHaveNoViolations() })
  it('keeps the default look unchanged without look', () => { show(); expect(screen.queryByRole('button', { name: 'Change' })).toBeNull() })
})
