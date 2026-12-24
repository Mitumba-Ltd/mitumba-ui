// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaFormatProvider } from '../../../format/provider'
import { HeldOrderRow } from './HeldOrderRow'
import type { HeldOrderRowProps } from './HeldOrderRow.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const PHOTO = 'data:image/gif;base64,R0lGODlhAQABAAAAACw='
const props: HeldOrderRowProps = {
  title: 'Floral summer dress',
  photoSrc: PHOTO,
  buyer: 'Mercy W.',
  deliveredText: 'Delivered Monday 14 December',
  amount: 4250,
  heldLabel: 'Held',
}
const wrap = (over: Partial<HeldOrderRowProps> = {}, money?: { currencyCode: string; locale: string }) =>
  render(
    <MitumbaThemeProvider>
      <MitumbaFormatProvider money={money}>
        <ul aria-label="Coming to you">
          <li>
            <HeldOrderRow {...props} {...over} />
          </li>
        </ul>
      </MitumbaFormatProvider>
    </MitumbaThemeProvider>,
  )

describe('HeldOrderRow', () => {
  it('reads in order: title, buyer and delivery, amount, chip', () => {
    wrap({ compact: false })
    const row = screen.getByTestId('held-order-row')
    const textContent = row.textContent ?? ''
    const order = ['Floral summer dress', 'Mercy W. \u00b7 Delivered Monday 14 December', '4,250', 'Held'].map((t) => textContent.indexOf(t))
    order.forEach((i) => expect(i).toBeGreaterThanOrEqual(0))
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })

  it('formats the amount with the provider money format, not a fixed currency', () => {
    wrap({}, { currencyCode: 'UGX', locale: 'en-UG' })
    const amount = screen.getByTestId('held-order-amount').textContent ?? ''
    expect(amount).toMatch(/UGX|USh/)
    expect(amount).toContain('4,250')
  })

  it('draws the chosen look: padding 14 20, radius 18, white, divider border; chip 22 px on warningLight', () => {
    wrap({ compact: false })
    expect(screen.getByTestId('held-order-row')).toHaveStyle({
      paddingTop: '14px',
      paddingLeft: '20px',
      paddingRight: '20px',
      borderRadius: '18px',
      backgroundColor: '#FFFFFF',
      border: '1px solid #EAEAE7',
    })
    expect(screen.getByTestId('held-order-chip')).toHaveStyle({ height: '22px', borderRadius: '11px', backgroundColor: '#FEF3E2', color: '#A04A06', fontSize: '12px' })
    expect(screen.getByText('Floral summer dress')).toHaveStyle({ fontSize: '14.5px', fontWeight: '700', textOverflow: 'ellipsis', whiteSpace: 'nowrap' })
    expect(screen.getByTestId('held-order-amount')).toHaveStyle({ fontSize: '15px', fontWeight: '800', whiteSpace: 'nowrap' })
  })

  it('uses 16 px side padding when compact', () => {
    wrap({ compact: true })
    expect(screen.getByTestId('held-order-row')).toHaveStyle({ paddingLeft: '16px', paddingRight: '16px' })
  })

  it('shows a decorative 48 px photo, and the fallback icon when it fails to load', () => {
    const { container } = wrap({ fallbackIcon: 'checkroom' })
    const img = container.querySelector('img') as HTMLImageElement
    expect(img).toHaveAttribute('alt', '')
    expect(img).toHaveAttribute('width', '48')
    expect(img.parentElement).toHaveStyle({ width: '48px', height: '48px', borderRadius: '12px' })
    fireEvent.error(img)
    const fb = screen.getByTestId('held-order-photo-fallback')
    expect(fb).toHaveStyle({ width: '48px', height: '48px', backgroundColor: '#F5EDE5', color: '#7D4A24' })
    expect(fb.querySelector('[data-icon="checkroom"]')).not.toBeNull()
  })

  it('shows the "image" fallback with no photo', () => {
    wrap({ photoSrc: null })
    expect(screen.getByTestId('held-order-photo-fallback').querySelector('[data-icon="image"]')).not.toBeNull()
  })

  it('is static without onPress: no button', () => {
    wrap()
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('is one native button with onPress, named by its content, and fires on click (Enter and Space activate native buttons)', () => {
    const onPress = vi.fn()
    wrap({ onPress })
    const button = screen.getByRole('button', { name: /Floral summer dress/ })
    expect(button.tagName).toBe('BUTTON')
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAccessibleName(expect.stringContaining('Held'))
    button.focus()
    expect(button).toHaveFocus()
    fireEvent.click(button)
    expect(onPress).toHaveBeenCalledTimes(1)
    expect(button).toHaveStyle({ minHeight: '48px' })
  })

  it('has no axe violations, static and pressable, with and without a photo', async () => {
    const a = wrap()
    expect(await axe(a.container)).toHaveNoViolations()
    cleanup()
    const b = wrap({ onPress: () => {}, photoSrc: null })
    expect(await axe(b.container)).toHaveNoViolations()
  })
})
