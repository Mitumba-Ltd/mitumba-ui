// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SetupChecklist } from './SetupChecklist'
import type { SetupChecklistItem, SetupChecklistLabels, SetupChecklistProps } from './SetupChecklist.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const labels: SetupChecklistLabels = {
  title: 'Get ready to sell',
  progress: '{done} of {total} done',
  waitingChip: 'Checking',
  optional: 'optional',
  hide: 'Hide',
  readOnlyNote: "The owner is finishing setup. You can't change these.",
  seeAll: 'See all',
  next: 'Next: {item}',
  foldedTitle: "Almost ready: we're checking your ID",
  foldedDescription: 'Usually within 1 business day. Your other 3 steps are done.',
  businessDetails: 'Business details',
  readOnlyShort: 'The owner is finishing setup',
}

const items: SetupChecklistItem[] = [
  { id: 'phone', icon: 'phone_iphone', title: 'Verify your phone', description: 'A code by SMS', doneSummary: 'Verified · 0712 ••• 678', status: 'done', required: true },
  { id: 'payout', icon: 'payments', title: 'Add a payout number', description: 'Where your money goes', status: 'todo', required: true, actionLabel: 'Add', primary: true },
  { id: 'identity', icon: 'badge', title: 'Verify your identity', description: 'A photo of your ID', status: 'waiting', required: true },
  { id: 'terms', icon: 'handshake', title: 'Accept the seller terms', description: 'Fees and refunds', status: 'todo', required: true, actionLabel: 'Review' },
  { id: 'logo', icon: 'image', title: 'Add a shop logo', description: 'Buyers see it first', status: 'todo', required: false, actionLabel: 'Upload' },
]

const make = (over: Partial<SetupChecklistProps> = {}): SetupChecklistProps => ({
  items,
  variant: 'tiles',
  onAction: () => {},
  labels,
  ...over,
})
const wrap = (props: SetupChecklistProps) =>
  render(
    <MitumbaThemeProvider>
      <SetupChecklist {...props} />
    </MitumbaThemeProvider>,
  )

describe('SetupChecklist: counts and structure', () => {
  it('is a section named by the title', () => {
    wrap(make())
    expect(screen.getByRole('region', { name: 'Get ready to sell' })).toBeInTheDocument()
  })

  it('counts only required items done, out of required items', () => {
    wrap(make({ variant: 'list' }))
    expect(screen.getByText(/1 of 4 done · you can sell now, payouts need all 4/)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: '1 of 4 done' })).toBeInTheDocument()
  })

  it('names each item by its title and says its status in words', () => {
    wrap(make({ variant: 'list' }))
    const rows = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(rows).toHaveLength(5)
    expect(rows[0]).toHaveTextContent('Verify your phone, done')
    expect(rows[1]).toHaveTextContent('Add a payout number, to do')
    expect(rows[2]).toHaveTextContent('Verify your identity, checking')
  })
})

