// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import * as ui from '../../../index'
import { AgendaList } from './AgendaList'
import type { AgendaGroup } from './AgendaList.types'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const wrap = (el: React.ReactElement) => render(<MitumbaThemeProvider>{el}</MitumbaThemeProvider>)

const GROUPS: AgendaGroup[] = [
  {
    id: 'overdue',
    label: 'Overdue',
    tone: 'overdue',
    items: [{ id: 'o1', when: 'Since 12', kind: 'overdue', title: 'Hand over the kitenge dress', detail: 'Order 1042 · Achieng', action: <button type="button">Hand over</button>, href: '/orders/1042' }],
  },
  {
    id: 'today',
    label: 'Today',
    nowBeforeItemId: 't2',
    nowLabel: 'Now 2:58 pm',
    items: [
      { id: 't1', when: 'By 12', kind: 'task', title: 'Answer a quote', lead: { kind: 'photo', src: 'a.jpg' } },
      { id: 't2', when: 'By 4 pm', kind: 'task', title: 'Hand over the linen dress', detail: 'Order 1043', lead: { kind: 'photo' }, action: <button type="button">Hand over</button> },
      { id: 't3', when: '2–4 pm', kind: 'event', title: 'A rider collects order 1041', lead: { kind: 'icon', icon: 'local_shipping' } },
      { id: 't4', when: 'Thu', kind: 'event', title: 'Payout of KES 12,480 is sent', lead: { kind: 'icon', icon: 'payments', tone: 'money' } },
    ],
  },
]

describe('AgendaList', () => {
  it('is a region with a heading and a list per group', () => {
    wrap(<AgendaList label="Your day" groups={GROUPS} />)
    expect(screen.getByRole('region', { name: 'Your day' })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['Overdue', 'Today'])
    expect(screen.getByRole('region', { name: 'Overdue' })).toBeInTheDocument()
    expect(screen.getAllByRole('list')).toHaveLength(3)
  })

  it('draws the group label as an eyebrow, and an overdue group in the dark red', () => {
    wrap(<AgendaList label="Your day" groups={GROUPS} />)
    expect(screen.getByRole('heading', { name: 'Overdue' })).toHaveStyle({ textTransform: 'uppercase', color: colors.errorDark, padding: '12px 18px 4px' })
    expect(screen.getByRole('heading', { name: 'Today' })).toHaveStyle({ color: colors.textSecondary })
  })

  it('reads a row as its time, kind and title', () => {
    wrap(<AgendaList label="Your day" groups={GROUPS} />)
    const row = screen.getByText('Hand over the linen dress').closest('li') as HTMLElement
    expect(row).toHaveTextContent('By 4 pm')
    expect(row).toHaveTextContent('task')
    const event = screen.getByText('A rider collects order 1041').closest('li') as HTMLElement
    expect(event).toHaveTextContent('happens without you')
    const overdue = screen.getByRole('link', { name: /Hand over the kitenge dress/ })
    expect(overdue).toHaveAccessibleName('Since 12 , overdue, Hand over the kitenge dress')
  })

  it('colours the time, the rail and the title by kind', () => {
    wrap(<AgendaList label="Your day" groups={GROUPS} />)
    expect(screen.getByText('Since 12')).toHaveStyle({ color: colors.errorDark, fontSize: '12px', fontWeight: '700', width: '66px' })
    expect(screen.getByText('By 4 pm')).toHaveStyle({ color: colors.textPrimary })
    expect(screen.getByText('Thu')).toHaveStyle({ color: colors.textSecondary })
    const rails = screen.getAllByTestId('agenda-rail')
    expect(rails[0]).toHaveStyle({ width: '2px', backgroundColor: colors.error })
    expect(rails[2]).toHaveStyle({ backgroundColor: colors.warning })
    expect(rails[4]).toHaveStyle({ backgroundColor: colors.divider })
    expect(screen.getByText('Hand over the linen dress')).toHaveStyle({ fontSize: '13.5px', fontWeight: '700' })
    expect(screen.getByText('A rider collects order 1041')).toHaveStyle({ fontWeight: '600', color: colors.textSecondary })
    expect(screen.getByText('Order 1043')).toHaveStyle({ fontSize: '12px', fontWeight: '500', color: colors.textSecondary })
  })

  it('draws a photo and icon leads of 38 px', () => {
    wrap(<AgendaList label="Your day" groups={GROUPS} />)
    const leads = screen.getAllByTestId('agenda-lead')
    expect(leads).toHaveLength(4)
    expect(leads[0]).toHaveStyle({ width: '38px', height: '38px', borderRadius: '9px' })
    expect(leads[2]).toHaveStyle({ borderRadius: '50%', backgroundColor: colors.background, color: colors.textSecondary })
    expect(leads[3]).toHaveStyle({ backgroundColor: colors.greenLight, color: colors.greenDark })
  })

  it('draws the Now line before its item as a named separator', () => {
    wrap(<AgendaList label="Your day" groups={GROUPS} />)
    const now = screen.getByRole('separator', { name: 'Now 2:58 pm' })
    expect(now).toBeInTheDocument()
    const dress = screen.getByText('Hand over the linen dress')
    const answer = screen.getByText('Answer a quote')
    expect(answer.compareDocumentPosition(now)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    expect(now.compareDocumentPosition(dress)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
  })

  it('has no Now line without nowBeforeItemId', () => {
    wrap(<AgendaList label="Your day" groups={[GROUPS[0]]} />)
    expect(screen.queryByRole('separator')).toBeNull()
  })

  it('keeps the action a separate control from the row link', () => {
    wrap(<AgendaList label="Your day" groups={GROUPS} />)
    const action = screen.getAllByRole('button', { name: 'Hand over' })[0]
    expect(action.closest('a')).toBeNull()
    const link = screen.getByRole('link', { name: /Hand over the kitenge dress/ })
    expect(link).toHaveAttribute('href', '/orders/1042')
  })

  it('tightens on the phone: 56 px time column, 14 px padding, no actions', () => {
    wrap(<AgendaList label="Your day" groups={GROUPS} density="phone" />)
    expect(screen.getByText('By 4 pm')).toHaveStyle({ width: '56px' })
    expect((screen.getByText('By 4 pm').closest('li') as HTMLElement)).toHaveStyle({ paddingLeft: '14px', paddingTop: '8px' })
    expect(screen.queryAllByRole('button')).toHaveLength(0)
  })

  it('shows a footer under a divider', () => {
    wrap(<AgendaList label="Your day" groups={GROUPS} footer={<span>Thursday, Friday · 3 more</span>} />)
    const footer = screen.getByText('Thursday, Friday · 3 more').parentElement as HTMLElement
    expect(footer).toHaveStyle({ borderTop: `1px solid ${colors.divider}`, fontSize: '12.5px', fontWeight: '600' })
  })

  it('calls the action without following the link', () => {
    const onClick = vi.fn()
    wrap(<AgendaList label="Your day" groups={[{ id: 'g', label: 'Today', items: [{ id: 'a', when: 'By 4 pm', kind: 'task', title: 'Hand over', href: '/x', action: <button type="button" onClick={onClick}>Go</button> }] }]} />)
    fireEvent.click(screen.getByRole('button', { name: 'Go' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('is exported from the package entry', () => {
    expect(typeof (ui as Record<string, unknown>).AgendaList).toBe('function')
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap(<AgendaList label="Your day" groups={GROUPS} footer={<span>3 more</span>} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})