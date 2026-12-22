// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { ReviewReasons } from './ReviewReasons'
import type { ReviewReasonsProps } from './ReviewReasons.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const reasons = [
  { id: 'proof', title: 'Proof of stock', reason: 'The photos do not show the bale labels. Add a photo where we can read them.' },
  { id: 'business', title: 'Business', reason: 'The registration number does not match the business name.' },
]

function ui(over: Partial<ReviewReasonsProps> = {}) {
  return (
    <MitumbaThemeProvider>
      <ReviewReasons
        reasons={over.reasons ?? reasons}
        fixLabel="Fix"
        onFix={over.onFix ?? vi.fn()}
        fixedIds={over.fixedIds}
        fixedLabel={over.fixedLabel}
        headingLevel={over.headingLevel}
      />
    </MitumbaThemeProvider>
  )
}

describe('ReviewReasons', () => {
  it('is a list with a card per reason showing the title and the reason as given', () => {
    render(ui())
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByRole('heading', { level: 3, name: 'Proof of stock' })).toBeInTheDocument()
    expect(screen.getByText(/do not show the bale labels/)).toBeInTheDocument()
  })

  it('uses the heading level the page asks for', () => {
    render(ui({ headingLevel: 2 }))
    expect(screen.getByRole('heading', { level: 2, name: 'Business' })).toBeInTheDocument()
  })

  it('shows the reason as plain text, not markup', () => {
    render(ui({ reasons: [{ id: 'x', title: 'X', reason: '<b>bold</b> & more' }] }))
    expect(screen.getByText('<b>bold</b> & more')).toBeInTheDocument()
  })

  it('draws the card on warningLight with a warningBorder border, radius xl and warningText reason', () => {
    render(ui())
    const card = screen.getByRole('heading', { name: 'Business' }).closest('li') as HTMLElement
    expect(card).toHaveStyle({
      backgroundColor: tokens.colors.warningLight,
      borderRadius: `${tokens.radius.xl}px`,
      borderWidth: '1px',
      borderColor: tokens.colors.warningBorder,
      padding: `${tokens.spacing.basePlus}px ${tokens.spacing.lg}px`,
      gap: `${tokens.spacing.md}px`,
    })
    expect(screen.getByText(/registration number/)).toHaveStyle({ color: tokens.colors.warningText, lineHeight: '1.45' })
  })

  it('puts the cards mdPlus apart', () => {
    render(ui())
    expect(screen.getByRole('list')).toHaveStyle({ gap: `${tokens.spacing.mdPlus}px` })
  })

  it('names each link after its part and calls onFix with the id', () => {
    const onFix = vi.fn()
    render(ui({ onFix }))
    fireEvent.click(screen.getByRole('button', { name: 'Fix Proof of stock' }))
    expect(onFix).toHaveBeenCalledWith('proof')
    const link = screen.getByRole('button', { name: 'Fix Business' })
    expect(link).toHaveStyle({ color: tokens.colors.greenDark })
    const cs = getComputedStyle(link)
    expect(` ${cs.textDecoration}`).toContain('underline')
  })

  it('replaces the link with a check and "Fixed" on a fixed card, and keeps the card', () => {
    const onFix = vi.fn()
    render(ui({ onFix, fixedIds: ['proof'] }))
    expect(screen.queryByRole('button', { name: 'Fix Proof of stock' })).not.toBeInTheDocument()
    expect(screen.getByText('Fixed')).toBeInTheDocument()
    expect(screen.getByText('check_circle')).toHaveStyle({ width: '20px', color: tokens.colors.greenDark })
    expect(screen.getByText(/do not show the bale labels/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Fix Business' })).toBeInTheDocument()
  })

  it('takes a custom fixed label', () => {
    render(ui({ fixedIds: ['proof'], fixedLabel: 'Done' }))
    expect(screen.getByText('Done')).toBeInTheDocument()
  })

  it('renders nothing for no reasons', () => {
    render(ui({ reasons: [] }))
    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(ui({ fixedIds: ['business'] }))
    expect(await axe(container)).toHaveNoViolations()
  })
})
