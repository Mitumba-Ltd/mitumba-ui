// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { IconPointList } from './IconPointList'
import type { IconPointListProps } from './IconPointList.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const points = [
  { icon: 'verified_user', title: 'Sell what you show', description: 'Photos match the piece.' },
  { icon: 'payments', title: 'Get paid after delivery', description: 'Money is released on delivery.' },
]
const ui = (p: Partial<IconPointListProps> = {}) => (
  <MitumbaThemeProvider>
    {/* eslint-disable-next-line react/jsx-props-no-spreading */}
    <IconPointList points={points} aria-label="What you agree to" {...p} />
  </MitumbaThemeProvider>
)

describe('IconPointList', () => {
  it('is a named list with one item per point, title then line', () => {
    render(ui())
    const list = screen.getByRole('list', { name: 'What you agree to' })
    const items = within(list).getAllByRole('listitem')
    expect(items).toHaveLength(2)
    expect(items[0]).toHaveTextContent(/Sell what you showPhotos match the piece\.$/)
  })

  it('hides the icons from assistive tech', () => {
    render(ui())
    screen.getAllByTestId('point-square').forEach((sq) => expect(sq).toHaveAttribute('aria-hidden', 'true'))
  })

  it('draws 36 px squares with radius 11 and 12 px rows in the small size', () => {
    render(ui())
    expect(screen.getAllByTestId('point-square')[0]).toHaveStyle({ width: '36px', height: '36px', borderRadius: '11px', backgroundColor: '#EAF5EC' })
    expect(screen.getByRole('list')).toHaveStyle({ gap: '12px' })
    expect(document.querySelector('[data-icon="verified_user"]')).toHaveStyle({ fontSize: '20px' })
  })

  it('draws 38 px squares with radius 12, 21 px icons and 14 px rows in the medium size', () => {
    render(ui({ size: 'md' }))
    expect(screen.getAllByTestId('point-square')[0]).toHaveStyle({ width: '38px', height: '38px', borderRadius: '12px' })
    expect(screen.getByRole('list')).toHaveStyle({ gap: '14px' })
    expect(document.querySelector('[data-icon="verified_user"]')).toHaveStyle({ fontSize: '21px' })
  })

  it('has no axe violations', async () => {
    const { container } = render(ui())
    expect(await axe(container)).toHaveNoViolations()
  })
})
