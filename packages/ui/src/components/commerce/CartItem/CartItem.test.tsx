// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { MitumbaThemeProvider, mitumbaTheme } from '../../../theme'
import { MitumbaFormatProvider } from '../../../format'
import { CartItem } from './CartItem'
import type { CartItemProps } from './CartItem.types'
import type { HeadingLevel } from '../../../types/semantic'

expect.extend(toHaveNoViolations)

const HOST_FONT = '"Comic Sans MS", cursive'

const sampleProps: CartItemProps = {
  id: '1',
  imageUrl: 'https://test.com/image.jpg',
  title: 'ARTICLE 42453',
  subtitle: 'COLOR GREEN',
  status: 'IN STOCK',
  priceKes: 45000,
  size: 'XL',
  quantity: 1,
}

function renderCartItem(props: Partial<CartItemProps> = {}) {
  const merged = { ...sampleProps, ...props }
  return render(
    <MitumbaThemeProvider>
      <CartItem 
        id={merged.id}
        imageUrl={merged.imageUrl}
        title={merged.title}
        subtitle={merged.subtitle}
        status={merged.status}
        price={merged.price ?? merged.priceKes ?? 0}
        size={merged.size}
        quantity={merged.quantity}
        onRemove={merged.onRemove}
        onQuantityChange={merged.onQuantityChange}
        onSizeChange={merged.onSizeChange}
        sx={merged.sx}
        titleLevel={merged.titleLevel}
      />
    </MitumbaThemeProvider>,
  )
}

afterEach(cleanup)

