// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { StepHeader } from './StepHeader'
import type { StepHeaderProps } from './StepHeader.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const ui = (p: Partial<StepHeaderProps> = {}) => (
  <MitumbaThemeProvider>
    {/* eslint-disable-next-line react/jsx-props-no-spreading */}
    <StepHeader step={2} total={3} name="Your shop" {...p} />
  </MitumbaThemeProvider>
)

describe('StepHeader', () => {
  it('writes the real text in sentence case and upper-cases it with CSS', () => {
    render(ui())
    const text = screen.getByText('Step 2 of 3 · Your shop')
    expect(text).toHaveStyle({ textTransform: 'uppercase' })
    expect(text.tagName).toBe('P')
  })

  it('is not a heading', () => {
    render(ui())
    expect(screen.queryByRole('heading')).toBeNull()
  })

  it('fills the template the app passes', () => {
    render(ui({ label: 'Hatua {step} kati ya {total} · {name}', name: 'Duka lako' }))
    expect(screen.getByText('Hatua 2 kati ya 3 · Duka lako')).toBeInTheDocument()
  })

  it('draws one hidden dot per step, the current one 24 px and the rest 8 px', () => {
    render(ui({ step: 2, total: 5 }))
    const dots = screen.getByTestId('step-dots')
    expect(dots).toHaveAttribute('aria-hidden', 'true')
    const items = Array.from(dots.children) as HTMLElement[]
    expect(items).toHaveLength(5)
    expect(items[1]).toHaveStyle({ width: '24px', height: '8px' })
    expect(items[0]).toHaveStyle({ width: '8px', backgroundColor: '#2C7A3E' })
    expect(items[1]).toHaveStyle({ backgroundColor: '#2C7A3E' })
    expect(items[2]).toHaveStyle({ width: '8px', backgroundColor: '#D9D9D5' })
    expect(dots).toHaveStyle({ gap: '5px' })
  })

  it('has no axe violations', async () => {
    const { container } = render(ui())
    expect(await axe(container)).toHaveNoViolations()
  })
})
