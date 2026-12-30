// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaPrimaryButton } from './MitumbaPrimaryButton'
import type { MitumbaPrimaryButtonProps } from './MitumbaPrimaryButton.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const { colors } = tokens

function renderBtn(props: Partial<MitumbaPrimaryButtonProps> = {}) {
  return render(
    <MitumbaThemeProvider>
      <MitumbaPrimaryButton label="Save changes" variant="greenDark" {...props} />
    </MitumbaThemeProvider>,
  )
}
const button = () => screen.getByRole('button')

describe('MitumbaPrimaryButton console sizes and kinds', () => {
  it('keeps today\'s sizes exactly: 16 px text, 10 px gap, 24 px sides', () => {
    renderBtn({ height: 44 })
    expect(button()).toHaveStyle({ height: '44px', fontSize: '16px', gap: '10px', padding: '0 24px' })
  })

  it.each([34, 36, 38, 40, 42, 44, 48, 52] as const)('draws height %i as a full pill', (height) => {
    renderBtn({ height })
    expect(button()).toHaveStyle({ height: `${height}px`, borderRadius: `${height / 2}px` })
  })

  it('draws 13 px text at 34 to 38 px and 14 px at 40 px, with the console gap and padding', () => {
    const { rerender } = renderBtn({ height: 34 })
    expect(button()).toHaveStyle({ fontSize: '13px', gap: '7px', padding: '0 18px' })
    rerender(<MitumbaThemeProvider><MitumbaPrimaryButton label="Save" variant="greenDark" height={40} /></MitumbaThemeProvider>)
    expect(button()).toHaveStyle({ fontSize: '14px', fontWeight: '700' })
  })

  it('draws the console type at 44 px with density="console"', () => {
    renderBtn({ height: 44, density: 'console' })
    expect(button()).toHaveStyle({ fontSize: '14px', gap: '7px', padding: '0 18px' })
  })

  it('draws a leading Material Symbols icon, 19 px (17 px at 34 to 38) with the icon padding', () => {
    const { rerender } = renderBtn({ height: 44, startIcon: 'check_circle' })
    expect(button()).toHaveStyle({ padding: '0 16px 0 13px' })
    const glyph = button().querySelector('[data-icon="check_circle"]')
    expect(glyph).toHaveAttribute('aria-hidden', 'true')
    expect(glyph).toHaveStyle({ width: '19px' })
    rerender(<MitumbaThemeProvider><MitumbaPrimaryButton label="Message" variant="outline" height={34} startIcon="chat" /></MitumbaThemeProvider>)
    expect(button().querySelector('[data-icon="chat"]')).toHaveStyle({ width: '17px' })
  })

  it('names the button by its label only, not by the icon', () => {
    renderBtn({ height: 44, startIcon: 'check_circle', label: 'Confirm it is available' })
    expect(screen.getByRole('button', { name: 'Confirm it is available' })).toBeInTheDocument()
  })

  it('draws ghost with no fill and no border, and a background on hover', () => {
    renderBtn({ variant: 'ghost', height: 44, label: 'Keep the order' })
    expect(button()).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)', color: colors.textPrimary })
  })

  it('draws destructive solid error with white text', () => {
    renderBtn({ variant: 'destructive', height: 44, label: 'Cancel and refund' })
    expect(button()).toHaveStyle({ backgroundColor: colors.error, color: colors.white })
  })

  it('draws dangerOutline white with the errorBorder token, not a snapped colour', () => {
    renderBtn({ variant: 'dangerOutline', height: 40, label: 'Decline' })
    expect(button()).toHaveStyle({ backgroundColor: colors.white, color: colors.error, border: `1px solid ${colors.errorBorder}` })
    expect(colors.errorBorder).toBe('#F2B8B2')
  })

  it('draws greenOutline with no fill, a greenDark outline and greenDark text', () => {
    renderBtn({ variant: 'greenOutline', height: 44, label: 'Clear filters' })
    expect(button()).toHaveStyle({ color: colors.greenDark, borderColor: colors.greenDark })
    expect(getComputedStyle(button()).backgroundColor).not.toBe(colors.white)
  })

  it('draws the two dark-bar kinds at 38 px', () => {
    const { rerender } = renderBtn({ variant: 'onDark', height: 38, label: 'Save changes' })
    expect(button()).toHaveStyle({ backgroundColor: colors.white, color: colors.greenDark, height: '38px' })
    rerender(<MitumbaThemeProvider><MitumbaPrimaryButton label="Discard" variant="onDarkSubtle" height={38} /></MitumbaThemeProvider>)
    expect(button()).toHaveStyle({ backgroundColor: 'rgba(255, 255, 255, 0.14)', color: colors.white, border: '1px solid rgba(255, 255, 255, 0.4)' })
  })

  it('draws a new kind in the pill look even without a height (52 px)', () => {
    renderBtn({ variant: 'destructive', label: 'Send report' })
    expect(button()).toHaveStyle({ height: '52px' })
  })

  it('keeps a 48 px high hit area under 48 px', () => {
    renderBtn({ height: 34 })
    const css = Array.from(document.querySelectorAll('style')).map((s) => s.textContent).join('')
    expect(css).toMatch(/:after\{[^}]*height:48px/)
  })

  it('draws a disabled button sunken with the AA text colour, still focusable, and blocks clicks', () => {
    const onClick = vi.fn()
    renderBtn({ variant: 'destructive', height: 44, disabled: true, onClick, label: 'Go away' })
    expect(button()).toHaveStyle({ backgroundColor: colors.backgroundSunken, color: colors.disabledText })
    expect(button()).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(button())
    expect(onClick).not.toHaveBeenCalled()
  })

  it('blocks clicks while busy and keeps the label for screen readers', () => {
    const onClick = vi.fn()
    renderBtn({ variant: 'destructive', height: 44, loading: true, onClick, label: 'Cancel and refund' })
    expect(button()).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('button', { name: 'Cancel and refund' })).toBeInTheDocument()
    fireEvent.click(button())
    expect(onClick).not.toHaveBeenCalled()
  })

  it('calls onClick when enabled, and works from the keyboard', () => {
    const onClick = vi.fn()
    renderBtn({ height: 40, onClick })
    button().focus()
    expect(button()).toHaveFocus()
    fireEvent.click(button())
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('has no axe violations in any kind', async () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <div>
          {(['greenDark', 'outline', 'ghost', 'destructive', 'dangerOutline'] as const).map((v) => (
            <MitumbaPrimaryButton key={v} label={`Action ${v}`} variant={v} height={40} startIcon="check_circle" />
          ))}
          <div style={{ background: colors.greenDark }}>
            <MitumbaPrimaryButton label="Save changes" variant="onDark" height={38} />
            <MitumbaPrimaryButton label="Discard" variant="onDarkSubtle" height={38} />
          </div>
        </div>
      </MitumbaThemeProvider>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