describe('CartItem', () => {
  it('renders product information', () => {
    renderCartItem()

    expect(screen.getByText('ARTICLE 42453')).toBeInTheDocument()
    expect(screen.getByText('COLOR GREEN')).toBeInTheDocument()
    expect(screen.getByText('IN STOCK')).toBeInTheDocument()
    expect(screen.getByText(/45,000/)).toBeInTheDocument()
  })

  it('calls onRemove when the named remove button is clicked', () => {
    const onRemove = vi.fn()
    renderCartItem({ onRemove })

    fireEvent.click(screen.getByRole('button', { name: 'Remove ARTICLE 42453 from cart' }))
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it('renders custom metadata correctly', () => {
    renderCartItem({ size: 'S', quantity: 3 })

    // Selects render values, so they should be in the document
    expect(screen.getByText('S')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('labels the size and quantity controls per item', () => {
    renderCartItem()
    expect(screen.getByRole('group', { name: 'Size for ARTICLE 42453' })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Quantity for ARTICLE 42453' })).toBeInTheDocument()
  })

  it('exposes the availability status via role=status', () => {
    renderCartItem()
    expect(screen.getByRole('status')).toHaveTextContent('IN STOCK')
  })

  it('omits titleLevel by default, rendering a non-heading title element', () => {
    renderCartItem()
    expect(screen.getByText('ARTICLE 42453').tagName).toBe('P')
  })

  it.each([1, 2, 3, 4, 5, 6] as HeadingLevel[])('emits an h%s element when titleLevel is set', (level) => {
    renderCartItem({ titleLevel: level })
    expect(screen.getByText('ARTICLE 42453').tagName).toBe(`H${level}`)
  })

  it('inherits the host theme typography.fontFamily on the title (no inline override)', () => {
    const hostTheme = createTheme(mitumbaTheme, { typography: { fontFamily: HOST_FONT } })
    render(
      <ThemeProvider theme={hostTheme}>
        <CartItem id="1" imageUrl="/i.jpg" title="ARTICLE 42453" priceKes={45000} titleLevel={2} />
      </ThemeProvider>,
    )
    expect(screen.getByText('ARTICLE 42453').style.fontFamily).toBe('')
    expect(screen.getByText(/45,000/).style.fontFamily).toBe('')
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <CartItem id="1" imageUrl="/i.jpg" title="ARTICLE 42453" subtitle="COLOR GREEN" priceKes={45000} titleLevel={2} onRemove={vi.fn()} onQuantityChange={vi.fn()} onSizeChange={vi.fn()} availableSizes={['S', 'M', 'XL']} />
      </MitumbaThemeProvider>,
    )
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('still accepts the deprecated priceKes prop', () => {
    render(
      <MitumbaThemeProvider>
        <CartItem id="1" imageUrl="/i.jpg" title="ARTICLE 42453" priceKes={45000} />
      </MitumbaThemeProvider>,
    )
    expect(screen.getByText('KES 45,000')).toBeInTheDocument()
  })

  it('prefers price over priceKes', () => {
    render(
      <MitumbaThemeProvider>
        <CartItem id="1" imageUrl="/i.jpg" title="ARTICLE 42453" price={50000} priceKes={45000} />
      </MitumbaThemeProvider>,
    )
    expect(screen.getByText('KES 50,000')).toBeInTheDocument()
  })

  it('formats and labels the price in the provider currency', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaFormatProvider money={{ currencyCode: 'UGX', locale: 'en-UG' }}>
          <CartItem id="1" imageUrl="/i.jpg" title="ARTICLE 42453" price={5000} />
        </MitumbaFormatProvider>
      </MitumbaThemeProvider>,
    )
    expect(screen.getByText('UGX 5,000')).toBeInTheDocument()
    expect(screen.getByLabelText('Price: UGX 5,000')).toBeInTheDocument()
    expect(screen.queryByText(/KES/)).not.toBeInTheDocument()
  })

  it('shows no selection circle unless onSelectedChange is set', () => {
    render(
      <MitumbaThemeProvider>
        <CartItem id="1" imageUrl="/i.jpg" title="Denim jacket" price={1200} />
      </MitumbaThemeProvider>,
    )
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
  })

  it('is picked by default, and unpicks and picks the item from its circle', () => {
    const onSelectedChange = vi.fn()
    const { rerender } = render(
      <MitumbaThemeProvider>
        <CartItem id="1" imageUrl="/i.jpg" title="Denim jacket" price={1200} onSelectedChange={onSelectedChange} />
      </MitumbaThemeProvider>,
    )
    const circle = screen.getByRole('checkbox', { name: 'Include Denim jacket in this order' })
    expect(circle).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByAltText('Denim jacket').parentElement).toHaveStyle({ opacity: '1' })
    fireEvent.click(circle)
    expect(onSelectedChange).toHaveBeenLastCalledWith(false)

    rerender(
      <MitumbaThemeProvider>
        <CartItem id="1" imageUrl="/i.jpg" title="Denim jacket" price={1200} selected={false} onSelectedChange={onSelectedChange} />
      </MitumbaThemeProvider>,
    )
    expect(circle).toHaveAttribute('aria-checked', 'false')
    expect(screen.getByAltText('Denim jacket').parentElement).toHaveStyle({ opacity: '0.45' })
    fireEvent.click(circle)
    expect(onSelectedChange).toHaveBeenLastCalledWith(true)
  })

  it('has no axe violations with its selection circle', async () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <CartItem id="1" imageUrl="/i.jpg" title="Denim jacket" price={1200} selected={false} onSelectedChange={vi.fn()} />
      </MitumbaThemeProvider>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CartItem, the chosen cart line', () => {
  const base = { id: 'c1', imageUrl: '/a.jpg', title: 'Rust wrap dress', price: 2400 }
  const show = (extra = {}) => render(<MitumbaThemeProvider><CartItem {...base} {...extra} /></MitumbaThemeProvider>)

  it('shows a delivery estimate line', () => {
    show({ estimateLabel: 'Arrives Thursday' })
    expect(screen.getByTestId('cart-estimate')).toHaveTextContent('Arrives Thursday')
  })

  it('opens a menu in place of the close button and reports the chosen item', () => {
    const onMenuSelect = vi.fn()
    show({ menu: [{ id: 'save-for-later', label: 'Save for later' }, { id: 'remove', label: 'Remove' }], onMenuSelect })
    expect(screen.queryByRole('button', { name: /Remove Rust wrap dress from cart/ })).toBeNull()
    const button = screen.getByRole('button', { name: 'More: Rust wrap dress' })
    expect(button).toHaveAttribute('aria-haspopup', 'menu')
    fireEvent.click(button)
    fireEvent.click(screen.getByRole('menuitem', { name: 'Save for later' }))
    expect(onMenuSelect).toHaveBeenCalledWith('save-for-later')
  })

  it('has a stepper capped at the stock, with named buttons and an at-limit line', () => {
    const onQuantityChange = vi.fn()
    show({ quantityControl: 'stepper', quantity: 2, maxQuantity: 2, atLimitLabel: 'Only 2 left', onQuantityChange })
    expect(screen.getByRole('button', { name: 'Increase quantity of Rust wrap dress' })).toBeDisabled()
    expect(screen.getByTestId('cart-at-limit')).toHaveTextContent('Only 2 left')
    fireEvent.click(screen.getByRole('button', { name: 'Decrease quantity of Rust wrap dress' }))
    expect(onQuantityChange).toHaveBeenCalledWith(1)
  })

  it('does not go below one, and does not show the at-limit line under the limit', () => {
    show({ quantityControl: 'stepper', quantity: 1, maxQuantity: 3, atLimitLabel: 'Only 3 left' })
    expect(screen.getByRole('button', { name: 'Decrease quantity of Rust wrap dress' })).toBeDisabled()
    expect(screen.queryByTestId('cart-at-limit')).toBeNull()
  })

  it.each(['removed', 'saved'] as const)('shows the %s state with an Undo button announced politely', (state) => {
    const onUndo = vi.fn()
    show({ state, stateLabel: state === 'removed' ? 'Removed from your cart' : 'Saved for later', onUndo, undoLabel: 'Undo' })
    expect(screen.getByRole('status')).toHaveTextContent(state === 'removed' ? 'Removed from your cart' : 'Saved for later')
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }))
    expect(onUndo).toHaveBeenCalled()
    expect(screen.queryByText('Rust wrap dress')).toBeNull()
  })

  it('keeps today\'s look and controls without the new props', () => {
    show()
    expect(screen.getByRole('button', { name: 'Remove Rust wrap dress from cart' })).toBeInTheDocument()
    expect(screen.queryByTestId('cart-estimate')).toBeNull()
  })

  it('has no axe violations with the new controls', async () => {
    const { container } = show({ menu: [{ id: 'remove', label: 'Remove' }], quantityControl: 'stepper', estimateLabel: 'Arrives Thursday', dimmed: true })
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CartItem marketplace look', () => {
  const mp = (extra: Partial<CartItemProps> = {}) => render(<MitumbaThemeProvider><CartItem {...sampleProps} look="marketplace" {...extra} /></MitumbaThemeProvider>)
  it('has a quantity pill, a remove button and no size or quantity select', () => {
    const onRemove = vi.fn(); const onQ = vi.fn()
    mp({ onRemove, onQuantityChange: onQ, quantity: 1 })
    fireEvent.click(screen.getByRole('button', { name: /Increase quantity/ })); expect(onQ).toHaveBeenCalledWith(2)
    fireEvent.click(screen.getByRole('button', { name: /Remove ARTICLE/ })); expect(onRemove).toHaveBeenCalled()
    expect(screen.queryByText('SIZE')).toBeNull()
  })
  it('shows the price of one piece only above a quantity of one, and the menu replaces remove', () => {
    const onSel = vi.fn()
    mp({ quantity: 2, unitPriceLabel: 'each', menu: [{ id: 'remove', label: 'Remove' }], onMenuSelect: onSel })
    expect(screen.getByText('each')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Remove ARTICLE/ })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: /More: ARTICLE/ })); fireEvent.click(screen.getByRole('menuitem', { name: 'Remove' }))
    expect(onSel).toHaveBeenCalledWith('remove')
  })
  it('has no axe violations', async () => { const { container } = mp(); expect(await axe(container)).toHaveNoViolations() })
})

describe('CartItem dimmed (a line that cannot be ordered)', () => {
  const base = { id: 'x', imageUrl: 'https://placehold.co/50', title: 'Jeans', price: 1100, quantity: 2, onRemove: () => {}, onQuantityChange: () => {} }
  const renderIt = (props: Record<string, unknown>) => render(<MitumbaThemeProvider><CartItem {...base} {...props} /></MitumbaThemeProvider>)
  it.each(['default', 'marketplace'])('hides the stepper and the remove control in the %s look', (look) => {
    renderIt({ look, dimmed: true, quantityControl: 'stepper' })
    expect(screen.queryByRole('group', { name: /Quantity for Jeans/ })).toBeNull()
    expect(screen.queryByRole('button', { name: /Remove Jeans/ })).toBeNull()
    expect(screen.getByText('Jeans')).toBeInTheDocument()
  })
  it('keeps both on a line that is not dimmed', () => {
    renderIt({ look: 'marketplace' })
    expect(screen.getByRole('group', { name: /Quantity for Jeans/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Remove Jeans/ })).toBeInTheDocument()
  })
})
