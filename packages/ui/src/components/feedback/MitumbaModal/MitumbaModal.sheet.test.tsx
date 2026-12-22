// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaModal } from './MitumbaModal'
import type { MitumbaModalProps } from './MitumbaModal.types'

expect.extend(toHaveNoViolations)

/** A matchMedia that reports the page as `width` px wide and, optionally, reduced motion. */
function setViewport(width: number, reduce = false) {
  window.matchMedia = ((query: string) => {
    const max = /max-width:\s*([\d.]+)px/.exec(query)
    const min = /min-width:\s*([\d.]+)px/.exec(query)
    let matches = false
    if (query.includes('prefers-reduced-motion')) matches = reduce
    else if (max) matches = width <= Number(max[1])
    else if (min) matches = width >= Number(min[1])
    return {
      matches,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }
  }) as typeof window.matchMedia
}

beforeEach(() => setViewport(1280))
afterEach(() => cleanup())

const modal = (props: Partial<MitumbaModalProps> = {}) => (
  <MitumbaThemeProvider>
    <MitumbaModal open onClose={() => {}} title="About you" {...props}>
      <input aria-label="Legal name" />
    </MitumbaModal>
  </MitumbaThemeProvider>
)

describe('MitumbaModal sheet', () => {
  it('stays the centred dialog by default, with no handle', () => {
    render(modal())
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.queryByTestId('sheet-handle')).not.toBeInTheDocument()
  })

  it('draws a bottom sheet with a handle at every width when presentation is sheet', () => {
    render(modal({ presentation: 'sheet' }))
    const dialog = screen.getByRole('dialog')
    const style = getComputedStyle(dialog)
    expect(style.maxHeight).toBe('640px')
    expect(style.borderRadius).toBe('24px 24px 0 0')
    expect(style.paddingBottom).toBe('18px')
    expect(style.paddingTop).toBe('12px')
    const handle = screen.getByTestId('sheet-handle')
    expect(getComputedStyle(handle).width).toBe('40px')
    expect(getComputedStyle(handle).height).toBe('5px')
    expect(handle).toHaveAttribute('aria-hidden', 'true')
  })

  it('leaves 20 px under the content of the roomy sheet', () => {
    render(modal({ presentation: 'sheet', roomy: true }))
    expect(getComputedStyle(screen.getByRole('dialog')).paddingBottom).toBe('20px')
  })

  it('draws the title at 22 px, weight 800', () => {
    render(modal({ presentation: 'sheet' }))
    const title = getComputedStyle(screen.getByText('About you'))
    expect(title.fontSize).toBe('22px')
    expect(title.fontWeight).toBe('800')
  })

  it('dims the page with the scrim at 40%, or the opacity given', () => {
    const { unmount } = render(modal({ presentation: 'sheet' }))
    const backdrop = () => document.querySelector('.MuiBackdrop-root') as HTMLElement
    expect(getComputedStyle(backdrop()).backgroundColor).toBe('rgba(18, 18, 16, 0.4)')
    unmount()
    render(modal({ presentation: 'sheet', scrimOpacity: 0.42 }))
    expect(getComputedStyle(backdrop()).backgroundColor).toBe('rgba(18, 18, 16, 0.42)')
  })

  it('is a modal dialog named by its title, with a close button named by closeLabel', () => {
    render(modal({ presentation: 'sheet', closeLabel: 'Close' }))
    const dialog = screen.getByRole('dialog', { name: 'About you' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })

  it('names the close button by closeLabel in the dialog presentation too', () => {
    render(modal({ closeLabel: 'Close' }))
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })

  it('closes with the close button, Escape and a tap on the scrim', () => {
    const onClose = vi.fn()
    render(modal({ presentation: 'sheet', onClose, closeLabel: 'Close' }))
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledTimes(1)
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(2)
    fireEvent.click(document.querySelector('.MuiBackdrop-root') as HTMLElement)
    expect(onClose).toHaveBeenCalledTimes(3)
  })

  it('ignores the scrim when closeOnBackdrop is false but still closes on Escape', () => {
    const onClose = vi.fn()
    render(modal({ presentation: 'sheet', onClose, closeOnBackdrop: false }))
    fireEvent.click(document.querySelector('.MuiBackdrop-root') as HTMLElement)
    expect(onClose).not.toHaveBeenCalled()
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('hides the close button when showClose is false', () => {
    render(modal({ presentation: 'sheet', showClose: false, closeLabel: 'Close' }))
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument()
  })

  it('puts the actions after the body', () => {
    render(modal({ presentation: 'sheet', actions: <button type="button">Save</button> }))
    const field = screen.getByLabelText('Legal name')
    const save = screen.getByRole('button', { name: 'Save' })
    expect(field.compareDocumentPosition(save)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
  })

  it('moves focus into the sheet, makes the page behind inert, and gives focus back on close', async () => {
    const trigger = document.createElement('button')
    trigger.textContent = 'Open'
    document.body.appendChild(trigger)
    trigger.focus()
    const { rerender } = render(modal({ presentation: 'sheet' }))
    await waitFor(() => expect(screen.getByRole('dialog').contains(document.activeElement)).toBe(true))
    await waitFor(() => expect(trigger).toHaveAttribute('inert'))
    rerender(modal({ presentation: 'sheet', open: false }))
    await waitFor(() => expect(trigger).not.toHaveAttribute('inert'))
    await waitFor(() => expect(document.activeElement).toBe(trigger))
    trigger.remove()
  })

  it('with auto, is a sheet below 900 px and a dialog from there up', () => {
    setViewport(600)
    const { unmount } = render(modal({ presentation: 'auto' }))
    expect(screen.getByTestId('sheet-handle')).toBeInTheDocument()
    unmount()
    setViewport(900)
    render(modal({ presentation: 'auto' }))
    expect(screen.queryByTestId('sheet-handle')).not.toBeInTheDocument()
  })

  it('with auto, does not switch while open', async () => {
    setViewport(600)
    const { rerender } = render(modal({ presentation: 'auto' }))
    expect(screen.getByTestId('sheet-handle')).toBeInTheDocument()
    setViewport(1280)
    await act(async () => {
      rerender(modal({ presentation: 'auto', title: 'About you' }))
    })
    expect(screen.getByTestId('sheet-handle')).toBeInTheDocument()
  })

  it('shows the loading overlay over the body', () => {
    render(modal({ presentation: 'sheet', loading: true }))
    expect(screen.getByRole('progressbar')).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { baseElement } = render(modal({ presentation: 'sheet', subtitle: 'Saved as you go', titleLevel: 2, closeLabel: 'Close' }))
    expect(await axe(baseElement)).toHaveNoViolations()
  })
})
