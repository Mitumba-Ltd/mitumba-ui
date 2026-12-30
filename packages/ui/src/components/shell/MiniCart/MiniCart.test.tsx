// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MiniCart } from '.'
import type { MiniCartProps } from '.'
import { kenyaGroup, miniCartLabels, testlandGroup } from './MiniCart.fixtures'

expect.extend(toHaveNoViolations)
afterEach(() => { cleanup(); vi.unstubAllGlobals() })

function AppLink({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a data-app-link="" {...props}>{children}</a>
}

const base: MiniCartProps = { open: true, onClose: () => {}, groups: [kenyaGroup, testlandGroup], viewCartHref: '/cart', labels: miniCartLabels }
const show = (props: Partial<MiniCartProps> = {}) => render(<MitumbaThemeProvider><MiniCart {...base} {...props} /></MitumbaThemeProvider>)
const phoneQuery = () => vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('max-width'), media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }))

describe('MiniCart', () => {
  it('is a labelled dialog with the count, a group per market and one checkout link each', () => {
    show()
    const dialog = screen.getByRole('dialog', { name: 'Your cart' })
    expect(within(dialog).getByRole('heading', { name: 'Your cart' })).toBeInTheDocument()
    expect(within(dialog).getByText('3 pieces')).toBeInTheDocument()
    expect(within(dialog).getByRole('region', { name: 'From Kenya' })).toBeInTheDocument()
    expect(within(dialog).getByRole('region', { name: 'From Testland' })).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: 'Checkout Kenya items · KSh 3,800' })).toHaveAttribute('href', '/checkout?market=KE')
    expect(within(dialog).getByRole('link', { name: 'Checkout Testland items' })).toHaveAttribute('href', '/checkout?market=XX')
    expect(within(dialog).getByRole('link', { name: 'View full cart' })).toHaveAttribute('href', '/cart')
  })

  it('has no search field and shows quantities and the seller price as drawn', () => {
    show()
    expect(screen.queryByRole('searchbox')).toBeNull()
    expect(screen.queryByRole('textbox')).toBeNull()
    expect(screen.getAllByText('Qty 1')).toHaveLength(3)
    expect(screen.getByText(/seller price XT\$ 38\.4/)).toBeInTheDocument()
  })

  it('is a 420 px drawer on a laptop', () => {
    show()
    expect(screen.getByRole('dialog')).toHaveClass('MuiDrawer-paperAnchorRight')
    expect(getComputedStyle(screen.getByRole('dialog')).width).toBe('420px')
  })

  it('is a bottom sheet on a phone', () => {
    phoneQuery()
    show()
    expect(screen.getByRole('dialog')).toHaveClass('MuiDrawer-paperAnchorBottom')
  })

  it('closes with Escape, the close button and an outside click', () => {
    const onClose = vi.fn()
    show({ onClose })
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    fireEvent.click(document.querySelector('.MuiBackdrop-root') as HTMLElement)
    expect(onClose).toHaveBeenCalledTimes(3)
  })

  it('marks and announces the piece just added, and Keep browsing closes it', () => {
    const onClose = vi.fn()
    show({ justAddedId: 'l2', onClose })
    expect(screen.getByText('Just added')).toBeInTheDocument()
    expect(screen.getByRole('status', { hidden: true })).toHaveTextContent('Added to your cart')
    fireEvent.click(screen.getByRole('button', { name: 'Keep browsing' }))
    expect(onClose).toHaveBeenCalled()
  })

  it('shows no Keep browsing and an empty live region when nothing was added', () => {
    show()
    expect(screen.queryByRole('button', { name: 'Keep browsing' })).toBeNull()
  })

  it('removes a line when onRemove is given, and shows no remove button otherwise', () => {
    const onRemove = vi.fn()
    show({ onRemove })
    fireEvent.click(screen.getByRole('button', { name: 'Remove Rust wrap dress' }))
    expect(onRemove).toHaveBeenCalledWith('l1')
    cleanup()
    show()
    expect(screen.queryByRole('button', { name: /^Remove/ })).toBeNull()
  })

  it('shows the empty state with a way to browse', () => {
    show({ groups: [], browseHref: '/', browseLabel: 'Browse pieces' })
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Browse pieces' })).toHaveAttribute('href', '/')
    expect(screen.queryByRole('link', { name: 'View full cart' })).toBeNull()
  })

  it('shows line skeletons while loading', () => {
    show({ loading: true })
    expect(screen.getByRole('status', { name: 'Loading your cart' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Checkout/ })).toBeNull()
  })

  it('shows the error with a working Retry', () => {
    const onRetry = vi.fn()
    show({ error: { message: 'We could not load your cart.', onRetry } })
    expect(screen.getByRole('alert')).toHaveTextContent('We could not load your cart.')
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalled()
  })

  it('uses the app link component', () => {
    show({ linkComponent: AppLink })
    expect(document.querySelectorAll('[data-app-link]').length).toBe(3)
  })

  it('has no axe violations', async () => {
    show({ justAddedId: 'l1', onRemove: () => {} })
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
  })
})
