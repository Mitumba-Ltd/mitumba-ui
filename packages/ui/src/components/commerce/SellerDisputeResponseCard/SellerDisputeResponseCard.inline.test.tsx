// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SellerDisputeResponseCard } from './SellerDisputeResponseCard'
import type { SellerDisputeResponseCardProps } from './SellerDisputeResponseCard.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const base: SellerDisputeResponseCardProps = {
  reason: 'Not as described',
  description: 'The colour is darker.',
  onAccept: vi.fn(() => Promise.resolve()),
  onContest: vi.fn(() => Promise.resolve()),
  layout: 'inline',
  claim: {
    reason: 'Achieng: not as described',
    date: 'Opened today',
    message: 'The colour is darker than the photos.',
    photos: [{ src: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=', alt: 'Buyer photo of the collar' }],
  },
}

const ui = (props: Partial<SellerDisputeResponseCardProps> = {}) => (
  <MitumbaThemeProvider>
    <SellerDisputeResponseCard {...base} {...props} />
  </MitumbaThemeProvider>
)

describe('SellerDisputeResponseCard inline layout', () => {
  it('keeps the card layout as it was when no layout is given', () => {
    render(ui({ layout: undefined }))
    expect(screen.getByText('Dispute Filed')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Respond with Evidence' })).toBeInTheDocument()
    expect(screen.queryByLabelText('Your side')).toBeNull()
  })

  it('shows the claim as a figure with the message as a quotation and the photo as a button', () => {
    render(ui())
    const figure = screen.getByRole('figure')
    expect(within(figure).getByText('Achieng: not as described')).toBeInTheDocument()
    expect(figure.querySelector('blockquote')).toHaveTextContent('\u201cThe colour is darker than the photos.\u201d')
    expect(within(figure).getByRole('button', { name: 'Buyer photo of the collar' })).toBeInTheDocument()
  })

  it('falls back to the reason and description without a claim', () => {
    render(ui({ claim: undefined }))
    expect(screen.getByText('Not as described')).toBeInTheDocument()
    expect(screen.getByText('\u201cThe colour is darker.\u201d')).toBeInTheDocument()
  })

  it('shows both actions at once, with the text box labelled', () => {
    render(ui())
    expect(screen.getByRole('textbox', { name: 'Your side' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send my side' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Accept and refund' })).toBeEnabled()
  })

  it('enables send once there is text, or a photo', () => {
    const { rerender } = render(ui())
    const send = () => screen.getByRole('button', { name: 'Send my side' })
    expect(send()).toHaveAttribute('aria-disabled', 'true')
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'It matches the listing.' } })
    expect(send()).not.toHaveAttribute('aria-disabled', 'true')
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '  ' } })
    expect(send()).toHaveAttribute('aria-disabled', 'true')
    rerender(ui({ sellerPhotos: [{ id: 'a', src: 'x.jpg', name: 'collar.jpg' }] }))
    expect(send()).not.toHaveAttribute('aria-disabled', 'true')
  })

  it('sends the message and accepts without input', () => {
    const onContest = vi.fn(() => Promise.resolve())
    const onAccept = vi.fn(() => Promise.resolve())
    render(ui({ onContest, onAccept }))
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Here is my side.' } })
    fireEvent.click(screen.getByRole('button', { name: 'Send my side' }))
    expect(onContest).toHaveBeenCalledWith('Here is my side.', [])
    fireEvent.click(screen.getByRole('button', { name: 'Accept and refund' }))
    expect(onAccept).toHaveBeenCalledTimes(1)
  })

  it('passes picked files to onAddPhotos and never uploads', () => {
    const onAddPhotos = vi.fn()
    const { container } = render(ui({ onAddPhotos }))
    const file = new File(['x'], 'collar.jpg', { type: 'image/jpeg' })
    fireEvent.change(container.querySelector('input[type="file"]') as HTMLInputElement, { target: { files: [file] } })
    expect(onAddPhotos).toHaveBeenCalledWith([file])
  })

  it('shows the seller photos with named remove buttons and announces the count', () => {
    const onRemovePhoto = vi.fn()
    render(ui({ onRemovePhoto, sellerPhotos: [{ id: 'a', src: 'x.jpg', name: 'collar.jpg' }, { id: 'b', src: 'y.jpg', name: 'tag.jpg' }] }))
    expect(screen.getByText('2 of 5 photos')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Remove tag.jpg' }))
    expect(onRemovePhoto).toHaveBeenCalledWith('b')
  })

  it('hides the add tile once the most photos are added', () => {
    const photos = [{ id: 'a', src: 'x.jpg', name: 'a.jpg' }, { id: 'b', src: 'y.jpg', name: 'b.jpg' }]
    const { rerender } = render(ui({ sellerPhotos: photos, maxPhotos: 3 }))
    expect(screen.getByRole('button', { name: 'Add photos' })).toBeInTheDocument()
    rerender(ui({ sellerPhotos: photos, maxPhotos: 2 }))
    expect(screen.queryByRole('button', { name: 'Add photos' })).toBeNull()
  })

  it('opens a buyer photo in a larger view', () => {
    render(ui())
    fireEvent.click(screen.getByRole('button', { name: 'Buyer photo of the collar' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('shows the send button busy and disables accept while sending', () => {
    render(ui({ submitting: true, sellerPhotos: [{ id: 'a', src: 'x.jpg', name: 'a.jpg' }] }))
    expect(screen.getByRole('button', { name: 'Accept and refund' })).toHaveAttribute('aria-disabled', 'true')
    expect(screen.getByText('Submitting your response')).toBeInTheDocument()
  })

  it('uses the given labels', () => {
    render(ui({ labels: { yourSide: 'Your answer', send: 'Send', accept: 'Refund' } }))
    expect(screen.getByRole('textbox', { name: 'Your answer' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Refund' })).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(ui({ sellerPhotos: [{ id: 'a', src: 'x.jpg', name: 'collar.jpg' }] }))
    expect(await axe(container)).toHaveNoViolations()
  })
})
