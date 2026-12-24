// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SummaryCard } from './SummaryCard'
import type { SummaryCardProps, SummaryRow } from './SummaryCard.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const PHOTO = 'data:image/gif;base64,R0lGODlhAQABAAAAACw='
const stripRow: SummaryRow = {
  id: 'next',
  photo: { src: PHOTO, size: 44 },
  title: 'Adding to your cart next',
  line: 'Blue denim jacket, size M - 1,800',
}
const cardRow: SummaryRow = { id: 'item', photo: { src: PHOTO, size: 56 }, title: 'Blue denim jacket', line: 'Size M - 1,800' }

const ui = (p: Partial<SummaryCardProps>) => (
  <MitumbaThemeProvider>
    {/* eslint-disable-next-line react/jsx-props-no-spreading */}
    <SummaryCard rows={[stripRow]} aria-label="Next item" {...p} />
  </MitumbaThemeProvider>
)

describe('SummaryCard photo mark', () => {
  it('draws a decorative photo with the given size, and keeps the title and line', () => {
    const { container } = render(ui({ appearance: 'strip' }))
    const img = container.querySelector('img') as HTMLImageElement
    expect(img).toHaveAttribute('alt', '')
    expect(img).toHaveAttribute('width', '44')
    expect(img).toHaveAttribute('height', '44')
    expect(img).toHaveStyle({ objectFit: 'cover' })
    expect(img.parentElement).toHaveStyle({ width: '44px', height: '44px', borderRadius: '10px' })
    expect(screen.queryByRole('img')).toBeNull()
    const item = within(screen.getByRole('list', { name: 'Next item' })).getByRole('listitem')
    expect(item).toHaveTextContent('Adding to your cart next')
    expect(item).toHaveTextContent('Blue denim jacket, size M - 1,800')
  })

  it('falls back to the icon on earthLight when the photo fails to load, in the same box', () => {
    const { container } = render(ui({ appearance: 'strip', rows: [{ ...stripRow, photo: { src: PHOTO, size: 44, fallbackIcon: 'checkroom' } }] }))
    fireEvent.error(container.querySelector('img') as HTMLImageElement)
    expect(container.querySelector('img')).toBeNull()
    const fb = screen.getByTestId('summary-photo-fallback')
    expect(fb).toHaveAttribute('aria-hidden', 'true')
    expect(fb).toHaveStyle({ width: '44px', height: '44px', backgroundColor: '#F5EDE5', color: '#7D4A24' })
    expect(fb.querySelector('[data-icon="checkroom"]')).not.toBeNull()
  })

  it('falls back to the "image" icon when there is no src', () => {
    render(ui({ rows: [{ ...cardRow, photo: { src: null, size: 56 } }], appearance: 'card' }))
    expect(screen.getByTestId('summary-photo-fallback').querySelector('[data-icon="image"]')).not.toBeNull()
  })

  it('strip: grey, padding 10 12, radius 14, title 14 px', () => {
    render(ui({ appearance: 'strip' }))
    const list = screen.getByRole('list')
    expect(list).toHaveStyle({ padding: '10px 12px', borderRadius: '14px', backgroundColor: '#F7F7F5', border: '1px solid #EAEAE7' })
    expect(screen.getByText('Adding to your cart next')).toHaveStyle({ fontSize: '14px', fontWeight: '700' })
    expect(screen.getByText('Blue denim jacket, size M - 1,800')).toHaveStyle({ fontSize: '13px', textOverflow: 'ellipsis', whiteSpace: 'nowrap' })
  })

  it('card: white, padding 12, radius 16, 56 px photo with radius 12, title 15 px', () => {
    const { container } = render(ui({ appearance: 'card', rows: [cardRow] }))
    expect(screen.getByRole('list')).toHaveStyle({ padding: '12px', borderRadius: '16px', backgroundColor: '#FFFFFF' })
    expect(container.querySelector('img')?.parentElement).toHaveStyle({ width: '56px', height: '56px', borderRadius: '12px' })
    expect(screen.getByText('Blue denim jacket')).toHaveStyle({ fontSize: '15px', fontWeight: '700' })
  })

  it('keeps the default look and the edit link with a photo row', () => {
    const onEdit = vi.fn()
    render(ui({ rows: [{ ...cardRow, onEdit }], editLabel: 'Edit' }))
    expect(screen.getByRole('list')).toHaveAttribute('data-appearance', 'default')
    fireEvent.click(screen.getByRole('button', { name: 'Edit Blue denim jacket' }))
    expect(onEdit).toHaveBeenCalledTimes(1)
  })

  it('has no axe violations: strip, card, fallback', async () => {
    const a = render(ui({ appearance: 'strip' }))
    expect(await axe(a.container)).toHaveNoViolations()
    cleanup()
    const b = render(ui({ appearance: 'card', rows: [{ ...cardRow, photo: { size: 56 } }] }))
    expect(await axe(b.container)).toHaveNoViolations()
  })
})
