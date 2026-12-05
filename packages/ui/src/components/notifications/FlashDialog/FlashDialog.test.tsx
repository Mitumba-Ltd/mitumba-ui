// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { FlashDialog } from './FlashDialog'
import type { FlashDialogContent, FlashDialogProps } from './FlashDialog.types'

expect.extend(toHaveNoViolations)

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

const SECURITY: FlashDialogContent = {
  kind: 'security',
  title: 'New sign-in to your account',
  body: 'Chrome on Windows, near Nairobi. Was this you?',
  meta: 'Chrome on Windows · near Nairobi',
  actions: [{ id: 'secure', label: 'No, secure my account', tone: 'danger' }, { id: 'confirm', label: 'Yes, it was me', tone: 'secondary' }],
  dismissible: false,
}

const STATUS: FlashDialogContent = {
  kind: 'service_status',
  title: 'M-Pesa payments are delayed',
  body: 'Payments take longer to confirm.',
  actions: [{ id: 'ok', label: 'OK' }, { id: 'later', label: 'Later', tone: 'quiet' }, { id: 'extra', label: 'Ignored' }],
  dismissible: true,
}

function setWidth(width: number) {
  window.matchMedia = ((query: string) => {
    const max = /max-width:\s*([\d.]+)px/.exec(query)
    const min = /min-width:\s*([\d.]+)px/.exec(query)
    const matches = (max ? width <= Number(max[1]) : true) && (min ? width >= Number(min[1]) : true)
    return { matches, media: query, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false }
  }) as typeof window.matchMedia
}

function renderFlash(props: Partial<FlashDialogProps> = {}) {
  const handlers = { onAction: vi.fn(), onPickNumber: vi.fn(), onDismiss: vi.fn() }
  const view = render(
    <MitumbaThemeProvider>
      <FlashDialog
        open
        flash={props.flash === undefined ? SECURITY : props.flash}
        variant={props.variant}
        queue={props.queue}
        busy={props.busy}
        titleLevel={props.titleLevel}
        kindLabels={props.kindLabels}
        onAction={handlers.onAction}
        onPickNumber={handlers.onPickNumber}
        onDismiss={handlers.onDismiss}
      />
    </MitumbaThemeProvider>,
  )
  return { ...handlers, ...view }
}

describe('FlashDialog', () => {
  it('shows a security alert that only an answer closes', async () => {
    setWidth(1280)
    const { onAction, onDismiss, baseElement } = renderFlash()
    const dialog = screen.getByRole('alertdialog')
    expect(dialog).toHaveAccessibleName('New sign-in to your account')
    expect(screen.getByText('Security')).toBeInTheDocument()
    expect(screen.getByText('Chrome on Windows · near Nairobi')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Dismiss' })).not.toBeInTheDocument()
    fireEvent.keyDown(dialog, { key: 'Escape' })
    expect(onDismiss).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'No, secure my account' }))
    expect(onAction).toHaveBeenCalledWith('secure')
    expect(await axe(baseElement)).toHaveNoViolations()
  })

  it('dismisses a dismissible alert with the close button or Esc, and shows at most two actions', () => {
    setWidth(1280)
    const { onDismiss, onAction } = renderFlash({ flash: STATUS, queue: { position: 1, total: 2 } })
    expect(screen.getByText('1 of 2')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Ignored' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Later' }))
    expect(onAction).toHaveBeenCalledWith('later')
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }))
    fireEvent.keyDown(screen.getByRole('alertdialog'), { key: 'Escape' })
    expect(onDismiss).toHaveBeenCalledTimes(2)
  })

  it('shows numbers to pick with a countdown, and disables them once expired', () => {
    setWidth(1280)
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-12T09:00:00.000Z'))
    const { onPickNumber } = renderFlash({
      flash: { kind: 'approval', title: 'Approve sign-in?', body: 'Tap the number shown.', numbers: [12, 47, 83], expiresAt: '2026-12-12T09:01:52.000Z', actions: [{ id: 'deny', label: 'Deny', tone: 'quiet' }], dismissible: false },
    })
    expect(screen.getByRole('timer')).toHaveTextContent('Expires in 1:52.')
    fireEvent.click(screen.getByRole('button', { name: 'Number 47' }))
    expect(onPickNumber).toHaveBeenCalledWith(47)
    act(() => { vi.advanceTimersByTime(120_000) })
    expect(screen.getByRole('timer')).toHaveTextContent('This request has expired.')
    expect(screen.getByRole('button', { name: 'Number 47' })).toBeDisabled()
  })

  it('ignores an unreadable expiry, and disables buttons while busy', () => {
    setWidth(1280)
    renderFlash({ flash: { ...SECURITY, numbers: [12], expiresAt: 'soon' }, busy: true })
    expect(screen.queryByRole('timer')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Yes, it was me' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Number 12' })).toBeDisabled()
  })

  it('is a bottom sheet on phones that a swipe down dismisses, when dismissible', async () => {
    setWidth(375)
    const { onDismiss, baseElement } = renderFlash({ flash: { ...STATUS, image: 'https://cdn.test/a.jpg' } })
    const sheet = screen.getByRole('alertdialog')
    fireEvent.touchStart(sheet, { touches: [{ clientY: 100 }] })
    fireEvent.touchMove(sheet, { touches: [{ clientY: 150 }] })
    fireEvent.touchEnd(sheet)
    expect(onDismiss).not.toHaveBeenCalled()
    fireEvent.touchStart(sheet, { touches: [{ clientY: 100 }] })
    fireEvent.touchMove(sheet, { touches: [{ clientY: 300 }] })
    fireEvent.touchEnd(sheet)
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(await axe(baseElement)).toHaveNoViolations()
  })

  it('does not swipe away an alert that needs an answer', () => {
    setWidth(375)
    const { onDismiss } = renderFlash()
    const sheet = screen.getByRole('alertdialog')
    fireEvent.touchStart(sheet, { touches: [{ clientY: 100 }] })
    fireEvent.touchMove(sheet, { touches: [{ clientY: 400 }] })
    fireEvent.touchEnd(sheet)
    expect(onDismiss).not.toHaveBeenCalled()
  })

  it('has a console style, translated kind labels, and renders nothing without a flash', () => {
    setWidth(1280)
    renderFlash({ variant: 'console', kindLabels: { security: 'Usalama' }, titleLevel: 3 })
    expect(screen.getByText('Usalama')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('New sign-in to your account')
    cleanup()
    const { container } = renderFlash({ flash: null })
    expect(container).toBeEmptyDOMElement()
  })
})
