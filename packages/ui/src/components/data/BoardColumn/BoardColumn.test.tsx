// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading, react/function-component-definition */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { DeadlineChip, StatusChip } from '../StatusChip'
import * as entry from '../../../index'
import { Board, BoardCard, BoardColumn } from './BoardColumn'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const wrap = (ui: React.ReactElement) => render(<MitumbaThemeProvider>{ui}</MitumbaThemeProvider>)

const card = (n: number, extra: Partial<React.ComponentProps<typeof BoardCard>> = {}) => (
  <BoardCard
    key={n}
    href={`/orders/${n}`}
    title="Linen wrap dress"
    line={'Achieng O. \u00b7 1,400'}
    status={<StatusChip label="Paid" tone="done" />}
    deadline={<DeadlineChip label="3 h left" tone="urgent" />}
    {...extra}
  />
)

describe('Board', () => {
  it('is a named region and a horizontal scroll container', () => {
    wrap(<Board label="Orders by holder"><BoardColumn title="Needs you" count={1}>{card(1)}</BoardColumn></Board>)
    const region = screen.getByRole('region', { name: 'Orders by holder' })
    expect(region).toHaveStyle({ overflowX: 'auto' })
    expect(region).toHaveAttribute('tabindex', '0')
  })
})

describe('BoardColumn', () => {
  it('names the lane by its title and count, with a list of cards', () => {
    wrap(<BoardColumn title="Needs you" count={2} countTone="warn">{[card(1), card(2)]}</BoardColumn>)
    const lane = screen.getByRole('region', { name: /Needs you/ })
    expect(within(lane).getByRole('heading', { level: 2 })).toHaveTextContent('Needs you2, 2')
    expect(within(lane).getAllByRole('listitem')).toHaveLength(2)
    expect(lane).toHaveStyle({ width: '228px' })
  })

  it('uses the wider lane and a different heading level', () => {
    wrap(<BoardColumn title="Packing" count={1} width={260} headingLevel={3}>{card(1)}</BoardColumn>)
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: /Packing/ })).toHaveStyle({ width: '260px' })
  })

  it('hides an empty lane by default', () => {
    const { container } = wrap(<BoardColumn title="Disputes" count={0} />)
    expect(container.querySelector('section')).toBeNull()
  })

  it('keeps an empty lane with its text when asked', () => {
    wrap(<BoardColumn title="Disputes" count={0} hideWhenEmpty={false} emptyText="Nothing here">{null}</BoardColumn>)
    expect(screen.getByText('Nothing here')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Disputes/ })).toBeInTheDocument()
    expect(screen.queryByRole('list')).toBeNull()
  })
})

describe('BoardCard', () => {
  it('is one link named by title, line, status and deadline in order', () => {
    wrap(<BoardColumn title="Needs you" count={1}>{card(7)}</BoardColumn>)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/orders/7')
    expect(link).toHaveAccessibleName('Linen wrap dress Achieng O. \u00b7 1,400 Paid 3 h left')
  })

  it('draws the overdue border in the overdue colour', () => {
    wrap(<BoardColumn title="Needs you" count={2}>{[card(1, { overdue: true }), card(2)]}</BoardColumn>)
    const [overdue, normal] = screen.getAllByRole('link')
    expect(overdue).toHaveStyle({ borderColor: tokens.colors.overdueBorder })
    expect(normal).toHaveStyle({ borderColor: tokens.colors.divider })
  })

  it('renders a router link component', () => {
    const Fake = ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => <a data-fake href={href} {...rest}>{children}</a>
    wrap(<BoardColumn title="Needs you" count={1}>{card(3, { linkComponent: Fake })}</BoardColumn>)
    expect(screen.getByRole('link')).toHaveAttribute('data-fake')
  })

  it('names the photo only when it has alt text', () => {
    wrap(<BoardColumn title="Needs you" count={2}>{[card(1, { photo: { src: 'a.jpg', alt: 'A dress' } }), card(2, { photo: { src: 'b.jpg' } })]}</BoardColumn>)
    expect(screen.getAllByRole('img')).toHaveLength(1)
    expect(screen.getByAltText('A dress')).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap(
      <Board label="Orders by holder">
        <BoardColumn title="Needs you" count={2} countTone="warn">{[card(1, { overdue: true }), card(2)]}</BoardColumn>
        <BoardColumn title="Packing" count={0} hideWhenEmpty={false} emptyText="Nothing here" />
      </Board>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('package entry', () => {
  it.each(['Board', 'BoardColumn', 'BoardCard'])('%s is exported from the @mitumba/ui entry point', (name) => {
    expect(typeof (entry as Record<string, unknown>)[name]).toBe('function')
  })
})


