// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { ChipMultiSelect } from './ChipMultiSelect'
import type { ChipMultiSelectOption } from './ChipMultiSelect.types'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())

const conditions: ChipMultiSelectOption[] = [
  { value: 'new', label: 'New with tags' },
  { value: 'like', label: 'Like new' },
  { value: 'good', label: 'Good' },
]

function Single({ initial, onChange, options = conditions }: { initial: string[] | string; onChange?: (v: string[]) => void; options?: ChipMultiSelectOption[] }) {
  const [value, setValue] = useState<string[] | string>(initial)
  return (
    <MitumbaThemeProvider>
      <ChipMultiSelect
        label="Condition"
        selection="single"
        rounding="rounded"
        textSize="sm"
        options={options}
        value={value}
        onChange={(v) => {
          setValue(v)
          onChange?.(v)
        }}
      />
    </MitumbaThemeProvider>
  )
}

describe('ChipMultiSelect single choice', () => {
  it('is a radiogroup named by its label with a radio per option', () => {
    render(<Single initial={[]} />)
    expect(screen.getByRole('radiogroup', { name: 'Condition' })).toBeInTheDocument()
    expect(screen.getAllByRole('radio')).toHaveLength(3)
    expect(screen.queryByRole('button')).toBeNull()
    screen.getAllByRole('radio').forEach((r) => expect(r).toHaveAttribute('aria-checked', 'false'))
  })

  it('takes the value as a one-item array or a string', () => {
    const { unmount } = render(<Single initial={['like']} />)
    expect(screen.getByRole('radio', { name: 'Like new' })).toHaveAttribute('aria-checked', 'true')
    unmount()
    render(<Single initial="good" />)
    expect(screen.getByRole('radio', { name: 'Good' })).toHaveAttribute('aria-checked', 'true')
  })

  it('choosing a chip clears the other, and the call carries one item', () => {
    const onChange = vi.fn()
    render(<Single initial={['new']} onChange={onChange} />)
    fireEvent.click(screen.getByRole('radio', { name: 'Good' }))
    expect(onChange).toHaveBeenCalledWith(['good'])
    expect(screen.getByRole('radio', { name: 'Good' })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('radio', { name: 'New with tags' })).toHaveAttribute('aria-checked', 'false')
  })

  it('never toggles the chosen chip off', () => {
    const onChange = vi.fn()
    render(<Single initial={['good']} onChange={onChange} />)
    fireEvent.click(screen.getByRole('radio', { name: 'Good' }))
    expect(onChange).not.toHaveBeenCalled()
    expect(screen.getByRole('radio', { name: 'Good' })).toHaveAttribute('aria-checked', 'true')
  })

  it('does not offer Other', () => {
    render(
      <MitumbaThemeProvider>
        <ChipMultiSelect
          label="Condition"
          selection="single"
          options={conditions}
          value={[]}
          onChange={vi.fn()}
          other={{ label: 'Other', fieldLabel: 'Which', value: '', onChange: vi.fn() }}
        />
      </MitumbaThemeProvider>,
    )
    expect(screen.queryByRole('radio', { name: 'Other' })).toBeNull()
  })

  it('moves and chooses with the arrow keys, and wraps', () => {
    const onChange = vi.fn()
    render(<Single initial={['new']} onChange={onChange} />)
    const first = screen.getByRole('radio', { name: 'New with tags' })
    first.focus()
    fireEvent.keyDown(first, { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith(['like'])
    expect(screen.getByRole('radio', { name: 'Like new' })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Like new' }), { key: 'ArrowDown' })
    expect(onChange).toHaveBeenLastCalledWith(['good'])
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Good' }), { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith(['new'])
    fireEvent.keyDown(screen.getByRole('radio', { name: 'New with tags' }), { key: 'ArrowLeft' })
    expect(onChange).toHaveBeenLastCalledWith(['good'])
  })

  it('has one tab stop: the chosen chip, or the first enabled one when none is chosen', () => {
    const { unmount } = render(<Single initial={['like']} />)
    expect(screen.getAllByRole('radio').map((r) => r.getAttribute('tabindex'))).toEqual(['-1', '0', '-1'])
    unmount()
    render(<Single initial={[]} />)
    expect(screen.getAllByRole('radio').map((r) => r.getAttribute('tabindex'))).toEqual(['0', '-1', '-1'])
  })

  it('draws rounded 12 px chips with 13.5 px text, and the chosen one in weight 700 with a 16 px check', () => {
    render(<Single initial={['like']} />)
    const on = screen.getByRole('radio', { name: 'Like new' })
    const off = screen.getByRole('radio', { name: 'Good' })
    expect(on).toHaveStyle({ borderRadius: '12px', fontSize: '13.5px', fontWeight: '700', height: '38px' })
    expect(off).toHaveStyle({ borderRadius: '12px', fontWeight: '600' })
    expect(on.querySelector('[data-icon="check"]')).toHaveStyle({ width: '16px' })
    expect(on).toHaveStyle({ border: `2px solid ${tokens.colors.greenDark}` })
  })

  it('locks to one value: the others are disabled, quiet, and skipped by the arrows', () => {
    const onChange = vi.fn()
    render(
      <Single
        initial={['new']}
        onChange={onChange}
        options={[conditions[0], { ...conditions[1], disabled: true }, { ...conditions[2], disabled: true }]}
      />,
    )
    const locked = screen.getByRole('radio', { name: 'Like new' })
    expect(locked).toBeDisabled()
    expect(locked).toHaveStyle({ backgroundColor: tokens.colors.background })
    fireEvent.click(locked)
    expect(onChange).not.toHaveBeenCalled()
    const first = screen.getByRole('radio', { name: 'New with tags' })
    fireEvent.keyDown(first, { key: 'ArrowRight' })
    expect(onChange).not.toHaveBeenCalled()
  })

  it('leaves the multiple mode as it was: toggles with aria-pressed and pill chips', () => {
    const onChange = vi.fn()
    render(
      <MitumbaThemeProvider>
        <ChipMultiSelect label="Origin" options={conditions} value={['new']} onChange={onChange} />
      </MitumbaThemeProvider>,
    )
    expect(screen.getByRole('group', { name: 'Origin' })).toBeInTheDocument()
    const chip = screen.getByRole('button', { name: 'Like new' })
    expect(chip).toHaveAttribute('aria-pressed', 'false')
    expect(chip).toHaveStyle({ borderRadius: '9999px', fontSize: '14px' })
    fireEvent.click(chip)
    expect(onChange).toHaveBeenCalledWith(['new', 'like'])
  })

  it('has no axe violations: chosen, none chosen, locked', async () => {
    const { container, unmount } = render(<Single initial={['like']} />)
    expect(await axe(container)).toHaveNoViolations()
    unmount()
    const none = render(<Single initial={[]} />)
    expect(await axe(none.container)).toHaveNoViolations()
    none.unmount()
    const locked = render(<Single initial={['new']} options={[conditions[0], { ...conditions[1], disabled: true }]} />)
    expect(await axe(locked.container)).toHaveNoViolations()
  })
})
