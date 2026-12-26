// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import * as ui from '../../../index'
import { StatusChip } from '../StatusChip'
import { AddTile, DestinationCard } from './DestinationCard'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const wrap = (el: React.ReactElement) => render(<MitumbaThemeProvider>{el}</MitumbaThemeProvider>)

const LABEL = 'Mobile money · 0712 ••• 678'

describe('DestinationCard', () => {
  it('is an article named by its label', () => {
    wrap(<DestinationCard label={LABEL} icon="smartphone" state="other" />)
    expect(screen.getByRole('article', { name: LABEL })).toBeInTheDocument()
  })

  it('draws the default in the deep green with white text, an icon and a pill tag', () => {
    const { container } = wrap(<DestinationCard label={LABEL} holder="Wanjiru Kamau" icon="smartphone" state="default" tag="Default" />)
    const card = screen.getByRole('article')
    expect(card).toHaveStyle({ backgroundColor: colors.greenDark, color: colors.white, borderRadius: `${tokens.radius.cardLg}px`, minHeight: '170px', padding: '18px' })
    expect(container.querySelector('[data-icon="smartphone"]')).toHaveStyle({ width: '26px', height: '26px' })
    expect(screen.getByText(LABEL)).toHaveStyle({ fontSize: '20px', fontWeight: '800', letterSpacing: '0.02em' })
    expect(screen.getByText('Wanjiru Kamau')).toHaveStyle({ fontSize: '12.5px' })
    const tag = screen.getByTestId('destination-tag')
    expect(tag).toHaveTextContent('Default')
    expect(tag).toHaveStyle({ height: '24px', fontSize: '12px', fontWeight: '700' })
  })

  it('draws a pending destination white with a chip, a hold bar filled by the hours gone, and the words', () => {
    wrap(
      <DestinationCard
        label={LABEL}
        icon="account_balance"
        state="pending"
        tag={<StatusChip label="Becoming default Thu" tone="info" size="sm" />}
        hold={{ left: 47, total: 48, text: '47 h to go of 48' }}
        actions={<button type="button">Cancel change</button>}
      />,
    )
    const card = screen.getByRole('article')
    expect(card).toHaveStyle({ backgroundColor: colors.white })
    expect(screen.getByText('Becoming default Thu')).toBeInTheDocument()
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuetext', '47 h to go of 48')
    expect(bar).toHaveAttribute('aria-valuemax', '48')
    expect(bar).toHaveAttribute('aria-valuenow', '1')
    expect(bar).toHaveStyle({ height: '6px', backgroundColor: colors.backgroundSunken })
    expect(getComputedStyle(screen.getByTestId('destination-hold-fill')).width).toMatch(/^2\.08/)
    expect(screen.getByTestId('destination-hold-fill')).toHaveStyle({ backgroundColor: colors.info })
    expect(screen.getByText('47 h to go of 48')).toHaveStyle({ fontSize: '12px', fontWeight: '600' })
    expect(screen.getByRole('button', { name: 'Cancel change' })).toBeInTheDocument()
  })

  it('fills the bar nearly full with one hour left', () => {
    wrap(<DestinationCard label={LABEL} icon="account_balance" state="pending" hold={{ left: 1, total: 48, text: '1 h to go of 48' }} />)
    expect(getComputedStyle(screen.getByTestId('destination-hold-fill')).width).toMatch(/^97\.9/)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '47')
  })

  it('has no hold bar unless pending, and shows the actions of another destination', () => {
    wrap(<DestinationCard label={LABEL} icon="smartphone" state="other" hold={{ left: 1, total: 48, text: 'x' }} actions={<button type="button">Make default</button>} />)
    expect(screen.queryByRole('progressbar')).toBeNull()
    expect(screen.getByRole('button', { name: 'Make default' })).toBeInTheDocument()
    expect(screen.getByRole('article')).toHaveStyle({ backgroundColor: colors.white })
  })

  it('shows only what the caller passes', () => {
    wrap(<DestinationCard label="Bank · •••4410" icon="account_balance" state="other" />)
    expect(screen.getByText('Bank · •••4410')).toBeInTheDocument()
  })
})

describe('AddTile', () => {
  it('is a button named by its title, with a hint, a dashed border and a 170 px height', () => {
    const onClick = vi.fn()
    const { container } = wrap(<AddTile title="Add a payout destination" hint="Up to 5" onClick={onClick} />)
    const tile = screen.getByRole('button', { name: /Add a payout destination/ })
    expect(tile).toHaveAccessibleDescription('Up to 5')
    expect(tile).toHaveStyle({ minHeight: '170px', border: `2px dashed ${colors.border}`, borderRadius: `${tokens.radius.cardLg}px` })
    expect(container.querySelector('[data-icon="add_circle"]')).toHaveStyle({ width: '30px', color: colors.greenDark })
    expect(screen.getByText('Add a payout destination')).toHaveStyle({ fontSize: '15px', fontWeight: '800' })
    expect(screen.getByText('Up to 5')).toHaveStyle({ fontSize: '12px', color: colors.textSecondary })
    fireEvent.click(tile)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('takes the minimum height it is given', () => {
    wrap(<AddTile title="Add" minHeight={200} />)
    expect(screen.getByRole('button')).toHaveStyle({ minHeight: '200px' })
  })

  it('is a link with an href', () => {
    wrap(<AddTile title="Add a payout destination" href="/payouts/destinations/new" />)
    expect(screen.getByRole('link', { name: /Add a payout destination/ })).toHaveAttribute('href', '/payouts/destinations/new')
  })

  it('is disabled without acting, stays focusable, and its hint says why', () => {
    const onClick = vi.fn()
    wrap(<AddTile title="Add a payout destination" hint="You have 5 of 5. Remove one to add another." onClick={onClick} href="/x" disabled />)
    const tile = screen.getByRole('button', { name: /Add a payout destination/ })
    expect(tile).toHaveAttribute('aria-disabled', 'true')
    expect(tile).toHaveAccessibleDescription('You have 5 of 5. Remove one to add another.')
    expect(tile).toHaveStyle({ cursor: 'default' })
    expect(screen.queryByRole('link')).toBeNull()
    tile.focus()
    expect(tile).toHaveFocus()
    fireEvent.click(tile)
    expect(onClick).not.toHaveBeenCalled()
    expect(screen.getByText('You have 5 of 5. Remove one to add another.')).toHaveStyle({ color: colors.textSecondary })
  })
})

describe('DestinationCard exports', () => {
  it('are exported from the package entry', () => {
    expect(typeof (ui as Record<string, unknown>).DestinationCard).toBe('function')
    expect(typeof (ui as Record<string, unknown>).AddTile).toBe('function')
  })

  it('have no accessibility violations', async () => {
    const { container } = wrap(
      <>
        <DestinationCard label={LABEL} holder="Wanjiru Kamau" icon="smartphone" state="default" tag="Default" />
        <DestinationCard label="Bank · •••4410" icon="account_balance" state="pending" tag={<StatusChip label="Becoming default Thu" tone="info" size="sm" />} hold={{ left: 47, total: 48, text: '47 h to go of 48' }} actions={<button type="button">Cancel change</button>} />
        <DestinationCard label="Mobile money · 0733 ••• 111" icon="smartphone" state="other" actions={<button type="button">Make default</button>} />
        <AddTile title="Add a payout destination" hint="Up to 5" onClick={() => {}} />
        <AddTile title="Add a payout destination" hint="5 of 5" disabled />
      </>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})