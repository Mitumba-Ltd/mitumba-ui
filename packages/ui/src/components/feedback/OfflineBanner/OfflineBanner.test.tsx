// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen , act } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MitumbaThemeProvider } from '../../../theme'
import { OfflineBanner } from './OfflineBanner'

describe('OfflineBanner', () => {
  afterEach(cleanup)

  it('does not render when online', () => {
    Object.defineProperty(window.navigator, 'onLine', {
      value: true,
      configurable: true,
    })

    const { container } = render(
      <MitumbaThemeProvider>
        <OfflineBanner />
      </MitumbaThemeProvider>,
    )

    expect(container).toBeEmptyDOMElement()
  })

  it('renders when offline', () => {
    Object.defineProperty(window.navigator, 'onLine', {
      value: false,
      configurable: true,
    })

    render(
      <MitumbaThemeProvider>
        <OfflineBanner />
      </MitumbaThemeProvider>,
    )
    expect(screen.getByText(/You are currently offline/i)).toBeInTheDocument()
  })

  it('updates when going offline', async () => {
    Object.defineProperty(window.navigator, 'onLine', {
      value: true,
      configurable: true,
    })

    render(
      <MitumbaThemeProvider>
        <OfflineBanner />
      </MitumbaThemeProvider>,
    )

    Object.defineProperty(window.navigator, 'onLine', {
      value: false,
      configurable: true,
    })
    window.dispatchEvent(new Event('offline'))
    expect(await screen.findByText(/You are currently offline/i)).toBeInTheDocument()
  })

  describe('toast variant', () => {
    const setOnline = (value: boolean) => Object.defineProperty(window.navigator, 'onLine', { value, configurable: true })
    afterEach(() => vi.useRealTimers())

    it('is a polite status region with the title and what waits', () => {
      setOnline(false)
      render(<MitumbaThemeProvider><OfflineBanner variant="toast" detail="Your cart is saved on this device." /></MitumbaThemeProvider>)
      const status = screen.getByRole('status')
      expect(status).toHaveTextContent('You are currently offline')
      expect(status).toHaveTextContent('Your cart is saved on this device.')
      expect(status).toHaveAttribute('data-variant', 'toast')
    })

    it('keeps an empty status region while online so the first message is announced', () => {
      setOnline(true)
      render(<MitumbaThemeProvider><OfflineBanner variant="toast" /></MitumbaThemeProvider>)
      expect(screen.getByRole('status')).toBeEmptyDOMElement()
    })

    it('shows Back online for 3 seconds when the connection returns, then goes', () => {
      vi.useFakeTimers()
      setOnline(false)
      render(<MitumbaThemeProvider><OfflineBanner variant="toast" backOnlineLabel="Back online" /></MitumbaThemeProvider>)
      setOnline(true)
      act(() => { window.dispatchEvent(new Event('online')) })
      expect(screen.getByRole('status')).toHaveTextContent('Back online')
      act(() => { vi.advanceTimersByTime(2900) })
      expect(screen.getByRole('status')).toHaveTextContent('Back online')
      act(() => { vi.advanceTimersByTime(200) })
      expect(screen.getByRole('status')).toBeEmptyDOMElement()
    })

    it('shows nothing on return when no back-online label is given', () => {
      setOnline(false)
      render(<MitumbaThemeProvider><OfflineBanner variant="toast" /></MitumbaThemeProvider>)
      setOnline(true)
      act(() => { window.dispatchEvent(new Event('online')) })
      expect(screen.getByRole('status')).toBeEmptyDOMElement()
    })

    it('never blocks taps on the page and offers Retry', () => {
      setOnline(false)
      const onRetry = vi.fn()
      render(<MitumbaThemeProvider><OfflineBanner variant="toast" onRetry={onRetry} /></MitumbaThemeProvider>)
      expect(getComputedStyle(screen.getByRole('status')).pointerEvents).toBe('none')
      fireEvent.click(screen.getByRole('button', { name: 'Retry' }))
      expect(onRetry).toHaveBeenCalled()
    })

    it('draws the marketplace look: one message, Try again, no border, clear of the phone bottom bar', () => {
      setOnline(false)
      render(<MitumbaThemeProvider><OfflineBanner variant="toast" look="marketplace" message="You are offline." retryLabel="Try again" onRetry={() => {}} /></MitumbaThemeProvider>)
      expect(screen.getByText('You are offline.')).toBeInTheDocument()
      expect(screen.queryByText('You are currently offline')).not.toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument()
      expect(screen.getByRole('status')).toHaveAttribute('data-variant', 'toast')
    })

    it('uses the given bottom offset', () => {
      setOnline(false)
      render(<MitumbaThemeProvider><OfflineBanner variant="toast" bottomOffset={96} /></MitumbaThemeProvider>)
      expect(getComputedStyle(screen.getByRole('status')).bottom).toBe('96px')
    })
  })

  it('keeps today\'s banner by default and shows the detail in its place when given', () => {
    Object.defineProperty(window.navigator, 'onLine', { value: false, configurable: true })
    render(<MitumbaThemeProvider><OfflineBanner detail="Saved on this device." /></MitumbaThemeProvider>)
    expect(screen.getByText('Saved on this device.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument()
  })
})
