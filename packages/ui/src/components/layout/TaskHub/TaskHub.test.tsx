// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { TaskHub } from './TaskHub'
import type { TaskHubProps, TaskHubTask } from './TaskHub.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const tasks = (done: number): TaskHubTask[] =>
  [
    ['you', 'About you', 'person', 'Wanjiru Kamau · Nairobi'],
    ['shop', 'Your shop', 'storefront', 'Kamau Threads'],
    ['terms', 'Seller agreement', 'handshake', 'Fees, handover and refunds'],
  ].map(([id, title, icon, value], i) => {
    let status: TaskHubTask['status'] = 'todo'
    let summary = 'To do'
    if (i < done) {
      status = 'done'
      summary = value
    } else if (i === done) {
      status = 'now'
      summary = 'Not finished'
    }
    return { id, title, icon, status, summary }
  })

const make = (done: number, over: Partial<TaskHubProps> = {}): TaskHubProps => ({
  title: 'Open your shop',
  description: 'Three tasks, in any order. Saved as you go.',
  tasks: tasks(done),
  onOpenTask: () => {},
  action: { label: 'Open my shop', icon: 'storefront', disabled: done < 3, onClick: () => {} },
  ...over,
})
const wrap = (props: TaskHubProps) =>
  render(
    <MitumbaThemeProvider>
      <TaskHub {...props} />
    </MitumbaThemeProvider>,
  )

describe('TaskHub', () => {
  it('lists the tasks as buttons in a list, each named by its title and summary', () => {
    wrap(make(1))
    const list = screen.getByRole('list')
    expect(within(list).getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByRole('button', { name: 'About you, Wanjiru Kamau · Nairobi' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Your shop, Not finished' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Seller agreement, To do' })).toBeInTheDocument()
  })

  it('names the ring by the count and repeats it in text', () => {
    wrap(make(1))
    expect(screen.getByRole('img', { name: '1 of 3 done' })).toBeInTheDocument()
    expect(screen.getByText(/1 of 3 done\./)).toBeInTheDocument()
    expect(screen.getByText('1/3')).toBeInTheDocument()
  })

  it('draws the arc from the done count: none, a third, all', () => {
    const len = 2 * Math.PI * (58 / 2 - 5)
    const dash = (n: number) => {
      const { unmount } = wrap(make(n))
      const v = screen.getByTestId('task-hub-arc').getAttribute('stroke-dasharray')
      unmount()
      return Number(v?.split(' ')[0])
    }
    expect(dash(0)).toBe(0)
    expect(dash(1)).toBeCloseTo(len / 3, 5)
    expect(dash(3)).toBeCloseTo(len, 5)
  })

  it('shows a check on done rows and the task icon on the others', () => {
    wrap(make(1))
    expect(screen.getAllByTestId('task-done-icon')).toHaveLength(1)
    expect(screen.getAllByTestId('task-icon')).toHaveLength(2)
    expect(screen.getByTestId('task-done-icon').querySelector('[data-icon="check"]')).not.toBeNull()
  })

  it('opens a task by id on press, in any order, from real buttons that take focus in turn', () => {
    const onOpenTask = vi.fn()
    wrap(make(0, { onOpenTask }))
    const rows = screen.getAllByRole('button').slice(0, 3)
    rows.forEach((row) => {
      expect(row.tagName).toBe('BUTTON')
      expect(row).toHaveAttribute('type', 'button')
      row.focus()
      expect(row).toHaveFocus()
    })
    fireEvent.click(screen.getByRole('button', { name: /^Seller agreement/ }))
    expect(onOpenTask).toHaveBeenLastCalledWith('terms')
    fireEvent.click(screen.getByRole('button', { name: /^About you/ }))
    expect(onOpenTask).toHaveBeenLastCalledWith('you')
    expect(onOpenTask).toHaveBeenCalledTimes(2)
  })

  it('keeps the main action disabled but focusable, with the reason, until all are done', () => {
    const onClick = vi.fn()
    wrap(make(2, { action: { label: 'Open my shop', icon: 'storefront', disabled: true, onClick }, disabledReason: 'Finish all three tasks' }))
    const button = screen.getByRole('button', { name: 'Open my shop' })
    expect(button).toHaveAttribute('aria-disabled', 'true')
    expect(button).not.toBeDisabled()
    expect(button).toHaveAccessibleDescription('Finish all three tasks')
    button.focus()
    expect(button).toHaveFocus()
    fireEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('enables the main action at 3/3 and calls it', () => {
    const onClick = vi.fn()
    wrap(make(3, { action: { label: 'Open my shop', icon: 'storefront', onClick } }))
    const button = screen.getByRole('button', { name: 'Open my shop' })
    expect(button).not.toHaveAttribute('aria-disabled')
    expect(button).not.toHaveAccessibleDescription('Finish all tasks')
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('img', { name: '3 of 3 done' })).toBeInTheDocument()
  })

  it('uses the chosen design sizes', () => {
    wrap(make(0))
    expect(getComputedStyle(screen.getByRole('heading', { level: 2 })).fontSize).toBe('19px')
    expect(getComputedStyle(screen.getByText('Your shop')).fontWeight).toBe('700')
    expect(getComputedStyle(screen.getByText('Your shop')).fontSize).toBe('15px')
  })

  it('draws no chip unless a task has one', () => {
    wrap(make(1))
    expect(screen.queryByTestId('task-chip')).toBeNull()
  })

  it('shows a red chip by default and reads it in the row name', () => {
    const t = tasks(1)
    t[1] = { ...t[1], chip: { label: 'Needs adding' } }
    wrap(make(1, { tasks: t }))
    const chip = screen.getByTestId('task-chip')
    expect(chip).toHaveTextContent('Needs adding')
    expect(chip).toHaveAttribute('data-tone', 'error')
    expect(screen.getByRole('button', { name: 'Your shop, Needs adding, Not finished' })).toBeInTheDocument()
    expect(screen.getAllByTestId('task-chip')).toHaveLength(1)
  })

  it('takes another tone and keeps the row pressable', () => {
    const onOpenTask = vi.fn()
    const t = tasks(0)
    t[2] = { ...t[2], chip: { label: 'Review', tone: 'warning' } }
    wrap(make(0, { tasks: t, onOpenTask }))
    expect(screen.getByTestId('task-chip')).toHaveAttribute('data-tone', 'warning')
    fireEvent.click(screen.getByRole('button', { name: /Seller agreement/ }))
    expect(onOpenTask).toHaveBeenCalledWith('terms')
  })

  it('has no accessibility violations with a chip', async () => {
    const t = tasks(1)
    t[1] = { ...t[1], chip: { label: 'Needs adding' } }
    const { container } = wrap(make(1, { tasks: t }))
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap(make(1))
    expect(await axe(container)).toHaveNoViolations()
  })
})
