// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { OptionalSection } from './OptionalSection'
import type { OptionalSectionProps } from './OptionalSection.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

function Field() {
  const [v, setV] = useState('')
  return (
    <label htmlFor="tagline">
      Tagline
      <input id="tagline" value={v} onChange={(e) => setV(e.target.value)} />
    </label>
  )
}

const ui = (p: Partial<OptionalSectionProps> = {}) => (
  <MitumbaThemeProvider>
    <OptionalSection
      icon="add_photo_alternate"
      title="Add a tagline, logo and banner"
      description="Optional. You can do this later."
      // eslint-disable-next-line react/jsx-props-no-spreading
      {...p}
    >
      <Field />
    </OptionalSection>
  </MitumbaThemeProvider>
)

const row = () => screen.getByRole('button', { name: /Add a tagline, logo and banner/ })

describe('OptionalSection', () => {
  it('is one button whose name includes the description', () => {
    render(ui())
    expect(row()).toHaveAccessibleName('Add a tagline, logo and banner Optional. You can do this later.')
    expect(row()).toHaveAttribute('type', 'button')
  })

  it('is closed by default, with aria-expanded and aria-controls on the region', () => {
    render(ui())
    expect(row()).toHaveAttribute('aria-expanded', 'false')
    const region = document.getElementById(row().getAttribute('aria-controls') as string) as HTMLElement
    expect(region).not.toBeVisible()
    expect(document.querySelector('[data-icon="expand_more"]')).not.toBeNull()
  })

  it('opens on click, shows the fields and turns the chevron, keeping focus on the row', () => {
    render(ui())
    row().focus()
    fireEvent.click(row())
    expect(row()).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('region', { name: 'Add a tagline, logo and banner' })).toBeVisible()
    expect(document.querySelector('[data-icon="expand_less"]')).not.toBeNull()
    expect(row()).toHaveFocus()
  })

  it('keeps typed values when closed and opened again', () => {
    render(ui({ defaultOpen: true }))
    fireEvent.change(screen.getByLabelText('Tagline'), { target: { value: 'Pre-loved, hand-picked' } })
    fireEvent.click(row())
    fireEvent.click(row())
    expect(screen.getByLabelText('Tagline')).toHaveValue('Pre-loved, hand-picked')
  })

  it('follows the open prop and reports changes when controlled', () => {
    const onOpenChange = vi.fn()
    render(ui({ open: false, onOpenChange }))
    fireEvent.click(row())
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(row()).toHaveAttribute('aria-expanded', 'false')
  })

  it('draws the dashed control box', () => {
    const { container } = render(ui())
    expect(container.querySelector('button')?.parentElement).toHaveStyle({ border: '1px dashed #D9D9D5', borderRadius: '14px' })
    expect(row()).toHaveStyle({ paddingTop: '14px', paddingLeft: '16px', gap: '12px' })
  })

  it('has no axe violations open and closed', async () => {
    const { container } = render(ui())
    expect(await axe(container)).toHaveNoViolations()
    fireEvent.click(row())
    expect(await axe(container)).toHaveNoViolations()
  })
})
