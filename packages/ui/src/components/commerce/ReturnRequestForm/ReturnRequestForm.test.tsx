// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { ReturnRequestForm } from '.'
import type { ReturnRequestFormProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const labels = { items: 'Which pieces?', reason: 'Why are you returning?', note: 'Anything to add?', photos: 'Photos', addPhotos: 'Add photos', removePhoto: (n: string) => `Remove ${n}`, nextTitle: 'What happens next', submit: 'Send return request', chooseOne: 'Choose a piece and a reason.' }
const items = [{ id: 'a', title: 'Rust wrap dress', priceLabel: 'KSh 2,400', returnable: true }, { id: 'b', title: 'Silk scarf', priceLabel: 'KSh 600', returnable: false, notReturnableReason: 'Final sale' }]
const base: ReturnRequestFormProps = { items, reasons: [{ value: 'size', label: 'Wrong size' }], value: { itemIds: [], note: '', photos: [] }, onChange: () => {}, onSubmit: () => {}, nextSteps: ['The shop reviews it within 2 days.', 'You send the piece back.'], labels }
const show = (extra: Partial<ReturnRequestFormProps> = {}) => render(<MitumbaThemeProvider><ReturnRequestForm {...base} {...extra} /></MitumbaThemeProvider>)

describe('ReturnRequestForm', () => {
  it('is a checkbox group with a legend; a piece that cannot be returned is disabled with its reason', () => {
    show()
    expect(screen.getByRole('group', { name: 'Which pieces?' })).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: /Silk scarf/ })).toBeDisabled()
    expect(screen.getByText('Final sale')).toBeInTheDocument()
  })
  it('reports a chosen piece, a reason and a note through onChange', () => {
    const onChange = vi.fn()
    show({ onChange })
    fireEvent.click(screen.getByRole('checkbox', { name: /Rust wrap dress/ }))
    expect(onChange).toHaveBeenLastCalledWith({ ...base.value, itemIds: ['a'] })
    fireEvent.change(screen.getByRole('combobox', { name: 'Why are you returning?' }), { target: { value: 'size' } })
    expect(onChange).toHaveBeenLastCalledWith({ ...base.value, reason: 'size' })
    fireEvent.change(screen.getByRole('textbox', { name: 'Anything to add?' }), { target: { value: 'Too small' } })
    expect(onChange).toHaveBeenLastCalledWith({ ...base.value, note: 'Too small' })
  })
  it('disables Submit with a hint until a piece and a reason are chosen, then submits', () => {
    const onSubmit = vi.fn()
    show({ onSubmit })
    expect(screen.getByRole('button', { name: 'Send return request' })).toBeDisabled()
    expect(screen.getByText('Choose a piece and a reason.')).toBeInTheDocument()
    cleanup()
    show({ onSubmit, value: { itemIds: ['a'], reason: 'size', note: '', photos: [] } })
    fireEvent.click(screen.getByRole('button', { name: 'Send return request' }))
    expect(onSubmit).toHaveBeenCalled()
  })
  it('lists what happens next and shows an error and the submitting state', () => {
    show({ error: 'We could not send it.', submitting: true, value: { itemIds: ['a'], reason: 'size', note: '', photos: [] } })
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByRole('alert')).toHaveTextContent('We could not send it.')
    expect(screen.getByRole('button', { name: 'Send return request' })).toBeDisabled()
  })
  it('adds and removes photos up to the maximum', () => {
    const onChange = vi.fn()
    show({ onChange, maxPhotos: 1, value: { itemIds: [], note: '', photos: [new File(['x'], 'a.jpg')] } })
    expect(screen.getByRole('button', { name: 'Add photos' })).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: 'Remove a.jpg' }))
    expect(onChange).toHaveBeenCalledWith({ itemIds: [], note: '', photos: [] })
  })
  it('shows only the policy when the window is closed', () => {
    show({ windowClosed: true, policy: <p>Returns close 7 days after delivery.</p> })
    expect(screen.getByRole('status')).toHaveTextContent('Returns close 7 days after delivery.')
    expect(screen.queryByRole('button', { name: 'Send return request' })).toBeNull()
  })
  it('has no axe violations', async () => {
    const { container } = show({ policy: <p>Returns within 7 days.</p> })
    expect(await axe(container)).toHaveNoViolations()
  })
})
