// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { DisputeAnswerCard, RaiseDisputeInline } from '.'
import type { DisputeAnswerCardProps, RaiseDisputeInlineProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const wrap = (node: React.ReactElement) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)
const labels = { title: 'Report a problem', reason: 'What went wrong?', message: 'Tell us more', outcome: 'What would you like?', photos: 'Photos', addPhotos: 'Add photos', removePhoto: (n: string) => `Remove ${n}`, submit: 'Send', cancel: 'Cancel', reasonRequired: 'Choose a reason.', messageRequired: 'Write a message.', outcomeRequired: 'Choose an outcome.', photosPrivate: 'Only we and the shop see them.' }
const base: RaiseDisputeInlineProps = { reasons: [{ value: 'damaged', label: 'Damaged' }, { value: 'not_as_described', label: 'Not as described' }], outcomes: [{ value: 'refund', label: 'Refund' }, { value: 'replace', label: 'Replacement' }], onSubmit: () => {}, onCancel: () => {}, labels }
const form = (extra: Partial<RaiseDisputeInlineProps> = {}) => wrap(<RaiseDisputeInline {...base} {...extra} />)
const fill = () => {
  fireEvent.change(screen.getByRole('combobox', { name: 'What went wrong?' }), { target: { value: 'damaged' } })
  fireEvent.change(screen.getByRole('textbox', { name: 'Tell us more' }), { target: { value: 'The zip is broken.' } })
  fireEvent.click(screen.getByRole('radio', { name: 'Refund' }))
}

