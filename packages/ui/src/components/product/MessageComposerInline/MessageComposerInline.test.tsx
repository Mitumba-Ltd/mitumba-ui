// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MessageComposerInline } from '.'
import type { MessageComposerInlineProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const props: MessageComposerInlineProps = {
  quickQuestions: ['Is it still available?', 'Can you send more photos?'], value: '', onChange: () => {}, onSend: () => {},
  labels: { title: 'Message the shop', placeholder: 'Write your question', send: 'Send', sent: 'Sent.' },
}
const show = (extra: Partial<MessageComposerInlineProps> = {}) => render(<MitumbaThemeProvider><MessageComposerInline {...props} {...extra} /></MitumbaThemeProvider>)

describe('MessageComposerInline', () => {
  it('is empty: chips in a group, a labelled field and a disabled Send', () => {
    show()
    expect(screen.getAllByRole('button', { name: /\?$/ })).toHaveLength(2)
    expect(screen.getByRole('textbox', { name: 'Write your question' })).toHaveValue('')
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled()
  })

  it('puts a chosen question in the field, replacing the text', () => {
    const onChange = vi.fn()
    show({ onChange, value: 'something typed' })
    fireEvent.click(screen.getByRole('button', { name: 'Can you send more photos?' }))
    expect(onChange).toHaveBeenCalledWith('Can you send more photos?')
  })

  it('marks the chip that matches the text', () => {
    show({ value: 'Is it still available?' })
    expect(screen.getByRole('button', { name: 'Is it still available?' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('sends with the button and with Ctrl+Enter, but not with a plain Enter', () => {
    const onSend = vi.fn()
    show({ onSend, value: 'Hello' })
    const field = screen.getByRole('textbox')
    fireEvent.keyDown(field, { key: 'Enter' })
    expect(onSend).not.toHaveBeenCalled()
    fireEvent.keyDown(field, { key: 'Enter', ctrlKey: true })
    fireEvent.click(screen.getByRole('button', { name: 'Send' }))
    expect(onSend).toHaveBeenCalledTimes(2)
  })

  it('disables the field and Send while sending, and says it is busy', () => {
    show({ value: 'Hello', sending: true })
    expect(screen.getByRole('textbox')).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Send' })).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled()
  })

  it('replaces the composer with a link to the conversation once sent, announced politely', () => {
    show({ sent: { href: '/inbox/42', label: 'Open the conversation' } })
    expect(screen.getByRole('link', { name: 'Open the conversation' })).toHaveAttribute('href', '/inbox/42')
    expect(screen.getByRole('status')).toHaveTextContent('Sent.')
    expect(screen.queryByRole('textbox')).toBeNull()
  })

  it('shows an error tied to the field', () => {
    show({ value: 'Hello', error: 'We could not send it.' })
    expect(screen.getByRole('alert')).toHaveTextContent('We could not send it.')
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('calls the signed-out prompt instead of onSend', () => {
    const onSend = vi.fn(); const prompt = vi.fn()
    show({ onSend, signedOutPrompt: prompt, value: 'Hello' })
    fireEvent.click(screen.getByRole('button', { name: 'Send' }))
    expect(prompt).toHaveBeenCalled(); expect(onSend).not.toHaveBeenCalled()
  })

  it('has no axe violations', async () => {
    const { container } = show({ value: 'Hello', error: 'Oops' })
    expect(await axe(container)).toHaveNoViolations()
  })
})
