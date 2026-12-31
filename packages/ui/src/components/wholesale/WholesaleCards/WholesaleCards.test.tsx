// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { RequestCard, SavedAlertCard, WholesalerHeader } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const wrap = (node: React.ReactElement) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)

describe('RequestCard', () => {
  const base = { title: 'Ladies summer mix, 5 bales', subtitle: 'Asked 2 days ago', progress: { step: 2, steps: ['Sent', 'Answered', 'Chosen'] }, quoteCountLabel: '3 quotes', lowestPriceLabel: 'from KSh 16,000', statusLabel: 'Answered', tone: 'answered' as const, action: { label: 'Compare', href: '/wholesale/requests/1' }, lastLine: 'Last quote 2 hours ago' }
  it.each(['open', 'answered', 'chosen', 'ended'] as const)('shows the %s tone with the status in text', (tone) => {
    wrap(<RequestCard {...base} tone={tone} statusLabel={`Status ${tone}`} />)
    expect(screen.getByRole('article')).toHaveAttribute('data-tone', tone)
    expect(screen.getByText(`Status ${tone}`)).toBeInTheDocument()
  })
  it('has a meter with the step as a value and text, one primary link, the quotes and the last line', () => {
    wrap(<RequestCard {...base} />)
    const meter = screen.getByRole('meter')
    expect(meter).toHaveAttribute('aria-valuenow', '2')
    expect(meter).toHaveAttribute('aria-valuetext', 'Answered')
    expect(screen.getByRole('link', { name: 'Compare' })).toHaveAttribute('href', '/wholesale/requests/1')
    expect(screen.getByText('from KSh 16,000')).toBeInTheDocument()
    expect(screen.getByText('Last quote 2 hours ago')).toBeInTheDocument()
  })
  it('has no axe violations', async () => {
    const { container } = wrap(<RequestCard {...base} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('WholesalerHeader', () => {
  const base = { name: 'Gikomba Bales', trust: { label: 'Trust score', score: '92' }, ratingLabel: '4.8 (64)', replyTimeLabel: 'Replies in an hour', facts: [{ label: 'Depots served', value: '4' }], primary: { label: 'Ask for a price', onClick: vi.fn() }, verified: true, verifiedLabel: 'Verified wholesaler' }
  it('has one h1, a named trust score, the facts, and the action', () => {
    wrap(<WholesalerHeader {...base} />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByTestId('trust')).toHaveTextContent('Trust score 92')
    expect(screen.getByRole('img', { name: 'Verified wholesaler' })).toBeInTheDocument()
    expect(screen.getByText('Depots served')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Ask for a price' }))
    expect(base.primary.onClick).toHaveBeenCalled()
  })
  it('works with no rating and no verified mark', () => {
    wrap(<WholesalerHeader name="New Wholesaler" ratingLabel="No rating yet" />)
    expect(screen.getByText('No rating yet')).toBeInTheDocument()
    expect(screen.queryByRole('img')).toBeNull()
    expect(screen.queryByRole('button')).toBeNull()
  })
  it('has no axe violations', async () => {
    const { container } = wrap(<WholesalerHeader {...base} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('SavedAlertCard', () => {
  const base = { title: 'Ladies mix under KSh 20,000', criteria: ['Ladies', 'Grade A', 'under KSh 20,000'], newCountLabel: '3 new since your last visit', on: true, onToggle: vi.fn(), seeMatching: { label: 'See matching', href: '/wholesale/bales?alert=1' }, onEdit: vi.fn(), labels: { alerts: 'Alerts', edit: 'Edit', delete: 'Delete' } }
  it('shows the criteria, the new count and the switch named with the title', () => {
    wrap(<SavedAlertCard {...base} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByTestId('alert-new')).toHaveTextContent('3 new since your last visit')
    expect(screen.getByRole('switch', { name: 'Alerts: Ladies mix under KSh 20,000' })).toHaveAttribute('aria-checked', 'true')
  })
  it('reports the toggle, edit and delete, and links See matching', () => {
    const onDelete = vi.fn()
    wrap(<SavedAlertCard {...base} onDelete={onDelete} />)
    fireEvent.click(screen.getByRole('switch'))
    expect(base.onToggle).toHaveBeenCalledWith(false)
    fireEvent.click(screen.getByRole('button', { name: 'Edit' }))
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(base.onEdit).toHaveBeenCalled(); expect(onDelete).toHaveBeenCalled()
    expect(screen.getByRole('link', { name: 'See matching' })).toHaveAttribute('href', '/wholesale/bales?alert=1')
  })
  it('shows an off alert without the new count and disables the switch when busy', () => {
    wrap(<SavedAlertCard {...base} on={false} newCountLabel={undefined} busy />)
    expect(screen.queryByTestId('alert-new')).toBeNull()
    expect(screen.getByRole('switch')).toBeDisabled()
    expect(screen.getByRole('article')).toHaveAttribute('aria-busy', 'true')
  })
  it('has no axe violations', async () => {
    const { container } = wrap(<SavedAlertCard {...base} onDelete={() => {}} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('marketplace looks', () => {
  it('request card: pill, labels and a text link', () => {
    render(<MitumbaThemeProvider><RequestCard title="T" progress={{ step: 2, steps: ['Sent', 'Answered', 'Chosen'] }} quoteCountLabel="3 quotes" lowestPriceLabel="From KSh 1" statusLabel="3 quotes to review" statusIcon="request_quote" tone="answered" action={{ label: 'Compare', href: '/c' }} look="marketplace" /></MitumbaThemeProvider>)
    expect(screen.getByText('3 quotes to review')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Compare/ })).toHaveAttribute('href', '/c')
    expect(screen.getByText('From KSh 1')).toBeInTheDocument()
  })
  it('header: one line, chips and the action', () => {
    const onClick = vi.fn()
    render(<MitumbaThemeProvider><WholesalerHeader look="marketplace" name="Gikomba" place="Nairobi" trust={{ label: 'STI', score: '92' }} ratingLabel="4.8" chips={[{ label: 'Escrow' }]} primary={{ label: 'Ask', onClick }} /></MitumbaThemeProvider>)
    expect(screen.getByTestId('trust')).toHaveTextContent('Nairobi · STI 92 · 4.8')
    expect(screen.getByText('Escrow')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Ask' })); expect(onClick).toHaveBeenCalled()
  })
  it('alert: criteria as one line and the quiet pill', () => {
    render(<MitumbaThemeProvider><SavedAlertCard look="marketplace" title="A" criteria={['Tops', 'Grade A']} on onToggle={() => {}} seeMatching={{ label: 'See', href: '/s' }} onEdit={() => {}} noNewLabel="No new bales" labels={{ alerts: 'Alerts', edit: 'Edit', delete: 'Delete' }} /></MitumbaThemeProvider>)
    expect(screen.getByText('Tops · Grade A')).toBeInTheDocument()
    expect(screen.getByTestId('alert-new')).toHaveTextContent('No new bales')
  })
})
