// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import * as entry from '../../../index'
import { JourneyTimeline } from './JourneyTimeline'
import type { JourneyStep, JourneyTimelineProps } from './JourneyTimeline.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const STEPS: JourneyStep[] = [
  { id: 'a', label: 'Paid', status: 'done', time: 'Today, 11:42' },
  { id: 'b', label: 'Seller confirms', status: 'current', content: <button type="button">Confirm it is available</button> },
  { id: 'c', label: 'Delivered', status: 'todo', time: 'Should not show' },
]

const ui = (props: Partial<JourneyTimelineProps> = {}) => (
  <MitumbaThemeProvider>
    <JourneyTimeline label="Order journey" steps={STEPS} {...props} />
  </MitumbaThemeProvider>
)

describe('JourneyTimeline', () => {
  it('is exported from the package entry', () => {
    expect(typeof (entry as Record<string, unknown>).JourneyTimeline).toBe('function')
  })

  it('is an ordered list with the given name and one item per step', () => {
    render(ui())
    const list = screen.getByRole('list', { name: 'Order journey' })
    expect(list.tagName).toBe('OL')
    expect(within(list).getAllByRole('listitem')).toHaveLength(3)
  })

  it('marks only the current step with aria-current="step"', () => {
    render(ui())
    const items = screen.getAllByRole('listitem')
    expect(items[0]).not.toHaveAttribute('aria-current')
    expect(items[1]).toHaveAttribute('aria-current', 'step')
    expect(items[2]).not.toHaveAttribute('aria-current')
  })

  it('says each status in text, not only in the dot', () => {
    render(ui())
    const [done, current, todo] = screen.getAllByRole('listitem')
    expect(done).toHaveTextContent('Paid, done')
    expect(current).toHaveTextContent('Seller confirms, current step')
    expect(todo).toHaveTextContent('Delivered, to do')
  })

  it('uses the given status words', () => {
    render(ui({ statusLabels: { done: 'finished' } }))
    expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('Paid, finished')
  })

  it('shows a time for finished steps only', () => {
    render(ui())
    expect(screen.getByText('Today, 11:42')).toBeInTheDocument()
    expect(screen.queryByText('Should not show')).toBeNull()
  })

  it('puts the slot inside the current item, after its name', () => {
    render(ui())
    const current = screen.getAllByRole('listitem')[1]
    const button = within(current).getByRole('button', { name: 'Confirm it is available' })
    expect(button).toBeInTheDocument()
    const text = current.textContent ?? ''
    expect(text.indexOf('Seller confirms')).toBeLessThan(text.indexOf('Confirm it is available'))
  })

  it('does not hide the step name when there is no slot', () => {
    render(ui({ steps: STEPS.map((s) => ({ ...s, content: undefined })) }))
    expect(screen.getByText('Seller confirms', { exact: false })).toBeVisible()
  })

  it('draws no connector after the last step and hides decoration from assistive tech', () => {
    const { container } = render(ui())
    expect(container.querySelectorAll('li > span[aria-hidden="true"]').length).toBeGreaterThan(0)
    const last = screen.getAllByRole('listitem')[2]
    expect(last.querySelectorAll(':scope > span[aria-hidden="true"]').length).toBe(1)
  })

  it('draws the sm size with its detail and no time column', () => {
    render(ui({ size: 'sm', steps: [{ id: 'a', label: 'Paid by Peter', status: 'done', detail: 'Thu 3 Dec, 09:00' }] }))
    expect(screen.getByText('Thu 3 Dec, 09:00')).toBeInTheDocument()
    expect(screen.getByRole('listitem')).toHaveTextContent('Paid by Peter, done')
  })

  it('draws the plan size with a when column', () => {
    render(ui({ size: 'plan', steps: [{ id: 'a', when: 'Day 2', label: 'You send it', detail: 'Confirm and pack.', status: 'todo' }] }))
    const item = screen.getByRole('listitem')
    expect(item).toHaveTextContent('Day 2')
    expect(item).toHaveTextContent('You send it, to do')
    expect(item).toHaveTextContent('Confirm and pack.')
  })

  it.each(['md', 'sm', 'plan'] as const)('has no accessibility violations at size %s', async (size) => {
    const { container } = render(ui({ size, steps: STEPS.map((s) => ({ ...s, when: 'Today' })) }))
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('JourneyTimeline look="marketplace"', () => {
  const steps: JourneyStep[] = [
    { id: 'a', label: 'Paid', status: 'done', time: 'Mon 28 Dec, 15:21', detail: 'M-Pesa receipt X1' },
    { id: 'b', label: 'In transit', status: 'current', time: 'Tue 29 Dec, 11:00', detail: 'On its way', content: <p>The open panel</p> },
    { id: 'c', label: 'Received', status: 'todo', time: 'never shown', detail: 'never shown' },
  ]
  const draw = () => render(<MitumbaThemeProvider><JourneyTimeline look="marketplace" label="Order journey" steps={steps} /></MitumbaThemeProvider>)
  it('shows the detail and time of done and current steps, the label of the open step, and the panel', () => {
    draw()
    expect(screen.getByText('M-Pesa receipt X1')).toBeInTheDocument()
    expect(screen.getByText('Mon 28 Dec, 15:21')).toBeInTheDocument()
    expect(screen.getByText('Tue 29 Dec, 11:00')).toBeInTheDocument()
    expect(screen.getByText('On its way')).toBeInTheDocument()
    expect(screen.getByText('In transit')).toBeInTheDocument()
    expect(screen.getByText('The open panel')).toBeInTheDocument()
  })
  it('keeps to-do steps plain and marks the current one', () => {
    draw()
    expect(screen.queryByText('never shown')).toBeNull()
    expect(screen.getAllByRole('listitem').find((li) => li.getAttribute('aria-current') === 'step')).toHaveTextContent('In transit')
  })
  it('has no axe violations', async () => {
    const { container } = draw()
    expect(await axe(container)).toHaveNoViolations()
  })
})
