// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { AccountChip } from './AccountChip'
import type { AccountChipProps } from './AccountChip.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const wrap = (props: Partial<AccountChipProps> = {}) =>
  render(
    <MitumbaThemeProvider>
      <AccountChip name="Achieng Otieno" initial="A" ariaLabel="Account menu" {...props} />
    </MitumbaThemeProvider>,
  )
const chip = () => screen.getByRole('button', { name: 'Account menu' })

/** The CSS text emotion has injected, to read rules that jsdom does not apply (media queries). */
const css = () => [...document.querySelectorAll('style')].map((s) => s.textContent ?? '').join('')
const hiddenUnderPhone = (el: HTMLElement) =>
  [...el.classList].some((cls) => new RegExp(`@media \\(max-width:479\\.95px\\)\\{\\.${cls}\\{[^}]*display:none`).test(css()))

describe('AccountChip', () => {
  it('is a button named by ariaLabel with aria-haspopup="menu"', () => {
    wrap()
    expect(chip().tagName).toBe('BUTTON')
    expect(chip()).toHaveAttribute('type', 'button')
    expect(chip()).toHaveAttribute('aria-haspopup', 'menu')
  })

  it('calls onClick when pressed', () => {
    const onClick = vi.fn()
    wrap({ onClick })
    fireEvent.click(chip())
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('reflects expanded in aria-expanded', () => {
    const { unmount } = wrap({ expanded: true })
    expect(chip()).toHaveAttribute('aria-expanded', 'true')
    unmount()
    wrap({ expanded: false })
    expect(chip()).toHaveAttribute('aria-expanded', 'false')
  })

  it('draws the 40 px pill with a 1 px divider border, and a 32 px greenDark avatar showing the initial', () => {
    wrap()
    const style = getComputedStyle(chip())
    expect(style.height).toBe('40px')
    expect(style.borderRadius).toBe('20px')
    expect(style.backgroundColor).toBe('rgb(255, 255, 255)')
    expect(style.borderTopColor).toBe('rgb(234, 234, 231)')
    expect(style.gap).toBe('9px')
    const avatar = screen.getByTestId('account-avatar')
    expect(avatar).toHaveTextContent('A')
    expect(getComputedStyle(avatar).width).toBe('32px')
    expect(getComputedStyle(avatar).backgroundColor).toBe('rgb(44, 122, 62)')
    expect(getComputedStyle(avatar).fontSize).toBe('13.44px')
  })

  it('shows an image in the avatar when given imageUrl', () => {
    wrap({ imageUrl: '/me.png' })
    const img = screen.getByTestId('account-avatar').querySelector('img')
    expect(img).toHaveAttribute('src', '/me.png')
    expect(img).toHaveAttribute('alt', '')
    expect(screen.getByTestId('account-avatar')).not.toHaveTextContent('A')
  })

  it('truncates a long name with an ellipsis at 180 px', () => {
    wrap({ name: 'Achieng Otieno-Wanjiru Kamau Mwangi Njoroge the Third of Kisumu County' })
    const name = getComputedStyle(screen.getByTestId('account-name'))
    expect(name.maxWidth).toBe('180px')
    expect(name.overflow).toBe('hidden')
    expect(name.textOverflow).toBe('ellipsis')
    expect(name.whiteSpace).toBe('nowrap')
    expect(name.fontWeight).toBe('600')
  })

  it('hides the name and chevron under 480 px, and keeps the avatar', () => {
    wrap()
    expect(hiddenUnderPhone(screen.getByTestId('account-name'))).toBe(true)
    expect(hiddenUnderPhone(screen.getByTestId('account-chevron'))).toBe(true)
    expect(hiddenUnderPhone(screen.getByTestId('account-avatar'))).toBe(false)
  })

  it('on green uses a translucent white fill and border, and white name', () => {
    wrap({ tone: 'onGreen' })
    const style = getComputedStyle(chip())
    expect(style.backgroundColor).toBe('rgba(255, 255, 255, 0.14)')
    expect(style.borderTopColor).toBe('rgba(255, 255, 255, 0.3)')
    expect(getComputedStyle(screen.getByTestId('account-name')).color).toBe('rgb(255, 255, 255)')
    expect(getComputedStyle(screen.getByTestId('account-avatar')).backgroundColor).toBe('rgb(44, 122, 62)')
  })

  it('has no axe violations', async () => {
    const { container } = wrap({ expanded: false })
    expect(await axe(container)).toHaveNoViolations()
  })
})
