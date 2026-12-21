// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { TextLink } from './TextLink'
import type { TextLinkProps } from './TextLink.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const wrap = (props: Partial<TextLinkProps> = {}) =>
  render(
    <MitumbaThemeProvider>
      <TextLink {...props}>{props.children ?? 'Start again'}</TextLink>
    </MitumbaThemeProvider>,
  )
const style = () => getComputedStyle(screen.getByText('Start again'))

describe('TextLink', () => {
  it('renders an anchor when given href', () => {
    wrap({ href: '/restart' })
    const link = screen.getByRole('link', { name: 'Start again' })
    expect(link.tagName).toBe('A')
    expect(link).toHaveAttribute('href', '/restart')
  })

  it('renders a button when given onClick, and calls it', () => {
    const onClick = vi.fn()
    wrap({ onClick })
    const button = screen.getByRole('button', { name: 'Start again' })
    expect(button.tagName).toBe('BUTTON')
    expect(button).toHaveAttribute('type', 'button')
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('draws md at 15 px weight 700 and sm at 14 px weight 700, underlined in greenDark', () => {
    const { unmount } = wrap({ href: '#' })
    expect(style().fontSize).toBe('15px')
    expect(style().fontWeight).toBe('700')
    expect(style().lineHeight).toBe('1.2')
    expect(style().color).toBe('rgb(44, 122, 62)')
    expect(style().textDecorationLine).toBe('underline')
    expect(style().textUnderlineOffset).toBe('3px')
    expect(style().textDecorationThickness).toBe('1px')
    unmount()
    wrap({ href: '#', size: 'sm' })
    expect(style().fontSize).toBe('14px')
    expect(style().fontWeight).toBe('700')
  })

  it('is white on green', () => {
    wrap({ href: '#', tone: 'onGreen' })
    expect(style().color).toBe('rgb(255, 255, 255)')
  })

  it('disabled button is disabled, greyed and does not call onClick', () => {
    const onClick = vi.fn()
    wrap({ onClick, disabled: true })
    const button = screen.getByRole('button', { name: 'Start again' })
    expect(button).toBeDisabled()
    expect(style().color).toBe('rgb(173, 173, 168)')
    fireEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('disabled anchor has no href so it cannot be focused or followed', () => {
    wrap({ href: '/restart', disabled: true })
    const el = screen.getByText('Start again')
    expect(el.tagName).toBe('A')
    expect(el).not.toHaveAttribute('href')
    expect(el).toHaveAttribute('aria-disabled', 'true')
    expect(el).not.toHaveAttribute('tabindex')
  })

  it('has no axe violations', async () => {
    const { container } = wrap({ href: '/restart' })
    expect(await axe(container)).toHaveNoViolations()
  })
})
