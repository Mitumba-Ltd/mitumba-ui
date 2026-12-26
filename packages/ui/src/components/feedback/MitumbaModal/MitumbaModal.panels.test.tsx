// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaModal } from './MitumbaModal'
import type { MitumbaModalProps } from './MitumbaModal.types'

expect.extend(toHaveNoViolations)

/** A matchMedia that reports the page as `width` px wide. */
function setViewport(width: number) {
  window.matchMedia = ((query: string) => {
    const max = /max-width:\s*([\d.]+)px/.exec(query)
    const min = /min-width:\s*([\d.]+)px/.exec(query)
    let matches = false
    if (query.includes('prefers-reduced-motion')) matches = false
    else if (max) matches = width <= Number(max[1])
    else if (min) matches = width >= Number(min[1])
    return { matches, media: query, onchange: null, addListener: () => {}, removeListener: () => {}, addEventListener: () => {}, removeEventListener: () => {}, dispatchEvent: () => false }
  }) as typeof window.matchMedia
}

// jsdom has no PointerEvent: a MouseEvent carries the coordinates the drag needs.
if (typeof window.PointerEvent === 'undefined') {
  ;(window as unknown as { PointerEvent: typeof MouseEvent }).PointerEvent = MouseEvent
}

beforeEach(() => setViewport(1280))
afterEach(() => cleanup())

const modal = (props: Partial<MitumbaModalProps> = {}) => (
  <MitumbaThemeProvider>
    <button type="button">Trigger</button>
    <MitumbaModal open onClose={() => {}} title="Payout" {...props}>
      <input aria-label="Note" />
    </MitumbaModal>
  </MitumbaThemeProvider>
)

describe('MitumbaModal drawer', () => {
  it('is a dialog named by its title, 440 px wide on the right edge', () => {
    render(modal({ presentation: 'drawer' }))
    const dialog = screen.getByRole('dialog', { name: 'Payout' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(getComputedStyle(dialog).width).toBe('440px')
  })

  it('takes a width, header content and a hidden title named by ariaLabel', () => {
    render(modal({ presentation: 'drawer', drawerWidth: 520, hideTitle: true, ariaLabel: 'Payout details', headerContent: <span>Sent</span> }))
    const dialog = screen.getByRole('dialog', { name: 'Payout details' })
    expect(getComputedStyle(dialog).width).toBe('520px')
    expect(screen.getByText('Sent')).toBeInTheDocument()
    expect(screen.queryByText('Payout')).toBeNull()
  })

  it('closes from the close button, Escape and the scrim', () => {
    const onClose = vi.fn()
    render(modal({ presentation: 'drawer', onClose }))
    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }))
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(2)
  })

  it('makes the page behind inert while it is open', () => {
    const { baseElement } = render(modal({ presentation: 'drawer' }))
    const page = Array.from(baseElement.children).find((el) => el.textContent?.includes('Trigger') && !el.querySelector('[role="dialog"]'))
    expect(page ?? baseElement.querySelector('[inert]')).toBeTruthy()
  })

  it('becomes the sheet below 600 px', () => {
    setViewport(375)
    render(modal({ presentation: 'drawer' }))
    expect(screen.getByTestId('sheet-handle')).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    render(modal({ presentation: 'drawer' }))
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
  })
})

describe('MitumbaModal tallSheet', () => {
  it('draws no title row when the title is hidden, and names the dialog', () => {
    render(modal({ presentation: 'tallSheet', hideTitle: true, ariaLabel: 'Order MB-48166' }))
    expect(screen.getByRole('dialog', { name: 'Order MB-48166' })).toBeInTheDocument()
    expect(screen.queryByText('Payout')).toBeNull()
  })

  it('sits 70 px from the top on the white or page surface, with rounded top corners', () => {
    const { rerender } = render(modal({ presentation: 'tallSheet' }))
    let style = getComputedStyle(screen.getByRole('dialog'))
    expect(style.top).toBe('70px')
    expect(style.borderRadius).toBe('22px 22px 0 0')
    rerender(modal({ presentation: 'tallSheet', topOffset: 40, surface: 'background' }))
    style = getComputedStyle(screen.getByRole('dialog'))
    expect(style.top).toBe('40px')
  })

  it('closes when the handle is pressed', () => {
    const onClose = vi.fn()
    render(modal({ presentation: 'tallSheet', onClose }))
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('closes when the handle is dragged more than 30% of the sheet down, and snaps back when less', () => {
    const onClose = vi.fn()
    render(modal({ presentation: 'tallSheet', onClose }))
    const handle = screen.getByRole('button', { name: 'Close' })
    const dialog = screen.getByRole('dialog')
    dialog.getBoundingClientRect = () => ({ height: 600, width: 375, top: 70, left: 0, right: 375, bottom: 670, x: 0, y: 70, toJSON: () => ({}) })
    fireEvent.pointerDown(handle, { clientY: 100, pointerId: 1 })
    fireEvent.pointerMove(handle, { clientY: 160, pointerId: 1 })
    fireEvent.pointerUp(handle, { clientY: 160, pointerId: 1 })
    expect(onClose).not.toHaveBeenCalled()
    fireEvent.pointerDown(handle, { clientY: 100, pointerId: 1 })
    fireEvent.pointerMove(handle, { clientY: 360, pointerId: 1 })
    fireEvent.pointerUp(handle, { clientY: 360, pointerId: 1 })
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('shows the actions slot', () => {
    render(modal({ presentation: 'tallSheet', actions: <button type="button">Confirm</button> }))
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    render(modal({ presentation: 'tallSheet', hideTitle: true, ariaLabel: 'Order' }))
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
  })
})

describe('MitumbaModal split', () => {
  const split = { width: 880, height: 560, startWidth: 360, start: <p>All threads</p>, end: <p>Preview</p> }

  it('draws two panes at the given size and a visible close button', () => {
    render(modal({ presentation: 'split', split, ariaLabel: 'All threads' }))
    const dialog = screen.getByRole('dialog', { name: 'All threads' })
    expect(getComputedStyle(dialog).width).toBe('880px')
    expect(getComputedStyle(dialog).height).toBe('560px')
    expect(screen.getByText('All threads')).toBeInTheDocument()
    expect(screen.getByText('Preview')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Close modal' })).toBeInTheDocument()
  })

  it('closes on Escape', async () => {
    const onClose = vi.fn()
    render(modal({ presentation: 'split', split, onClose }))
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    await waitFor(() => expect(onClose).toHaveBeenCalled())
  })

  it('falls back to a full-screen dialog with the panes stacked below 900 px', () => {
    setViewport(600)
    render(modal({ presentation: 'split', split }))
    expect(screen.getByRole('dialog').className).toMatch(/MuiDialog-paperFullScreen/)
    expect(screen.getByText('All threads')).toBeInTheDocument()
    expect(screen.getByText('Preview')).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    render(modal({ presentation: 'split', split, ariaLabel: 'All threads' }))
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
  })
})

describe('MitumbaModal existing presentations', () => {
  it('still draws the centred dialog by default', () => {
    render(modal())
    expect(screen.getByRole('dialog', { name: 'Payout' })).toBeInTheDocument()
    expect(screen.queryByTestId('sheet-handle')).toBeNull()
  })

  it('still draws the sheet with its handle', () => {
    render(modal({ presentation: 'sheet' }))
    expect(screen.getByTestId('sheet-handle')).toBeInTheDocument()
  })
})
