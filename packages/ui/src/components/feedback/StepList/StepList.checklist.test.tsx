// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { StepList } from './StepList'
import type { StepListItem } from './StepList.types'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const ITEMS: StepListItem[] = [
  { id: 'photos', label: 'Photos', status: 'done', description: '3 added; 3 or more help buyers decide' },
  { id: 'details', label: 'Title and category', status: 'done' },
  { id: 'price', label: 'A price of at least 50', status: 'blocked', description: 'Needed to publish' },
  { id: 'delivery', label: 'Delivery', status: 'todo', description: 'Choose how it ships' },
]

const wrap = (items: StepListItem[] = ITEMS) =>
  render(
    <MitumbaThemeProvider>
      <StepList aria-label="Before you publish" items={items} look="checklist" />
    </MitumbaThemeProvider>,
  )

describe('StepList checklist look', () => {
  it('is a list with one row per item, and each status is in text', () => {
    wrap()
    const list = screen.getByRole('list', { name: 'Before you publish' })
    const rows = within(list).getAllByRole('listitem')
    expect(rows).toHaveLength(4)
    expect(rows[0]).toHaveTextContent('Photos, done')
    expect(rows[2]).toHaveTextContent('A price of at least 50, blocks publishing')
    expect(rows[3]).toHaveTextContent('Delivery, to do')
  })

  it('draws a check, a red error, and an empty ring by shape, all 20 px and hidden from assistive tech', () => {
    const { container } = wrap()
    const icons = [...container.querySelectorAll('[data-icon]')] as HTMLElement[]
    expect(icons.map((i) => i.getAttribute('data-icon'))).toEqual(['check_circle', 'check_circle', 'error', 'radio_button_unchecked'])
    icons.forEach((i) => {
      expect(i).toHaveAttribute('aria-hidden', 'true')
      expect(i).toHaveStyle({ width: '20px', height: '20px' })
    })
    expect(icons[0]).toHaveStyle({ color: colors.greenDark })
    expect(icons[2]).toHaveStyle({ color: colors.error })
    expect(icons[3]).toHaveStyle({ color: colors.textTertiary })
  })

  it('sets done titles at 600 and to-do titles at 700, and a blocked title in the dark red', () => {
    wrap()
    expect(screen.getByText('Photos')).toHaveStyle({ fontSize: '13.5px', fontWeight: '600', color: colors.textPrimary })
    expect(screen.getByText('Delivery')).toHaveStyle({ fontSize: '13.5px', fontWeight: '700', color: colors.textPrimary })
    expect(screen.getByText('A price of at least 50')).toHaveStyle({ fontWeight: '700', color: colors.errorDark })
  })

  it('puts a 12 px grey line under a title', () => {
    wrap()
    expect(screen.getByText('Needed to publish')).toHaveStyle({ fontSize: '12px', color: colors.textSecondary })
  })

  it('has rows 7 px apart with no gap', () => {
    wrap()
    const rows = screen.getAllByRole('listitem')
    expect(rows[0]).toHaveStyle({ paddingTop: '7px', paddingBottom: '7px', gap: '10px' })
    expect(screen.getByRole('list')).toHaveStyle({ gap: '0px' })
  })

  it('leaves the default look unchanged', () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <StepList
          aria-label="Your steps"
          items={[
            { id: 'a', label: 'About you', status: 'done' },
            { id: 'b', label: 'Your shop', status: 'current' },
            { id: 'c', label: 'Agree and open', status: 'todo' },
          ]}
        />
      </MitumbaThemeProvider>,
    )
    expect([...container.querySelectorAll('[data-icon]')].map((e) => e.getAttribute('data-icon'))).toEqual(['check_circle', 'radio_button_checked', 'radio_button_unchecked'])
    expect(screen.getByRole('list')).toHaveStyle({ gap: `${tokens.spacing.md}px` })
  })

  it('draws a blocked step and a description in the default look too', () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <StepList aria-label="Steps" items={[{ id: 'a', label: 'Price', status: 'blocked', description: 'Needed to publish' }]} />
      </MitumbaThemeProvider>,
    )
    expect(container.querySelector('[data-icon="error"]')).not.toBeNull()
    expect(screen.getByText('Needed to publish')).toBeInTheDocument()
    expect(screen.getByRole('listitem')).toHaveTextContent('Price, blocks publishing')
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap()
    expect(await axe(container)).toHaveNoViolations()
  })
})