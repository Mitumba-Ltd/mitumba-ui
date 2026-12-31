// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { ReviewForm } from '.'
import type { ReviewFormProps, ReviewFormValue } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const labels: ReviewFormProps['labels'] = {
  yes: 'Yes', no: 'No', overall: 'Overall', star: (n) => `${n} of 5 stars`, more: 'Add a comment or photos', comment: 'Comment', commentPlaceholder: 'What should other buyers know?',
  photosHint: 'Up to 5 photos, 5 MB each.', addPhotos: 'Add photos', removePhoto: (n) => `Remove ${n}`, uploading: (n, p) => `Sending ${n}, ${p}%`, submit: 'Send my review', rateOverall: 'Choose the overall stars.',
}
const questions = [{ id: 'described', label: 'Was it as described?' }, { id: 'onTime', label: 'Did it arrive on time?' }]
const empty: ReviewFormValue = { answers: {}, overall: 0, comment: '', photos: [] }
const base: ReviewFormProps = { piece: { title: 'Rust wrap dress', subtitle: 'Size M · Good · from Wanjiru Vintage', meta: 'Received Wed 30 Dec' }, questions, value: empty, onChange: () => {}, onSubmit: () => {}, labels }
const show = (extra: Partial<ReviewFormProps> = {}) => render(<MitumbaThemeProvider><ReviewForm {...base} {...extra} /></MitumbaThemeProvider>)

describe('ReviewForm', () => {
  it('shows the piece card and one yes or no group per question', () => {
    show()
    expect(screen.getByText('Size M · Good · from Wanjiru Vintage')).toBeInTheDocument()
    expect(screen.getByText('Received Wed 30 Dec')).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Was it as described?' })).toBeInTheDocument()
    expect(screen.getAllByRole('radio', { name: 'Yes' })).toHaveLength(2)
  })
  it('reports an answer and the overall stars through onChange', () => {
    const onChange = vi.fn()
    show({ onChange })
    fireEvent.click(screen.getAllByRole('radio', { name: 'No' })[1])
    expect(onChange).toHaveBeenLastCalledWith({ ...empty, answers: { onTime: 'no' } })
    fireEvent.click(screen.getByRole('radio', { name: '4 of 5 stars' }))
    expect(onChange).toHaveBeenLastCalledWith({ ...empty, overall: 4 })
  })
  it('keeps Send disabled with a hint until the overall stars are set', () => {
    const onSubmit = vi.fn()
    show({ onSubmit })
    expect(screen.getByRole('button', { name: 'Send my review' })).toBeDisabled()
    expect(screen.getByText('Choose the overall stars.')).toBeInTheDocument()
    cleanup()
    show({ onSubmit, value: { ...empty, overall: 5 } })
    fireEvent.click(screen.getByRole('button', { name: 'Send my review' }))
    expect(onSubmit).toHaveBeenCalled()
  })
  it('hides the comment and photos behind the link until it is opened', () => {
    show()
    expect(screen.queryByRole('textbox')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Add a comment or photos' }))
    expect(screen.getByRole('textbox', { name: 'Comment' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add photos' })).toBeInTheDocument()
  })
  it('shows a photo with a remove button, the upload progress and an error with its fixes', () => {
    const onChange = vi.fn(); const shrink = vi.fn()
    show({ onChange, photoPreviews: ['blob:a'], value: { ...empty, photos: [new File(['x'], 'a.jpg')] }, uploads: [{ name: 'b.jpg', progress: 62 }, { name: 'c.jpg', error: 'One photo is too big (8.4 MB).', actions: [{ label: 'Shrink and add', onClick: shrink }, { label: 'Remove it', onClick: () => {} }] }] })
    expect(screen.getByRole('img', { name: 'a.jpg' })).toHaveAttribute('src', 'blob:a')
    expect(screen.getByRole('status', { name: 'Sending b.jpg, 62%' })).toHaveTextContent('62%')
    expect(screen.getByRole('alert')).toHaveTextContent('One photo is too big (8.4 MB).')
    fireEvent.click(screen.getByRole('button', { name: 'Shrink and add' }))
    expect(shrink).toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Remove a.jpg' }))
    expect(onChange).toHaveBeenCalledWith({ ...empty, photos: [] })
  })
  it('stops offering to add when the maximum is reached, and shows the edit note and error', () => {
    show({ maxPhotos: 1, value: { ...empty, overall: 3, photos: [new File(['x'], 'a.jpg')] }, photoPreviews: [''], editNote: 'You can edit it for 24 hours.', error: 'We could not send it.', submitting: true })
    expect(screen.queryByRole('button', { name: 'Add photos' })).toBeNull()
    expect(screen.getByText('You can edit it for 24 hours.')).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('We could not send it.')
    expect(screen.getByRole('button', { name: 'Send my review' })).toBeDisabled()
  })
  it('has no axe violations, closed and open', async () => {
    const a = show({ value: { ...empty, answers: { described: 'yes' }, overall: 5 } })
    expect(await axe(a.container)).toHaveNoViolations()
    cleanup()
    const b = show({ defaultExpanded: true, uploads: [{ name: 'b.jpg', progress: 30 }] })
    expect(await axe(b.container)).toHaveNoViolations()
  })
})
