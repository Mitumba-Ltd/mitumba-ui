// @vitest-environment jsdom
// jsdom has no layout, so these tests check the CSS that keeps the spoken status inside its item. The real
// proof is a browser at 320 and 375 px (see the LongTextPhone320 and LongTextPhone375 stories).
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { MitumbaThemeProvider } from '../../../theme'
import { SetupChecklist } from './SetupChecklist'
import type { SetupChecklistItem, SetupChecklistLabels, SetupChecklistProps } from './SetupChecklist.types'

afterEach(() => cleanup())

const labels: SetupChecklistLabels = {
  title: 'Get ready to sell',
  progress: '{done} of {total} done',
  waitingChip: 'Checking',
  optional: 'optional',
  hide: 'Hide',
  readOnlyNote: 'The owner is finishing setup.',
  seeAll: 'See all',
  next: 'Next: {item}',
  foldedTitle: 'Almost ready',
  foldedDescription: 'Usually within 1 business day.',
}
const items: SetupChecklistItem[] = [
  { id: 'phone', icon: 'phone_iphone', title: 'Verify your phone', description: 'A code by SMS', doneSummary: 'Verified', status: 'done', required: true },
  { id: 'payout', icon: 'payments', title: 'Add a payout number', description: 'Where your money goes', status: 'todo', required: true, actionLabel: 'Add', primary: true },
  { id: 'identity', icon: 'badge', title: 'Verify your identity', description: 'A photo of your ID', status: 'waiting', required: true },
]

const variantsWithStatus: SetupChecklistProps['variant'][] = ['tiles', 'list', 'accordion']

describe('SetupChecklist keeps the spoken status inside its item', () => {
  variantsWithStatus.forEach((variant) => {
    ;[true, false].forEach((compact) => {
      it(`${variant}${compact ? ' (compact)' : ''}: every status span is 1 x 1 px inside a positioned item`, () => {
        render(
          <MitumbaThemeProvider>
            <SetupChecklist items={items} variant={variant} labels={labels} compact={compact} onAction={() => {}} />
          </MitumbaThemeProvider>,
        )
        const shown = compact && variant === 'tiles' ? items.filter((i) => i.required) : items
        shown.forEach((item) => {
          const li = screen.getByTestId(`item-${item.id}`)
          expect(li).toHaveStyle({ position: 'relative' })
          const spoken = Array.from(li.querySelectorAll('span')).filter((s) => s.textContent?.startsWith(', '))
          expect(spoken).toHaveLength(1)
          expect(spoken[0]).toHaveStyle({ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' })
        })
      })
    })
  })

  it('folded and next have no status span to contain', () => {
    ;(['folded', 'next'] as const).forEach((variant) => {
      const { container, unmount } = render(
        <MitumbaThemeProvider>
          <SetupChecklist items={items} variant={variant} labels={labels} compact onAction={() => {}} />
        </MitumbaThemeProvider>,
      )
      const spoken = Array.from(container.querySelectorAll('span')).filter((s) => s.textContent?.startsWith(', '))
      expect(spoken).toHaveLength(0)
      unmount()
    })
  })
})