describe('SetupChecklist: tiles', () => {
  it('draws the heading with the short count and one tile per item on a laptop', () => {
    wrap(make({ compact: false }))
    expect(screen.getByRole('heading', { name: 'Get ready to sell · 1 of 4' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
    expect(getComputedStyle(screen.getByRole('list')).gridTemplateColumns).toBe('repeat(5, minmax(0, 1fr))')
  })

  it('draws two columns and only required items on a phone, with the Business details link', () => {
    const onSeeAll = vi.fn()
    wrap(make({ compact: true, onSeeAll }))
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
    expect(getComputedStyle(screen.getByRole('list')).gridTemplateColumns).toBe('repeat(2, minmax(0, 1fr))')
    fireEvent.click(screen.getByRole('button', { name: 'Business details' }))
    expect(onSeeAll).toHaveBeenCalledTimes(1)
  })

  it('shows the done summary, the Optional prefix and the Checking chip', () => {
    wrap(make({ compact: false }))
    expect(screen.getByText('Verified · 0712 ••• 678')).toBeInTheDocument()
    expect(screen.getByText('Optional · Buyers see it first')).toBeInTheDocument()
    expect(within(screen.getByTestId('item-identity')).getByText('Checking')).toBeInTheDocument()
    expect(within(screen.getByTestId('item-identity')).queryByRole('button')).toBeNull()
  })

  it('draws the done tile in greenTint, the optional one dashed, and the actions as pills', () => {
    wrap(make({ compact: false }))
    expect(getComputedStyle(screen.getByTestId('item-phone')).borderTopStyle).toBe('solid')
    expect(getComputedStyle(screen.getByTestId('item-phone')).backgroundColor).toBe('rgb(246, 251, 247)')
    expect(getComputedStyle(screen.getByTestId('item-logo')).borderTopStyle).toBe('dashed')
    const main = screen.getByRole('button', { name: 'Add' })
    const other = screen.getByRole('button', { name: 'Review' })
    expect(getComputedStyle(main).height).toBe('36px')
    expect(getComputedStyle(main).backgroundColor).toBe('rgb(44, 122, 62)')
    expect(getComputedStyle(other).backgroundColor).toBe('rgb(255, 255, 255)')
  })

  it('calls onAction with the item id', () => {
    const onAction = vi.fn()
    wrap(make({ onAction }))
    fireEvent.click(screen.getByRole('button', { name: 'Review' }))
    expect(onAction).toHaveBeenCalledWith('terms')
  })

  it('draws no actions and no focusable controls when read-only, and says so', () => {
    wrap(make({ readOnly: true, compact: false }))
    expect(screen.queryAllByRole('button')).toHaveLength(0)
    expect(screen.getByText('The owner is finishing setup')).toBeInTheDocument()
  })
})

describe('SetupChecklist: list', () => {
  it('shows actions, the done summary, optional marker and Hide', () => {
    const onHide = vi.fn()
    const onAction = vi.fn()
    wrap(make({ variant: 'list', compact: false, onHide, onAction }))
    expect(screen.getByText('Verified · 0712 ••• 678')).toBeInTheDocument()
    expect(screen.getByText(/· optional/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Hide' }))
    expect(onHide).toHaveBeenCalledWith('logo')
    fireEvent.click(screen.getByRole('button', { name: 'Add' }))
    expect(onAction).toHaveBeenCalledWith('payout')
  })

  it('strikes through a done title', () => {
    wrap(make({ variant: 'list', compact: false }))
    expect(getComputedStyle(screen.getByText('Verify your phone')).textDecoration).toContain('line-through')
  })

  it('stacks the action under the text on a phone', () => {
    wrap(make({ variant: 'list', compact: true }))
    expect(screen.queryByRole('button', { name: 'Hide' })).toBeNull()
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument()
  })

  it('draws one meter segment per required item, coloured by status', () => {
    wrap(make({ variant: 'list', compact: false }))
    const segments = Array.from(screen.getByRole('img', { name: '1 of 4 done' }).children)
    expect(segments.map((s) => s.getAttribute('data-status'))).toEqual(['done', 'todo', 'waiting', 'todo'])
    expect(getComputedStyle(segments[0]).width).toBe('26px')
    expect(getComputedStyle(segments[0]).height).toBe('6px')
  })

  it('shows the lock note and no actions when read-only', () => {
    wrap(make({ variant: 'list', readOnly: true }))
    expect(screen.getByText(labels.readOnlyNote)).toBeInTheDocument()
    expect(screen.queryAllByRole('button')).toHaveLength(0)
  })
})

describe('SetupChecklist: next', () => {
  it('names the first required item to do in lower case, with its action', () => {
    const onAction = vi.fn()
    wrap(make({ variant: 'next', compact: true, onAction }))
    expect(screen.getByRole('heading', { name: 'Next: add a payout number' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Add' }))
    expect(onAction).toHaveBeenCalledWith('payout')
    expect(getComputedStyle(screen.getByRole('button', { name: 'Add' })).height).toBe('44px')
  })

  it('shows the count and a See all link', () => {
    const onSeeAll = vi.fn()
    wrap(make({ variant: 'next', onSeeAll }))
    expect(screen.getByText('1 of 4 done')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'See all' }))
    expect(onSeeAll).toHaveBeenCalledTimes(1)
  })

  it('shows only the lock note when read-only', () => {
    wrap(make({ variant: 'next', readOnly: true }))
    expect(screen.getByText(labels.readOnlyNote)).toBeInTheDocument()
    expect(screen.queryAllByRole('button')).toHaveLength(0)
  })
})

describe('SetupChecklist: folded', () => {
  const waitingOnly = items.map((i) => (i.id === 'identity' ? i : { ...i, status: 'done' as const }))

  it('is one button with aria-expanded that opens the list', () => {
    wrap(make({ variant: 'folded', items: waitingOnly, compact: false }))
    const row = screen.getByRole('button', { name: new RegExp(labels.foldedTitle as string) })
    expect(row).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText(labels.foldedDescription as string)).toBeInTheDocument()
    fireEvent.click(row)
    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
  })

  it('shows the meter on a laptop only', () => {
    const { unmount } = wrap(make({ variant: 'folded', items: waitingOnly, compact: false }))
    expect(screen.getAllByRole('img')).toHaveLength(1)
    unmount()
    wrap(make({ variant: 'folded', items: waitingOnly, compact: true }))
    expect(screen.queryAllByRole('img')).toHaveLength(0)
  })
})

describe('SetupChecklist: accordion', () => {
  it('lists the items with no actions, a lock note when read-only and the Checking chip', () => {
    wrap(make({ variant: 'accordion', readOnly: true }))
    expect(screen.getByText(labels.readOnlyNote)).toBeInTheDocument()
    expect(screen.getByText('1 of 4 done')).toBeInTheDocument()
    expect(screen.getByText('Checking')).toBeInTheDocument()
    expect(screen.queryAllByRole('button')).toHaveLength(0)
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
  })
})

describe('SetupChecklist: states', () => {
  it('loading is a busy status region of skeletons', () => {
    wrap(make({ state: 'loading' }))
    const region = screen.getByRole('status', { name: 'Loading' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
  })

  it('error is an alert with a 44 px Try again button', () => {
    const onRetry = vi.fn()
    wrap(make({ state: 'error', errorMessage: "We couldn't load your setup steps.", onRetry, retryLabel: 'Try again' }))
    expect(screen.getByRole('alert')).toHaveTextContent("We couldn't load your setup steps.")
    const retry = screen.getByRole('button', { name: 'Try again' })
    expect(getComputedStyle(retry).height).toBe('44px')
    fireEvent.click(retry)
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('all done shows the card and dismisses from the close icon', () => {
    const onDismissAllDone = vi.fn()
    wrap(make({ state: 'allDone', allDoneTitle: "You're ready to sell", allDoneDescription: 'Payouts go to M-Pesa.', onDismissAllDone }))
    expect(screen.getByRole('heading', { name: "You're ready to sell" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }))
    expect(onDismissAllDone).toHaveBeenCalledTimes(1)
  })
})

describe('SetupChecklist: accessibility', () => {
  it.each(['tiles', 'list', 'next', 'folded', 'accordion'] as const)('has no violations in %s', async (variant) => {
    const { container } = wrap(make({ variant, onSeeAll: () => {}, onHide: () => {} }))
    expect(await axe(container)).toHaveNoViolations()
  })

  it.each(['loading', 'error', 'allDone'] as const)('has no violations in state %s', async (state) => {
    const { container } = wrap(make({ state, errorMessage: 'Could not load.', onRetry: () => {}, retryLabel: 'Try again', allDoneTitle: 'Ready', allDoneDescription: 'Done.', onDismissAllDone: () => {} }))
    expect(await axe(container)).toHaveNoViolations()
  })

  it('keeps every action reachable by keyboard', () => {
    wrap(make({ variant: 'list', compact: false, onHide: () => {} }))
    screen.getAllByRole('button').forEach((b) => {
      b.focus()
      expect(b).toHaveFocus()
    })
  })
})

describe('SetupChecklist numbered', () => {
  const numbered: SetupChecklistItem[] = [
    { id: 'shop', icon: 'storefront', title: 'Name your shop', description: 'Buyers see it first', doneSummary: 'Named', status: 'done', required: true },
    { id: 'listing', icon: 'add', title: 'List your first item', description: 'Photos and a price', status: 'todo', required: true, actionLabel: 'List an item', main: true },
    { id: 'payout', icon: 'payments', title: 'Add a payout destination', description: 'Where money goes', status: 'todo', required: true, actionLabel: 'Add' },
    { id: 'open', icon: 'public', title: 'Open your shop', description: 'Visible to buyers', status: 'locked', lockedReason: "Opens once you're verified", required: true },
  ]
  const numberedProps = (over: Partial<SetupChecklistProps> = {}) => make({ variant: 'numbered', items: numbered, compact: false, ...over })

  it('is an ordered list whose rows read their number, title and status', () => {
    wrap(numberedProps())
    const list = screen.getByRole('list')
    expect(list.tagName).toBe('OL')
    const rows = within(list).getAllByRole('listitem')
    expect(rows).toHaveLength(4)
    expect(rows[1]).toHaveTextContent('Step 2, List your first item')
    expect(rows[1]).toHaveTextContent('to do')
    expect(rows[0]).toHaveTextContent('done')
    expect(rows[3]).toHaveTextContent('locked')
  })

  it('shows the meter as a progressbar with the text of progress', () => {
    wrap(numberedProps({ progress: { done: 1, total: 4, text: '1 of 4 done' } }))
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuetext', '1 of 4 done')
    expect(bar).toHaveAttribute('aria-valuenow', '1')
    expect(bar).toHaveAttribute('aria-valuemax', '4')
  })

  it('builds the progress from the required items when none is passed', () => {
    wrap(numberedProps())
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '1 of 4 done')
  })

  it('tints the main row and draws its action solid, the others outlined', () => {
    wrap(numberedProps())
    const rows = screen.getAllByRole('listitem')
    expect(rows[1]).toHaveAttribute('data-main', 'true')
    expect(rows[2]).not.toHaveAttribute('data-main')
    expect(within(rows[1]).getByRole('button', { name: 'List an item' })).toBeInTheDocument()
    expect(within(rows[2]).getByRole('button', { name: 'Add' })).toBeInTheDocument()
  })

  it('shows Done on a done step and the reason on a locked step, neither focusable', () => {
    wrap(numberedProps())
    const rows = screen.getAllByRole('listitem')
    expect(rows[0]).toHaveTextContent('Done')
    expect(within(rows[0]).queryByRole('button')).toBeNull()
    expect(rows[3]).toHaveTextContent("Opens once you're verified")
    expect(within(rows[3]).queryByRole('button')).toBeNull()
  })

  it('calls onAction with the id and reaches both actions by keyboard', () => {
    const onAction = vi.fn()
    wrap(numberedProps({ onAction }))
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(2)
    buttons.forEach((b) => {
      b.focus()
      expect(b).toHaveFocus()
    })
    fireEvent.click(buttons[1])
    expect(onAction).toHaveBeenCalledWith('payout')
  })

  it('draws no actions when read-only', () => {
    wrap(numberedProps({ readOnly: true }))
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('leaves the other variants unchanged', () => {
    wrap(make({ variant: 'list', compact: false }))
    expect(screen.queryByRole('progressbar')).toBeNull()
  })

  it('has no axe violations', async () => {
    const { container } = wrap(numberedProps())
    expect(await axe(container)).toHaveNoViolations()
  })
})

