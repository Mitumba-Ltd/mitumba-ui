// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaAvatar } from './MitumbaAvatar'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const wrap = (node: React.ReactNode) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)
const mark = (container: HTMLElement) => container.querySelector('[data-shape="square"]') as HTMLElement

describe('MitumbaAvatar square mark', () => {
  it('keeps the circle unchanged by default', () => {
    const { container } = wrap(<MitumbaAvatar name="Corner Stall" />)
    expect(mark(container)).toBeNull()
    expect(screen.getByText('CS')).toBeInTheDocument()
  })

  it.each([[40, 11], [46, 13], [60, 17], [72, 20]])('rounds the corners to 0.28 of a %i px size (%i px)', (size, radius) => {
    const { container } = wrap(<MitumbaAvatar shape="square" size={size} name="Corner Stall" />)
    expect(mark(container)).toHaveStyle({ width: `${size}px`, height: `${size}px`, borderRadius: `${radius}px` })
  })

  it('draws the first letters at 0.36 of the size in the heading font', () => {
    const { container } = wrap(<MitumbaAvatar shape="square" size={60} name="corner stall shop" />)
    const el = mark(container)
    expect(el).toHaveTextContent('CS')
    expect(el).toHaveStyle({ fontSize: '21.6px', fontWeight: '800' })
  })

  it.each(['earth', 'green', 'info', 'ink'] as const)('has the %s tone', (tone) => {
    const { container } = wrap(<MitumbaAvatar shape="square" tone={tone} name="Ab" />)
    expect(mark(container)).toHaveAttribute('data-tone', tone)
  })

  it('draws a 3 px white ring only when asked', () => {
    const first = wrap(<MitumbaAvatar shape="square" size={48} name="Ab" ring />)
    expect(mark(first.container)).toHaveStyle({ boxShadow: '0 0 0 3px #FFFFFF' })
    first.unmount()
    const second = wrap(<MitumbaAvatar shape="square" size={48} name="Ab" />)
    expect(mark(second.container).style.boxShadow).toBe('')
  })

  it('is decorative by default and an image when it has alt', () => {
    const first = wrap(<MitumbaAvatar shape="square" name="Ab" />)
    expect(mark(first.container)).toHaveAttribute('aria-hidden', 'true')
    first.unmount()
    wrap(<MitumbaAvatar shape="square" name="Ab" alt="Corner Stall logo" />)
    expect(screen.getByRole('img', { name: 'Corner Stall logo' })).toBeInTheDocument()
  })

  it('cover-crops a logo in the same shape', () => {
    const { container } = wrap(<MitumbaAvatar shape="square" size={72} imageUrl="https://example.test/logo.png" alt="Logo" />)
    expect(container.querySelector('img')).toHaveAttribute('src', 'https://example.test/logo.png')
    expect(mark(container)).toHaveStyle({ borderRadius: '20px' })
  })

  it('has no axe violations', async () => {
    const { container } = wrap(<MitumbaAvatar shape="square" size={46} name="Corner Stall" alt="Corner Stall" tone="info" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
