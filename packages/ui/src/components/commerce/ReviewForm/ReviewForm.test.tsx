// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { ReviewForm } from '.'
import type { ReviewFormProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const labels = {
  piece: 'How is the piece?', shop: 'How was', star: (n: number) => `${n} star${n === 1 ? '' : 's'}`, ratingValue: (n: number) => `${n} out of 5`,
  matched: 'Did it match the photos?', matchedYes: 'Yes', matchedMostly: 'Mostly', matchedNo: 'No', onTime: 'Did it arrive on time?', onTimeYes: 'On time', onTimeLate: 'Late',
  comment: 'Your review', photos: 'Photos', addPhotos: 'Add photos', removePhoto: (n: string) => `Remove ${n}`, uploading: (n: string, p: number) => `Uploading ${n}, ${p}%`, submit: 'Post review', rateBoth: 'Rate the piece and the shop to post.',
}
const base: ReviewFormProps = { piece: { title: 'Rust wrap dress', subtitle: 'M · Good' }, shopName: 'Wanjiru Vintage', value: { pieceRating: 0, shopRating: 0, comment: '', photos: [] }, onChange: () => {}, onSubmit: () => {}, editNote: 'You can edit your review for 24 hours.', labels }
const show = (extra: Partial<ReviewFormProps> = {}) => render(<MitumbaThemeProvider><ReviewForm {...base} {...extra} /></MitumbaThemeProvider>)

describe('ReviewForm', () => {
  it('rates the piece and the shop apart in radio groups with text values', () => {
    const onChange = vi.fn()
    show({ onChange })
    const piece = screen.getByRole('group', { name: 'How is the piece?' })
    fireEvent.click(within(piece).getByRole('radio', { name: '4 stars' }))
    expect(onChange).toHaveBeenLastCalledWith({ ...base.value, pieceRating: 4 })
    const shop = screen.getByRole('group', { name: 'How was Wanjiru Vintage' })
    fireEvent.click(within(shop).getByRole('radio', { name: '5 stars' }))
    expect(onChange).toHaveBeenLastCalledWith({ ...base.value, shopRating: 5 })
  })
  it('announces the chosen value as text', () => {
    show({ value: { ...base.value, pieceRating: 3 } })
    expect(screen.getByText('3 out of 5')).toBeInTheDocument()
  })
  it('keeps Post disabled, with a hint, until both ratings are set', () => {
    show()
    expect(screen.getByRole('button', { name: 'Post review' })).toBeDisabled()
    expect(screen.getByText('Rate the piece and the shop to post.')).toBeInTheDocument()
    cleanup()
    const onSubmit = vi.fn()
    show({ onSubmit, value: { ...base.value, pieceRating: 4, shopRating: 5 } })
    fireEvent.click(screen.getByRole('button', { name: 'Post review' }))
    expect(onSubmit).toHaveBeenCalled()
  })
  it('asks the two follow-ups and reports the answers', () => {
    const onChange = vi.fn()
    show({ onChange })
    fireEvent.click(screen.getByRole('radio', { name: 'Mostly' }))
    expect(onChange).toHaveBeenLastCalledWith({ ...base.value, matchedPhotos: 'mostly' })
    fireEvent.click(screen.getByRole('radio', { name: 'Late' }))
    expect(onChange).toHaveBeenLastCalledWith({ ...base.value, onTime: 'late' })
  })
  it('shows upload progress as a labelled progressbar and a too-big error', () => {
    const a = new File(['x'], 'a.jpg'); const b = new File(['x'], 'b.jpg')
    show({ value: { ...base.value, photos: [a, b] }, uploads: [{ name: 'a.jpg', progress: 62 }, { name: 'b.jpg', error: 'Too big: the limit is 5 MB' }] })
    expect(screen.getByRole('progressbar', { name: 'Uploading a.jpg, 62%' })).toHaveAttribute('aria-valuenow', '62')
    expect(screen.getByRole('alert')).toHaveTextContent('Too big: the limit is 5 MB')
  })
  it('adds and removes photos up to the maximum', () => {
    const onChange = vi.fn()
    show({ onChange, maxPhotos: 1, value: { ...base.value, photos: [new File(['x'], 'a.jpg')] } })
    expect(screen.getByRole('button', { name: 'Add photos' })).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: 'Remove a.jpg' }))
    expect(onChange).toHaveBeenCalledWith({ ...base.value, photos: [] })
  })
  it('shows the edit note, the error and the submitting state', () => {
    show({ error: 'We could not post it.', submitting: true, value: { ...base.value, pieceRating: 4, shopRating: 4 } })
    expect(screen.getByText('You can edit your review for 24 hours.')).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('We could not post it.')
    expect(screen.getByRole('button', { name: 'Post review' })).toBeDisabled()
  })
  it('has no axe violations', async () => {
    const { container } = show({ value: { ...base.value, pieceRating: 4, shopRating: 5, photos: [new File(['x'], 'a.jpg')] }, uploads: [{ name: 'a.jpg', progress: 40 }] })
    expect(await axe(container)).toHaveNoViolations()
  })
})
