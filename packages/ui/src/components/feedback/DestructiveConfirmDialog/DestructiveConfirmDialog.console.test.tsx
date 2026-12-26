// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { DestructiveConfirmDialog } from './DestructiveConfirmDialog'
import type { DestructiveConfirmDialogProps } from './DestructiveConfirmDialog.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const base: DestructiveConfirmDialogProps = {
  look: 'console',
  open: true,
  onClose: vi.fn(),
  title: 'Cancel the order?',
  description: 'The buyer is refunded in full.',
  confirmLabel: 'Cancel and refund',
  dismissLabel: 'Keep the order',
  onConfirm: vi.fn(() => Promise.resolve()),
}

const ui = (p: Partial<DestructiveConfirmDialogProps> = {}) => (
  <MitumbaThemeProvider>
    <DestructiveConfirmDialog {...base} {...p} />
  </MitumbaThemeProvider>
)

describe('DestructiveConfirmDialog console look', () => {
  it('is an alertdialog named by its title and described by its description', () => {
    render(ui())
    const dialog = screen.getByRole('alertdialog')
    expect(dialog).toHaveAccessibleName('Cancel the order?')
    expect(dialog).toHaveAccessibleDescription('The buyer is refunded in full.')
  })

  it('draws the title as a level 2 heading unless told otherwise', () => {
    const { rerender } = render(ui())
    expect(screen.getByRole('heading', { level: 2, name: 'Cancel the order?' })).toBeInTheDocument()
    rerender(ui({ titleLevel: 3 }))
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
  })

  it('uses the dismiss and confirm labels and calls onConfirm', () => {
    const onConfirm = vi.fn(() => Promise.resolve())
    render(ui({ onConfirm }))
    expect(screen.getByRole('button', { name: 'Keep the order' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Cancel and refund' }))
    expect(onConfirm).toHaveBeenCalledTimes(1)
  })

  it('shows its children between the description and the buttons', () => {
    render(ui({ children: <p>Pick a reason</p> }))
    expect(screen.getByText('Pick a reason')).toBeInTheDocument()
  })

  it('keeps confirm disabled while confirmDisabled is set', () => {
    const onConfirm = vi.fn(() => Promise.resolve())
    render(ui({ confirmDisabled: true, onConfirm }))
    const confirm = screen.getByRole('button', { name: 'Cancel and refund' })
    expect(confirm).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(confirm)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('shows an error inside the dialog', () => {
    render(ui({ error: 'We could not cancel the order.' }))
    expect(screen.getByRole('alert')).toHaveTextContent('We could not cancel the order.')
  })

  it('passes the typed phrase and the code to onConfirm', () => {
    const onConfirm = vi.fn(() => Promise.resolve())
    render(ui({ onConfirm, confirmPhrase: 'CLOSE', requireTotp: true }))
    fireEvent.change(screen.getByLabelText('Confirmation phrase'), { target: { value: 'CLOSE' } })
    fireEvent.change(screen.getByLabelText('Authentication code'), { target: { value: '123456' } })
    fireEvent.click(screen.getByRole('button', { name: 'Cancel and refund' }))
    expect(onConfirm).toHaveBeenCalledWith({ code: '123456', phrase: 'CLOSE' })
  })

  it('lists string blockers as before and object blockers as a list with links', () => {
    const { rerender } = render(ui({ blockers: ['Has active orders'] }))
    expect(screen.getByRole('alert')).toHaveTextContent('Has active orders')
    expect(screen.getByRole('button', { name: 'Cancel and refund' })).toHaveAttribute('aria-disabled', 'true')
    rerender(ui({ blockers: [{ id: 'o', title: '5 orders in progress', href: '/orders' }] }))
    expect(screen.getByRole('link', { name: /5 orders in progress/ })).toHaveAttribute('href', '/orders')
  })

  it('moves focus to the chosen choice in the content, or to dismiss without content', async () => {
    const { unmount } = render(ui({ children: <button type="button" role="radio" aria-checked tabIndex={0}>Sold</button> }))
    await waitFor(() => expect(screen.getByRole('radio', { name: 'Sold' })).toHaveFocus())
    unmount()
    render(ui())
    await waitFor(() => expect(screen.getByRole('button', { name: 'Keep the order' })).toHaveFocus())
  })

  it('closes on Escape unless submitting', () => {
    const onClose = vi.fn()
    const { rerender } = render(ui({ onClose }))
    fireEvent.keyDown(screen.getByRole('alertdialog'), { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
    rerender(ui({ onClose, submitting: true }))
    fireEvent.keyDown(screen.getByRole('alertdialog'), { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('leaves the classic dialog as it was by default', () => {
    render(ui({ look: undefined }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.queryByRole('alertdialog')).toBeNull()
  })

  it('has no accessibility violations', async () => {
    const { baseElement } = render(ui({ children: <p>Pick a reason</p> }))
    expect(await axe(baseElement)).toHaveNoViolations()
  })
})
