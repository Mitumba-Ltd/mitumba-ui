// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { StepList } from './StepList'
import type { StepListItem, StepListProps } from './StepList.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const ITEMS: StepListItem[] = [
  { id: 'a', label: 'About you', status: 'done', detail: 'Achieng � Kisumu' },
  { id: 'b', label: 'Your shop', status: 'current' },
  { id: 'c', label: 'Agree and open', status: 'todo' },
]

const ui = (props: Partial<StepListProps> = {}) => (
  <MitumbaThemeProvider>
    {/* eslint-disable-next-line react/jsx-props-no-spreading */}
    <StepList aria-label="Your steps" items={ITEMS} {...props} />
  </MitumbaThemeProvider>
)

describe('StepList', () => {
  it('is an ordered list with the given name and one item per step', () => {
    render(ui())
    const list = screen.getByRole('list', { name: 'Your steps' })
    expect(list.tagName).toBe('OL')
    expect(within(list).getAllByRole('listitem')).toHaveLength(3)
  })

  it('says each state in text', () => {
    render(ui())
    const [done, current, todo] = screen.getAllByRole('listitem')
    expect(done).toHaveTextContent('About you, done')
    expect(current).toHaveTextContent('Your shop, in progress')
    expect(todo).toHaveTextContent('Agree and open, to do')
  })

  it('draws the marks by shape: check, filled dot, empty ring', () => {
    const { container } = render(ui())
    expect([...container.querySelectorAll('[data-icon]')].map((e) => e.getAttribute('data-icon'))).toEqual([
      'check_circle',
      'radio_button_checked',
      'radio_button_unchecked',
    ])
    container.querySelectorAll('[data-icon]').forEach((e) => expect(e).toHaveAttribute('aria-hidden', 'true'))
  })

  it('shows the detail on the right', () => {
    render(ui())
    expect(screen.getByText('Achieng � Kisumu')).toBeInTheDocument()
  })

  it('shows a hidden spinner on a busy current step', () => {
    render(ui({ items: [{ id: 'r', label: 'Register check', status: 'current', busy: true }] }))
    expect(screen.getByTestId('step-spinner')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByRole('listitem')).toHaveTextContent('Register check, in progress')
  })

  it('numbers the steps in numbers mode', () => {
    render(ui({ marks: 'numbers' }))
    const items = screen.getAllByRole('listitem')
    expect(items.map((li) => li.firstElementChild?.textContent)).toEqual(['1', '2', '3'])
  })

  it('has no interactive rows', () => {
    render(ui())
    expect(screen.queryAllByRole('button')).toHaveLength(0)
    screen.getAllByRole('listitem').forEach((li) => expect(li).not.toHaveAttribute('tabindex'))
  })

  it('announces politely when a step becomes done', () => {
    const { container, rerender } = render(ui())
    const live = container.querySelector('[aria-live="polite"]')
    expect(live).toHaveTextContent('')
    rerender(ui({ items: [ITEMS[0], { ...ITEMS[1], status: 'done' }, { ...ITEMS[2], status: 'current' }] }))
    expect(live).toHaveTextContent('Your shop, done')
  })

  it('has no axe violations', async () => {
    const { container } = render(ui({ framed: true }))
    expect(await axe(container)).toHaveNoViolations()
  })
})
