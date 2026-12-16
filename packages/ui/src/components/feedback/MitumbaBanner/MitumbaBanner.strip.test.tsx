// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaBanner } from './MitumbaBanner'
import type { MitumbaBannerProps } from './MitumbaBanner.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const ui = (p: Partial<MitumbaBannerProps> = {}, text = 'That code didn’t work. You have 2 tries left.') => (
  <MitumbaThemeProvider>
    {/* eslint-disable-next-line react/jsx-props-no-spreading */}
    <MitumbaBanner appearance="strip" severity="error" {...p}>
      {text}
    </MitumbaBanner>
  </MitumbaThemeProvider>
)

describe('MitumbaBanner appearance="strip"', () => {
  it('announces an error as an alert and the other tones as a status', () => {
    const { rerender } = render(ui())
    expect(screen.getByRole('alert')).toHaveTextContent('That code didn’t work. You have 2 tries left.')
    const others = ['info', 'success', 'warning'] as const
    others.forEach((severity) => {
      rerender(ui({ severity }))
      expect(screen.getByRole('status')).toBeInTheDocument()
      expect(screen.queryByRole('alert')).toBeNull()
    })
  })

  it('draws each tone with its colours and icon', () => {
    const cases = [
      ['error', '#FCECEB', '#A52714', 'error'],
      ['info', '#E8F4FD', '#1B4F72', 'info'],
      ['success', '#EAF5EC', '#2C7A3E', 'check_circle'],
      ['warning', '#FEF3E2', '#A04A06', 'schedule'],
    ] as const
    cases.forEach(([severity, bg, fg, icon]) => {
      const { container, unmount } = render(ui({ severity }))
      const strip = container.querySelector('[role]') as HTMLElement
      expect(strip).toHaveStyle({ backgroundColor: bg, color: fg, borderRadius: '14px', paddingTop: '12px', paddingLeft: '14px', gap: '10px' })
      expect(strip.querySelector(`[data-icon="${icon}"]`)).toHaveStyle({ fontSize: '20px' })
      unmount()
    })
  })

  it('takes a Material Symbols name as the icon', () => {
    render(ui({ severity: 'warning', icon: 'link_off' }, 'That link was taken.'))
    expect(document.querySelector('[data-icon="link_off"]')).not.toBeNull()
  })

  it('has no title and no close button', () => {
    render(ui({ onClose: vi.fn() }))
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.queryByRole('heading')).toBeNull()
  })

  it('fires onAction from the underlined action by click or keyboard focus and click', () => {
    const onAction = vi.fn()
    render(ui({ actionLabel: 'Try again', onAction }, 'We couldn’t save your details. Nothing you typed is lost.'))
    const button = screen.getByRole('button', { name: 'Try again' })
    expect(button).toHaveStyle({ textDecoration: 'underline', whiteSpace: 'nowrap' })
    button.focus()
    expect(button).toHaveFocus()
    fireEvent.click(button)
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it('keeps the banner look by default', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaBanner title="Saved">Your changes are live.</MitumbaBanner>
      </MitumbaThemeProvider>,
    )
    expect(screen.getByText('Saved')).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = render(ui({ actionLabel: 'Try again', onAction: vi.fn() }))
    expect(await axe(container)).toHaveNoViolations()
  })
})
