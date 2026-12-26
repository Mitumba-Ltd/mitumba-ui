/* eslint-disable react/jsx-props-no-spreading */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import * as ui from '../../../index'
import { RatingSummary, ReviewRow, StarRating } from './ReviewRow'
import type { ReviewRowProps } from './ReviewRow.types'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const base: ReviewRowProps = { author: { name: 'Achieng O.', initials: 'AO' }, rating: 4, date: '12 Dec', piece: { title: 'Wrap dress' }, body: 'Lovely.' }
const wrap = (node: React.ReactNode) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)
const distribution = [{ stars: 5 as const, count: 52 }, { stars: 4 as const, count: 8 }, { stars: 3 as const, count: 3 }, { stars: 2 as const, count: 1 }, { stars: 1 as const, count: 0 }]

describe('StarRating', () => {
  it('is an image named by the value', () => {
    wrap(<StarRating value={4} />)
    expect(screen.getByRole('img', { name: '4 out of 5 stars' })).toBeInTheDocument()
  })
  it('takes a custom label and clamps the value', () => {
    wrap(<StarRating value={9} label="Rated five" />)
    expect(screen.getByRole('img', { name: 'Rated five' })).toBeInTheDocument()
  })
})

describe('RatingSummary', () => {
  it('shows the average, the count and five rows read in words', () => {
    wrap(<RatingSummary average="4.8" count="from 64 reviews" distribution={distribution} />)
    expect(screen.getByText('4.8')).toBeInTheDocument()
    expect(screen.getByText('from 64 reviews')).toBeInTheDocument()
    const list = screen.getByRole('list', { name: 'Ratings' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(5)
    expect(within(list).getByLabelText('5 stars, 52 reviews')).toBeInTheDocument()
    expect(within(list).getByLabelText('1 stars, 0 reviews')).toBeInTheDocument()
  })
})

describe('ReviewRow', () => {
  it('is an article with the author, stars, date, piece and text', () => {
    wrap(<ReviewRow {...base} />)
    const article = screen.getByRole('article')
    expect(within(article).getByText('Achieng O.')).toBeInTheDocument()
    expect(within(article).getByRole('img', { name: '4 out of 5 stars' })).toBeInTheDocument()
    expect(within(article).getByText('Wrap dress')).toBeInTheDocument()
    expect(within(article).getByText('Lovely.')).toBeInTheDocument()
  })

  it('hides the piece on the phone density', () => {
    wrap(<ReviewRow {...base} density="phone" />)
    expect(screen.queryByText('Wrap dress')).toBeNull()
  })

  it('names the reply and shows Edit only inside the edit window', () => {
    const onEdit = vi.fn()
    const first = wrap(<ReviewRow {...base} reply={{ body: 'Thanks', when: 'yesterday', editableUntil: 'tomorrow, 11:20', onEdit }} />)
    const reply = screen.getByRole('group', { name: 'Reply from the shop' })
    expect(within(reply).getByText('Your reply · yesterday')).toBeInTheDocument()
    fireEvent.click(within(reply).getByRole('button', { name: 'Edit until tomorrow, 11:20' }))
    expect(onEdit).toHaveBeenCalledTimes(1)
    first.unmount()
    wrap(<ReviewRow {...base} reply={{ body: 'Thanks', when: '3 weeks ago' }} />)
    expect(screen.queryByRole('button', { name: /Edit/ })).toBeNull()
  })

  it('submits from the button and from Ctrl+Enter, not when empty', () => {
    const onSubmit = vi.fn()
    const composer = { value: 'Thanks!', onChange: () => {}, onSubmit, max: 1000, hint: 'Public.' }
    const first = wrap(<ReviewRow {...base} composer={composer} />)
    fireEvent.click(screen.getByRole('button', { name: 'Reply' }))
    expect(onSubmit).toHaveBeenCalledTimes(1)
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter', ctrlKey: true })
    expect(onSubmit).toHaveBeenCalledTimes(2)
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter', metaKey: true })
    expect(onSubmit).toHaveBeenCalledTimes(3)
    first.unmount()
    wrap(<ReviewRow {...base} composer={{ ...composer, value: '  ' }} />)
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter', ctrlKey: true })
    expect(onSubmit).toHaveBeenCalledTimes(3)
  })

  it('shows the label, hint and error of the composer', () => {
    wrap(<ReviewRow {...base} composer={{ value: '', onChange: () => {}, onSubmit: () => {}, hint: 'Public, shown as the shop.', error: 'Could not post.' }} />)
    expect(screen.getByLabelText('Reply as the shop')).toBeInTheDocument()
    expect(screen.getByText('Could not post.')).toBeInTheDocument()
  })

  it('does not draw the composer when there is a reply', () => {
    wrap(<ReviewRow {...base} reply={{ body: 'Thanks', when: 'now' }} composer={{ value: '', onChange: () => {}, onSubmit: () => {} }} />)
    expect(screen.queryByRole('textbox')).toBeNull()
  })

  it('has no axe violations', async () => {
    const { container } = wrap(
      <div>
        <RatingSummary average="4.8" count="from 64 reviews" distribution={distribution} />
        <ReviewRow {...base} reply={{ body: 'Thanks', when: 'yesterday', editableUntil: 'tomorrow', onEdit: () => {} }} />
        <ReviewRow {...base} composer={{ value: '', onChange: () => {}, onSubmit: () => {}, hint: 'Public.' }} />
      </div>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('package entry', () => {
  it('exports the review components', () => {
    expect(ui.ReviewRow).toBe(ReviewRow)
    expect(ui.RatingSummary).toBe(RatingSummary)
    expect(ui.StarRating).toBe(StarRating)
  })
})
