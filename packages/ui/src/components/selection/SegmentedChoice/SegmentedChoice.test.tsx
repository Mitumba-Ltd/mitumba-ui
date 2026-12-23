// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { SegmentedChoice } from './SegmentedChoice'
import type { SegmentedChoiceProps } from './SegmentedChoice.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const two = [
  { value: 'company', title: 'Registered business', description: 'A company or a business name' },
  { value: 'person', title: 'Just me', description: 'You trade under your own name' },
]
const three = [...two, { value: 'group', title: 'A group', description: 'Several people trade together' }]

function ui(over: Partial<SegmentedChoiceProps> = {}) {
  return (
    <MitumbaThemeProvider>
      <SegmentedChoice
        label={over.label ?? 'Who sells'}
        showLabel={over.showLabel}
        options={over.options ?? two}
        value={over.value === undefined ? 'company' : over.value}
        onChange={over.onChange ?? vi.fn()}
        disabled={over.disabled}
      />
    </MitumbaThemeProvider>
  )
}

describe('SegmentedChoice', () => {
  it('is a radiogroup named by its label, with one radio per option', () => {
    render(ui())
    expect(screen.getByRole('radiogroup', { name: 'Who sells' })).toBeInTheDocument()
    expect(screen.getAllByRole('radio')).toHaveLength(2)
    expect(screen.getByRole('radio', { name: /Registered business/ })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('radio', { name: /Just me/ })).toHaveAttribute('aria-checked', 'false')
  })

  it('shows the label above only when asked, and still names the group by it', () => {
    const { rerender } = render(ui())
    expect(screen.queryByText('Who sells')).not.toBeInTheDocument()
    rerender(ui({ showLabel: true }))
    expect(screen.getByText('Who sells')).toBeInTheDocument()
    expect(screen.getByRole('radiogroup', { name: 'Who sells' })).toBeInTheDocument()
  })

  it('shows titles and descriptions', () => {
    render(ui())
    expect(screen.getByText('A company or a business name')).toBeInTheDocument()
    expect(screen.getByText('Just me')).toBeInTheDocument()
  })

  it('draws one column per option, gap md, at every width', () => {
    const { rerender } = render(ui())
    expect(screen.getByRole('radiogroup')).toHaveStyle({ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: `${tokens.spacing.md}px` })
    rerender(ui({ options: three }))
    expect(screen.getByRole('radiogroup')).toHaveStyle({ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' })
  })

  it('draws the chosen option with a 2px greenDark border and the greenTint fill, the other with a 1px border', () => {
    render(ui())
    expect(screen.getByRole('radio', { name: /Registered business/ })).toHaveStyle({
      borderWidth: '2px',
      borderColor: tokens.colors.greenDark,
      backgroundColor: tokens.colors.greenTint,
      borderRadius: `${tokens.radius.control}px`,
    })
    expect(screen.getByRole('radio', { name: /Just me/ })).toHaveStyle({ borderWidth: '1px', borderColor: tokens.colors.border, backgroundColor: tokens.colors.surface })
  })

  it('calls onChange when an option is clicked', () => {
    const onChange = vi.fn()
    render(ui({ onChange }))
    fireEvent.click(screen.getByRole('radio', { name: /Just me/ }))
    expect(onChange).toHaveBeenCalledWith('person')
  })

  it('has one tab stop: the chosen option, or the first when none is chosen', () => {
    const { rerender } = render(ui({ value: 'person' }))
    expect(screen.getByRole('radio', { name: /Just me/ })).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('radio', { name: /Registered business/ })).toHaveAttribute('tabindex', '-1')
    rerender(ui({ value: null }))
    expect(screen.getByRole('radio', { name: /Registered business/ })).toHaveAttribute('tabindex', '0')
  })

  it('moves and chooses with the arrow keys, wrapping around', () => {
    const onChange = vi.fn()
    render(ui({ onChange }))
    fireEvent.keyDown(screen.getByRole('radio', { name: /Registered business/ }), { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith('person')
    expect(screen.getByRole('radio', { name: /Just me/ })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('radio', { name: /Registered business/ }), { key: 'ArrowLeft' })
    expect(onChange).toHaveBeenLastCalledWith('person')
    fireEvent.keyDown(screen.getByRole('radio', { name: /Just me/ }), { key: 'ArrowDown' })
    expect(onChange).toHaveBeenLastCalledWith('company')
  })

  it('does nothing when disabled', () => {
    const onChange = vi.fn()
    render(ui({ onChange, disabled: true }))
    fireEvent.click(screen.getByRole('radio', { name: /Just me/ }))
    fireEvent.keyDown(screen.getByRole('radio', { name: /Registered business/ }), { key: 'ArrowRight' })
    expect(onChange).not.toHaveBeenCalled()
    expect(screen.getByRole('radio', { name: /Just me/ })).toBeDisabled()
    expect(screen.getByText('Just me')).toHaveStyle({ color: tokens.colors.textDisabled })
  })

  it('has no accessibility violations', async () => {
    const { container } = render(ui({ showLabel: true }))
    expect(await axe(container)).toHaveNoViolations()
  })
})
