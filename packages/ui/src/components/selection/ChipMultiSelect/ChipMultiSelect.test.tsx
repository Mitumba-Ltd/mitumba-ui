// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { ChipMultiSelect, CHIP_MULTI_SELECT_OTHER } from './ChipMultiSelect'
import type { ChipMultiSelectProps } from './ChipMultiSelect.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const options = [
  { value: 'uk', label: 'UK' },
  { value: 'ca', label: 'Canada' },
  { value: 'us', label: 'USA' },
  { value: 'cn', label: 'China' },
]

function ui(over: Partial<ChipMultiSelectProps> = {}) {
  return (
    <MitumbaThemeProvider>
      <ChipMultiSelect
        label="Where your bales come from"
        options={options}
        value={over.value ?? []}
        onChange={over.onChange ?? vi.fn()}
        other={over.other}
        helperText={over.helperText}
        error={over.error}
        max={over.max}
      />
    </MitumbaThemeProvider>
  )
}

const other = { label: 'Other', fieldLabel: 'Which country', value: '', onChange: vi.fn() }

describe('ChipMultiSelect', () => {
  it('is a group named by its label with a toggle button per option', () => {
    render(ui())
    expect(screen.getByRole('group', { name: 'Where your bales come from' })).toBeInTheDocument()
    expect(screen.getAllByRole('button')).toHaveLength(4)
    screen.getAllByRole('button').forEach((b) => expect(b).toHaveAttribute('aria-pressed', 'false'))
  })

  it('draws a chip off: 38 px, pill, 1px border, white', () => {
    render(ui())
    expect(screen.getByRole('button', { name: 'UK' })).toHaveStyle({
      height: '38px',
      borderRadius: `${tokens.radius.full}px`,
      borderWidth: '1px',
      borderColor: tokens.colors.border,
      backgroundColor: tokens.colors.surface,
      color: tokens.colors.textPrimary,
    })
  })

  it('draws a chip on: 2px greenDark border, greenLight fill, greenDark text and a 17 px check', () => {
    render(ui({ value: ['uk'] }))
    const chip = screen.getByRole('button', { name: 'UK' })
    expect(chip).toHaveAttribute('aria-pressed', 'true')
    expect(chip).toHaveStyle({ borderWidth: '2px', borderColor: tokens.colors.greenDark, backgroundColor: tokens.colors.greenLight, color: tokens.colors.greenDark })
    expect(screen.getByText('check')).toHaveStyle({ width: '17px' })
  })

  it('wraps the chips with gap md', () => {
    render(ui())
    expect(screen.getByRole('group')).toHaveStyle({ flexWrap: 'wrap', gap: `${tokens.spacing.md}px` })
  })

  it('toggles a chip on and off and returns the list in option order', () => {
    const onChange = vi.fn()
    const { rerender } = render(ui({ value: ['us'], onChange }))
    fireEvent.click(screen.getByRole('button', { name: 'UK' }))
    expect(onChange).toHaveBeenLastCalledWith(['uk', 'us'])
    rerender(ui({ value: ['uk', 'us'], onChange }))
    fireEvent.click(screen.getByRole('button', { name: 'UK' }))
    expect(onChange).toHaveBeenLastCalledWith(['us'])
  })

  it('toggles with the keyboard (a native button: Enter and Space click it)', () => {
    const onChange = vi.fn()
    render(ui({ onChange }))
    const chip = screen.getByRole('button', { name: 'Canada' })
    chip.focus()
    expect(chip).toHaveFocus()
    expect(chip.tagName).toBe('BUTTON')
    fireEvent.click(chip)
    expect(onChange).toHaveBeenCalledWith(['ca'])
  })

  it('adds an Other chip that shows its field when on', () => {
    const onOtherChange = vi.fn()
    const { rerender } = render(ui({ other: { ...other, onChange: onOtherChange } }))
    expect(screen.queryByLabelText('Which country')).not.toBeInTheDocument()
    rerender(ui({ value: [CHIP_MULTI_SELECT_OTHER], other: { ...other, onChange: onOtherChange } }))
    const field = screen.getByLabelText('Which country')
    fireEvent.change(field, { target: { value: 'Turkey' } })
    expect(onOtherChange).toHaveBeenCalledWith('Turkey')
  })

  it('puts Other last in the list it returns', () => {
    const onChange = vi.fn()
    render(ui({ value: ['us'], onChange, other }))
    fireEvent.click(screen.getByRole('button', { name: 'Other' }))
    expect(onChange).toHaveBeenLastCalledWith(['us', 'other'])
  })

  it('shows the helper text, replaced by the error', () => {
    const { rerender } = render(ui({ helperText: 'Choose all that apply' }))
    expect(screen.getByText('Choose all that apply')).toBeInTheDocument()
    rerender(ui({ helperText: 'Choose all that apply', error: 'Choose at least one' }))
    expect(screen.queryByText('Choose all that apply')).not.toBeInTheDocument()
    const message = screen.getByText('Choose at least one')
    expect(message).toHaveStyle({ color: tokens.colors.errorDark })
    expect(screen.getByRole('group').getAttribute('aria-describedby')).toBe(message.closest('[id]')?.id)
  })

  it('disables the chips that are off at the maximum', () => {
    render(ui({ value: ['uk', 'ca'], max: 2, other }))
    expect(screen.getByRole('button', { name: 'UK' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Canada' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'USA' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Other' })).toBeDisabled()
  })

  it('counts Other toward the maximum', () => {
    render(ui({ value: ['uk', 'other'], max: 2, other }))
    expect(screen.getByRole('button', { name: 'USA' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Other' })).toBeEnabled()
  })

  it('works controlled end to end', () => {
    function Host() {
      const [value, setValue] = useState<string[]>([])
      const [text, setText] = useState('')
      return (
        <MitumbaThemeProvider>
          <ChipMultiSelect label="From" options={options} value={value} onChange={setValue} other={{ label: 'Other', fieldLabel: 'Which', value: text, onChange: setText }} />
        </MitumbaThemeProvider>
      )
    }
    render(<Host />)
    fireEvent.click(screen.getByRole('button', { name: 'Other' }))
    expect(screen.getByRole('button', { name: 'Other' })).toHaveAttribute('aria-pressed', 'true')
    fireEvent.change(screen.getByLabelText('Which'), { target: { value: 'Turkey' } })
    expect(screen.getByLabelText('Which')).toHaveValue('Turkey')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(ui({ value: ['uk'], helperText: 'Choose all that apply', other }))
    expect(await axe(container)).toHaveNoViolations()
  })

  it('solid look: chips are toggle buttons with no check mark, and the group keeps its name', () => {
    const onChange = vi.fn()
    render(
      <MitumbaThemeProvider>
        <ChipMultiSelect appearance="solid" label="Categories" options={[{ value: 'a', label: 'Dresses' }, { value: 'b', label: 'Tops' }]} value={['a']} onChange={onChange} />
      </MitumbaThemeProvider>,
    )
    const on = screen.getByRole('button', { name: 'Dresses' })
    expect(on).toHaveAttribute('aria-pressed', 'true')
    expect(on.textContent).not.toContain('check')
    expect(screen.getByRole('group', { name: 'Categories' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Tops' }))
    expect(onChange).toHaveBeenCalledWith(['a', 'b'])
  })
})
