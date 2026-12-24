// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { Icon } from './Icon'
import type { IconProps } from './Icon.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const wrap = (props: Partial<IconProps> = {}) =>
  render(
    <MitumbaThemeProvider>
      <button type="button">
        Try again
        <Icon name="refresh" {...props} />
      </button>
    </MitumbaThemeProvider>,
  )

describe('Icon', () => {
  it('is decorative by default: hidden from assistive tech and not an image', () => {
    const { container } = wrap()
    const glyph = container.querySelector('[data-icon="refresh"]')
    expect(glyph).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('img')).toBeNull()
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument()
  })

  it('draws 20 px by default and the given size otherwise', () => {
    const { container, rerender } = wrap()
    expect(container.querySelector('[data-icon="refresh"]')).toHaveStyle({ width: '20px', height: '20px' })
    cleanup()
    const next = wrap({ size: 32 })
    expect(next.container.querySelector('[data-icon="refresh"]')).toHaveStyle({ width: '32px', height: '32px' })
    expect(rerender).toBeDefined()
  })

  it('with a label it is an image with that name', () => {
    wrap({ label: 'Refresh' })
    expect(screen.getByRole('img', { name: 'Refresh' })).toBeInTheDocument()
  })

  it('draws the filled glyph with a different style from the outlined one', () => {
    const plain = wrap().container.querySelector('[data-icon="refresh"]')?.className
    cleanup()
    const filled = wrap({ filled: true }).container.querySelector('[data-icon="refresh"]')?.className
    expect(plain).toBeTruthy()
    expect(filled).not.toBe(plain)
  })

  it('has no axe violations, decorative or labelled', async () => {
    const a = wrap()
    expect(await axe(a.container)).toHaveNoViolations()
    cleanup()
    const b = wrap({ label: 'Refresh' })
    expect(await axe(b.container)).toHaveNoViolations()
  })
})