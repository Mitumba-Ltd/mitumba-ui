// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaSkeleton } from './MitumbaSkeleton'

afterEach(() => {
  cleanup()
})

describe('MitumbaSkeleton', () => {
  it('renders with given width and height', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaSkeleton width={100} height={20} />
      </MitumbaThemeProvider>,
    )
    const skeleton = screen.getByLabelText('Loading content...')
    expect(skeleton).toHaveStyle({ width: '100px', height: '20px' })
  })

  it('renders rectangular variant', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaSkeleton width={100} height={20} variant="rectangular" />
      </MitumbaThemeProvider>,
    )
    const skeleton = screen.getByLabelText('Loading content...')
    expect(skeleton).toHaveStyle('border-radius: 2px')
  })

  it('renders rounded variant', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaSkeleton width={100} height={20} variant="rounded" />
      </MitumbaThemeProvider>,
    )
    const skeleton = screen.getByLabelText('Loading content...')
    expect(skeleton).toHaveStyle('border-radius: 8px')
  })

  it('renders circular variant', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaSkeleton width={100} height={100} variant="circular" />
      </MitumbaThemeProvider>,
    )
    const skeleton = screen.getByLabelText('Loading content...')
    expect(skeleton).toHaveStyle({ borderRadius: '50%' })
  })

  it('applies custom border radius', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaSkeleton width={100} height={20} borderRadius={8} />
      </MitumbaThemeProvider>,
    )
    const skeleton = screen.getByLabelText('Loading content...')
    expect(skeleton).toHaveStyle({ borderRadius: '8px' })
  })
})

describe('MitumbaSkeleton tones', () => {
  it('is aria-hidden and unlabelled when a tone is set', () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <MitumbaSkeleton tone="default" width="70%" height={30} />
      </MitumbaThemeProvider>,
    )
    const block = container.querySelector('[data-tone="default"]')
    expect(block).toHaveAttribute('aria-hidden', 'true')
    expect(block).not.toHaveAttribute('aria-label')
    expect(screen.queryByLabelText('Loading content...')).not.toBeInTheDocument()
  })

  it('draws the grey shimmer with radius md unless set', () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <MitumbaSkeleton tone="default" width={100} height={16} />
        <MitumbaSkeleton tone="default" width={100} height={52} borderRadius={14} />
      </MitumbaThemeProvider>,
    )
    const [a, b] = [...container.querySelectorAll('[data-tone="default"]')] as HTMLElement[]
    expect(getComputedStyle(a).borderRadius).toBe('8px')
    expect(getComputedStyle(a).backgroundImage || getComputedStyle(a).background).toContain('linear-gradient')
    expect(getComputedStyle(b).borderRadius).toBe('14px')
    expect(a).toHaveStyle({ width: '100px', height: '16px' })
  })

  it('draws a flat greenLight block for the accent tone', () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <MitumbaSkeleton tone="accent" width="100%" height={52} borderRadius={26} />
      </MitumbaThemeProvider>,
    )
    const block = container.querySelector('[data-tone="accent"]') as HTMLElement
    expect(getComputedStyle(block).backgroundColor || getComputedStyle(block).background).toMatch(/rgb\(234, 245, 236\)|#EAF5EC/i)
    expect(getComputedStyle(block).borderRadius).toBe('26px')
  })

  it('keeps the original block when no tone is set', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaSkeleton width={100} height={20} />
      </MitumbaThemeProvider>,
    )
    expect(screen.getByLabelText('Loading content...')).toBeInTheDocument()
  })
})