describe('RaiseDisputeInline', () => {
  it('shows errors tied to the empty fields and does not submit', () => {
    const onSubmit = vi.fn()
    form({ onSubmit })
    fireEvent.click(screen.getByRole('button', { name: 'Send' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getAllByRole('alert')).toHaveLength(3)
    expect(screen.getByRole('combobox', { name: 'What went wrong?' })).toHaveAttribute('aria-invalid', 'true')
  })

  it('submits what was entered with the photos', () => {
    const onSubmit = vi.fn()
    form({ onSubmit })
    fill()
    const file = new File(['x'], 'zip.jpg', { type: 'image/jpeg' })
    fireEvent.change(document.querySelector('input[type="file"]') as HTMLInputElement, { target: { files: [file] } })
    expect(screen.getByText('zip.jpg')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Send' }))
    expect(onSubmit).toHaveBeenCalledWith({ reason: 'damaged', message: 'The zip is broken.', outcome: 'refund', photos: [file] })
  })

  it('caps the photos at the maximum and lets one be removed', () => {
    form({ maxPhotos: 2 })
    const files = [1, 2, 3].map((n) => new File(['x'], `p${n}.jpg`, { type: 'image/jpeg' }))
    fireEvent.change(document.querySelector('input[type="file"]') as HTMLInputElement, { target: { files } })
    expect(screen.getByText('Photos (2/2)', { exact: false })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add photos' })).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: 'Remove p1.jpg' }))
    expect(screen.queryByText('p1.jpg')).toBeNull()
    expect(screen.getByRole('button', { name: 'Add photos' })).toBeEnabled()
  })

  it('disables Send while submitting, shows the error, and cancels', () => {
    const onCancel = vi.fn()
    form({ submitting: true, error: 'We could not send it.', onCancel })
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled()
    expect(screen.getByText('We could not send it.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onCancel).toHaveBeenCalled()
  })

  it('has no axe violations, empty and with errors', async () => {
    const { container } = form()
    expect(await axe(container)).toHaveNoViolations()
    fireEvent.click(screen.getByRole('button', { name: 'Send' }))
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('DisputeAnswerCard', () => {
  const props: DisputeAnswerCardProps = { shopName: 'Wanjiru Vintage', answeredAtLabel: 'Answered yesterday', message: 'I am sorry. I will refund you.', proposal: { label: 'Refund', amountLabel: 'KSh 2,400' }, deadlineLabel: 'Answer by Friday 3 January', onAccept: vi.fn(), onEscalate: vi.fn(), labels: { title: 'Answer from the shop', accept: 'Accept', escalate: 'Ask Mitumba to decide', photo: (i) => `Photo ${i}` } }
  it('shows the answer, the proposal and the deadline as text, with Accept and Escalate', () => {
    wrap(<DisputeAnswerCard {...props} />)
    expect(screen.getByRole('region', { name: /Wanjiru Vintage/ })).toBeInTheDocument()
    expect(screen.getByText('KSh 2,400')).toBeInTheDocument()
    expect(screen.getByText('Answer by Friday 3 January')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Accept' }))
    fireEvent.click(screen.getByRole('button', { name: 'Ask Mitumba to decide' }))
    expect(props.onAccept).toHaveBeenCalled(); expect(props.onEscalate).toHaveBeenCalled()
  })
  it('has no Accept without a proposal', () => {
    wrap(<DisputeAnswerCard {...props} proposal={undefined} />)
    expect(screen.queryByRole('button', { name: 'Accept' })).toBeNull()
    expect(screen.getByRole('button', { name: 'Ask Mitumba to decide' })).toBeInTheDocument()
  })
  it('replaces the actions with the escalated text, and disables them when busy', () => {
    wrap(<DisputeAnswerCard {...props} escalatedLabel="Mitumba is looking at this." />)
    expect(screen.getByRole('status')).toHaveTextContent('Mitumba is looking at this.')
    expect(screen.queryByRole('button')).toBeNull()
    cleanup()
    wrap(<DisputeAnswerCard {...props} busy />)
    expect(screen.getByRole('button', { name: 'Accept' })).toBeDisabled()
  })
  it('names the photos and has no axe violations', async () => {
    const { container } = wrap(<DisputeAnswerCard {...props} photos={[{ url: '/a.jpg' }]} />)
    expect(screen.getByRole('img', { name: 'Photo 1' })).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  describe('declining the offer', () => {
    const decline = { button: 'Decline the offer', title: 'Decline this offer?', reasons: 'Why?', note: 'Tell the shop more (optional)', confirm: 'Yes, decline', keep: 'Keep the offer' }
    const reasons = [{ value: 'amount_too_low', label: 'Too low' }, { value: 'other', label: 'Something else' }]
    const withDecline = (extra: Partial<DisputeAnswerCardProps> = {}) => ({ ...props, onDecline: vi.fn(), declineReasons: reasons, labels: { ...props.labels, decline }, ...extra })

    it('puts Decline beside Accept and asks to confirm before sending anything', () => {
      const p = withDecline()
      wrap(<DisputeAnswerCard {...p} />)
      expect(screen.getByRole('button', { name: 'Accept' })).toBeInTheDocument()
      fireEvent.click(screen.getByRole('button', { name: 'Decline the offer' }))
      expect(p.onDecline).not.toHaveBeenCalled()
      expect(screen.getByRole('region', { name: 'Decline this offer?' })).toBeInTheDocument()
      expect(screen.queryByRole('button', { name: 'Accept' })).toBeNull()
      fireEvent.click(screen.getByRole('button', { name: 'Keep the offer' }))
      expect(screen.getByRole('button', { name: 'Accept' })).toBeInTheDocument()
    })
    it('sends the chosen reason chip and the trimmed note on confirm, and a chip can be unpicked', () => {
      const p = withDecline()
      wrap(<DisputeAnswerCard {...p} />)
      fireEvent.click(screen.getByRole('button', { name: 'Decline the offer' }))
      fireEvent.click(screen.getByRole('radio', { name: 'Too low' }))
      expect(screen.getByRole('radio', { name: 'Too low' })).toHaveAttribute('aria-checked', 'true')
      fireEvent.change(screen.getByRole('textbox', { name: 'Tell the shop more (optional)' }), { target: { value: '  It cost 1000.  ' } })
      fireEvent.click(screen.getByRole('button', { name: 'Yes, decline' }))
      expect(p.onDecline).toHaveBeenCalledWith({ reason: 'amount_too_low', note: 'It cost 1000.' })
      fireEvent.click(screen.getByRole('radio', { name: 'Too low' }))
      expect(screen.getByRole('radio', { name: 'Too low' })).toHaveAttribute('aria-checked', 'false')
    })
    it('declines with no reason and no note, and with no reason chips at all', () => {
      const p = withDecline({ declineReasons: undefined })
      wrap(<DisputeAnswerCard {...p} />)
      fireEvent.click(screen.getByRole('button', { name: 'Decline the offer' }))
      expect(screen.queryByRole('radiogroup')).toBeNull()
      fireEvent.click(screen.getByRole('button', { name: 'Yes, decline' }))
      expect(p.onDecline).toHaveBeenCalledWith({})
    })
    it('reports a decline in flight and disables the buttons', () => {
      wrap(<DisputeAnswerCard {...withDecline({ declining: true })} />)
      fireEvent.click(screen.getByRole('button', { name: 'Decline the offer' }))
      expect(screen.getByRole('button', { name: 'Yes, decline' })).toBeDisabled()
      expect(screen.getByRole('button', { name: 'Yes, decline' })).toHaveAttribute('aria-busy', 'true')
      expect(screen.getByRole('button', { name: 'Keep the offer' })).toBeDisabled()
    })
    it('waits for the shop after a decline: no Accept or Decline, Escalate stays', () => {
      wrap(<DisputeAnswerCard {...withDecline({ declinedLabel: 'You declined. The shop can make one new offer.' })} />)
      expect(screen.getByRole('status')).toHaveTextContent('You declined. The shop can make one new offer.')
      expect(screen.queryByRole('button', { name: 'Accept' })).toBeNull()
      expect(screen.queryByRole('button', { name: 'Decline the offer' })).toBeNull()
      expect(screen.getByRole('button', { name: 'Ask Mitumba to decide' })).toBeInTheDocument()
    })
    it('announces a revised offer, and shows no decline without its labels, proposal or handler', () => {
      wrap(<DisputeAnswerCard {...withDecline({ revisedLabel: 'The shop made a new offer.' })} />)
      expect(screen.getByRole('status')).toHaveTextContent('The shop made a new offer.')
      expect(screen.getByRole('button', { name: 'Decline the offer' })).toBeInTheDocument()
      cleanup()
      wrap(<DisputeAnswerCard {...withDecline({ labels: props.labels })} />)
      expect(screen.queryByRole('button', { name: 'Decline the offer' })).toBeNull()
      cleanup()
      wrap(<DisputeAnswerCard {...withDecline({ proposal: undefined })} />)
      expect(screen.queryByRole('button', { name: 'Decline the offer' })).toBeNull()
      cleanup()
      wrap(<DisputeAnswerCard {...withDecline({ onDecline: undefined })} />)
      expect(screen.queryByRole('button', { name: 'Decline the offer' })).toBeNull()
    })
    it('shows only the escalated text once escalated, and has no axe violations in the confirm step', async () => {
      wrap(<DisputeAnswerCard {...withDecline({ escalatedLabel: 'Mitumba is looking at this.' })} />)
      expect(screen.queryByRole('button')).toBeNull()
      cleanup()
      const { container } = wrap(<DisputeAnswerCard {...withDecline()} />)
      fireEvent.click(screen.getByRole('button', { name: 'Decline the offer' }))
      expect(await axe(container)).toHaveNoViolations()
    })
  })
})
