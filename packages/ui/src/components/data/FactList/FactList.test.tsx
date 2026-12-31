// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { FactList } from './FactList'
import type { FactListProps } from './FactList.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const items = [
  { icon: 'account_balance_wallet', label: 'Payouts to', value: 'Alpha Pay 0700 *** 678' },
  { icon: 'how_to_reg', label: 'Name check', value: 'Matched' },
]
const ui = (p: Partial<FactListProps> = {}) => (
  <MitumbaThemeProvider>
    {/* eslint-disable-next-line react/jsx-props-no-spreading */}
    <FactList items={items} aria-label="Your payout" {...p} />
  </MitumbaThemeProvider>
)

describe('FactList', () => {
  it('is a description list with a term and a description per row', () => {
    const { container } = render(ui())
    const dl = container.querySelector('dl') as HTMLElement
    expect(dl).toHaveAttribute('aria-label', 'Your payout')
    expect(dl.querySelectorAll('dt')).toHaveLength(2)
    expect(dl.querySelectorAll('dd')).toHaveLength(2)
    expect(screen.getByText('Name check').tagName).toBe('DT')
    expect(screen.getByText('Matched').tagName).toBe('DD')
    expect(screen.getByText('Payouts to').nextElementSibling).toHaveTextContent('Alpha Pay 0700 *** 678')
  })

  it('hides the icons from assistive tech and draws them 21 px in textSecondary', () => {
    render(ui())
    const icon = screen.getByText('how_to_reg')
    expect(icon).toHaveAttribute('aria-hidden', 'true')
    expect(icon).toHaveStyle({ width: '21px', color: tokens.colors.textSecondary })
  })

  it('draws the box and the label and value text', () => {
    const { container } = render(ui())
    expect(container.querySelector('dl')).toHaveStyle({
      backgroundColor: tokens.colors.background,
      borderRadius: `${tokens.radius.card}px`,
      padding: `${tokens.spacing.lg}px ${tokens.spacing.lgPlus}px`,
      gap: `${tokens.spacing.base}px`,
    })
    expect(screen.getByText('Name check')).toHaveStyle({ color: tokens.colors.textSecondary })
    expect(screen.getByText('Matched')).toHaveStyle({ color: tokens.colors.textPrimary, textAlign: 'right' })
  })

  it('lets the row wrap so a long value goes under its label', () => {
    render(ui())
    expect(screen.getByText('Name check').parentElement).toHaveStyle({ flexWrap: 'wrap' })
  })

  it('renders no rows for no items', () => {
    const { container } = render(ui({ items: [] }))
    expect(container.querySelectorAll('dt')).toHaveLength(0)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(ui())
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('FactList icons look', () => {
  it('draws a titled list of labels without values', () => {
    render(<MitumbaThemeProvider><FactList look="icons" title="We remove" items={[{ icon: 'lock', label: 'Past orders' }, { icon: 'lock', label: 'Reviews', value: 'x' }]} /></MitumbaThemeProvider>)
    expect(screen.getByRole('heading', { name: 'We remove' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.queryByText('x')).toBeNull()
  })
})
