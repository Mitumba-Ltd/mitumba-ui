// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import * as ui from '../../../index'
import { StateFlow } from './StateFlow'
import type { FlowState, StateFlowProps } from './StateFlow.types'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const STATES: FlowState[] = [
  { key: 'escrow', label: 'In escrow', amount: 'KES 4,200', count: '3 orders', tone: 'info', href: '/payouts?state=escrow' },
  { key: 'hold', label: 'On hold', amount: 'KES 1,100', count: '1 order', tone: 'warn', href: '/payouts?state=hold' },
  { key: 'sent', label: 'Sent', amount: 'KES 12,480', count: '9 this month', tone: 'done', href: '/payouts?state=sent' },
  { key: 'failed', label: 'Failed', amount: 'KES 1,724', count: '1 order', tone: 'error' },
  { key: 'none', label: 'Returned', amount: 'KES 0', count: 'None now', tone: 'muted' },
]

const wrap = (props: Partial<StateFlowProps> = {}) =>
  render(
    <MitumbaThemeProvider>
      {/* eslint-disable-next-line react/jsx-props-no-spreading */}
      <StateFlow label="Where your money is" states={STATES} {...props} />
    </MitumbaThemeProvider>,
  )

describe('StateFlow flow layout', () => {
  it('is an ordered list named by its label, one item per state', () => {
    wrap()
    const list = screen.getByRole('list', { name: 'Where your money is' })
    expect(list.tagName).toBe('OL')
    expect(within(list).getAllByRole('listitem')).toHaveLength(5)
  })

  it('reads each state as its name, amount and count', () => {
    wrap()
    const items = screen.getAllByRole('listitem')
    expect(items[0]).toHaveTextContent('In escrow, KES 4,200, 3 orders')
    expect(items[3]).toHaveTextContent('Failed, KES 1,724, 1 order')
  })

  it('is a card of radius 18 with a hairline shadow and the cells sharing the width', () => {
    wrap()
    const list = screen.getByRole('list')
    expect(list).toHaveStyle({ borderRadius: `${tokens.radius.card}px`, overflow: 'hidden', display: 'grid' })
    expect(list.style.gridTemplateColumns || getComputedStyle(list).gridTemplateColumns).toContain('repeat(5')
  })

  it('draws a divider between cells and a 22 px chevron circle on every border but the first', () => {
    wrap()
    const cells = screen.getAllByTestId('state-cell')
    expect(cells[0]).toHaveStyle({ paddingTop: '14px', paddingLeft: '16px' })
    expect(cells[1]).toHaveStyle({ borderLeft: `1px solid ${colors.divider}` })
    const chevrons = screen.getAllByTestId('state-chevron')
    expect(chevrons).toHaveLength(4)
    chevrons.forEach((c) => {
      expect(c).toHaveAttribute('aria-hidden', 'true')
      expect(c).toHaveStyle({ width: '22px', height: '22px', left: '-11px' })
    })
  })

  it('colours the dot by tone, and a state with nothing in it is muted', () => {
    wrap()
    const dots = screen.getAllByTestId('state-dot')
    expect(dots[0]).toHaveStyle({ backgroundColor: colors.info })
    expect(dots[1]).toHaveStyle({ backgroundColor: colors.warning })
    expect(dots[2]).toHaveStyle({ backgroundColor: colors.green })
    expect(dots[3]).toHaveStyle({ backgroundColor: colors.error })
    expect(dots[4]).toHaveStyle({ backgroundColor: colors.border })
  })

  it('sets the amount in the tone colour, with the accessible grey for zero', () => {
    wrap()
    expect(screen.getByText('KES 4,200')).toHaveStyle({ fontSize: '18px', fontWeight: '800', color: colors.textPrimary })
    expect(screen.getByText('KES 1,100')).toHaveStyle({ color: colors.warningText })
    expect(screen.getByText('KES 1,724')).toHaveStyle({ color: colors.errorDark })
    expect(screen.getByText('KES 0')).toHaveStyle({ color: colors.textSecondary })
    expect(screen.getByText('In escrow')).toHaveStyle({ fontSize: '12px', fontWeight: '700' })
    expect(screen.getAllByText('3 orders')[0]).toHaveStyle({ fontSize: '11.5px', fontWeight: '500', color: colors.textSecondary })
  })

  it('fills the failed cell with the light red', () => {
    wrap()
    expect(screen.getAllByTestId('state-cell')[3]).toHaveStyle({ backgroundColor: colors.errorLight })
  })

  it('tightens at compact density', () => {
    wrap({ density: 'compact' })
    expect(screen.getAllByTestId('state-cell')[0]).toHaveStyle({ paddingTop: '12px' })
    expect(screen.getByText('KES 4,200')).toHaveStyle({ fontSize: '15px' })
  })

  it('shows no links on a laptop', () => {
    wrap()
    expect(screen.queryAllByRole('link')).toHaveLength(0)
  })
})

describe('StateFlow phone list', () => {
  it('is one row per state with a 4 x 30 colour bar', () => {
    wrap({ layout: 'list' })
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
    const bars = screen.getAllByTestId('state-bar')
    expect(bars[0]).toHaveStyle({ width: '4px', height: '30px', backgroundColor: colors.info })
    expect(bars[4]).toHaveStyle({ backgroundColor: colors.border })
    expect(screen.getByText('In escrow')).toHaveStyle({ fontSize: '13.5px', fontWeight: '700' })
    expect(screen.getByText('KES 4,200')).toHaveStyle({ fontSize: '14.5px', fontWeight: '800' })
  })

  it('makes a row with an href a link named by its name, count and amount, at least 48 px tall', () => {
    wrap({ layout: 'list' })
    const link = screen.getByRole('link', { name: /In escrow/ })
    expect(link).toHaveAttribute('href', '/payouts?state=escrow')
    expect(link).toHaveTextContent('In escrow')
    expect(link).toHaveTextContent('3 orders')
    expect(link).toHaveTextContent('KES 4,200')
    expect(link).toHaveStyle({ minHeight: '48px' })
    expect(screen.getAllByRole('link')).toHaveLength(3)
  })

  it('divides rows with a line', () => {
    wrap({ layout: 'list' })
    expect(screen.getAllByRole('listitem')[1]).toHaveStyle({ borderTop: `1px solid ${colors.divider}` })
  })
})

describe('StateFlow', () => {
  it('is exported from the package entry', () => {
    expect(typeof (ui as Record<string, unknown>).StateFlow).toBe('function')
  })

  it('has no accessibility violations in either layout', async () => {
    const flow = wrap()
    expect(await axe(flow.container)).toHaveNoViolations()
    flow.unmount()
    const list = wrap({ layout: 'list' })
    expect(await axe(list.container)).toHaveNoViolations()
  })
})