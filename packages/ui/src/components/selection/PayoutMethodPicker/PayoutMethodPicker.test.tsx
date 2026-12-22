// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { PayoutMethodPicker } from './PayoutMethodPicker'
import type { PayoutMethod, PayoutMethodPickerProps } from './PayoutMethodPicker.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const methods: PayoutMethod[] = [
  {
    id: 'a',
    mark: 'Alpha',
    markTone: { background: '#E6F4EA', foreground: '#1E7B34' },
    title: 'Alpha Pay',
    description: '0712 *** 678, your verified number',
  },
  {
    id: 'b',
    mark: 'Beta',
    markTone: { background: '#FDECEA', foreground: '#B3261E' },
    title: 'Beta Money',
    description: 'Enter the Beta number',
    children: <label htmlFor="beta-number">Beta number<input id="beta-number" /></label>,
  },
]

const base: PayoutMethodPickerProps = { methods, value: 'a', onChange: () => {}, 'aria-label': 'How you get paid' }
const wrap = (over: Partial<PayoutMethodPickerProps> = {}) =>
  render(
    <MitumbaThemeProvider>
      <PayoutMethodPicker {...base} {...over} />
    </MitumbaThemeProvider>,
  )

function Controlled({ onChange }: { onChange?: (id: string) => void }) {
  const [value, setValue] = useState<string | null>('a')
  return (
    <MitumbaThemeProvider>
      <PayoutMethodPicker
        {...base}
        value={value}
        onChange={(id) => {
          setValue(id)
          onChange?.(id)
        }}
      />
    </MitumbaThemeProvider>
  )
}

describe('PayoutMethodPicker', () => {
  it('is a radiogroup named by aria-label with one radio per way, named by title and described by its line', () => {
    wrap()
    expect(screen.getByRole('radiogroup', { name: 'How you get paid' })).toBeInTheDocument()
    const radios = screen.getAllByRole('radio')
    expect(radios).toHaveLength(2)
    const first = screen.getByRole('radio', { name: /Alpha Pay/ })
    expect(first).toHaveAttribute('aria-checked', 'true')
    expect(first).toHaveAccessibleDescription('0712 *** 678, your verified number')
    expect(screen.getByRole('radio', { name: /Beta Money/ })).toHaveAttribute('aria-checked', 'false')
  })

  it('draws the chosen row with a 2px greenDark border and the greenTint fill, and the others with a 1px border', () => {
    wrap()
    expect(screen.getByRole('radio', { name: /Alpha Pay/ })).toHaveStyle({
      border: `2px solid ${tokens.colors.greenDark}`,
      backgroundColor: tokens.colors.greenTint,
      borderRadius: `${tokens.radius.xl}px`,
    })
    expect(screen.getByRole('radio', { name: /Beta Money/ })).toHaveStyle({
      border: `1px solid ${tokens.colors.border}`,
      backgroundColor: tokens.colors.surface,
    })
  })

  it('has one tab stop: the chosen row, or the first when none is chosen', () => {
    const { unmount } = wrap()
    expect(screen.getByRole('radio', { name: /Alpha Pay/ })).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('radio', { name: /Beta Money/ })).toHaveAttribute('tabindex', '-1')
    unmount()
    wrap({ value: 'b' })
    expect(screen.getByRole('radio', { name: /Beta Money/ })).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('radio', { name: /Alpha Pay/ })).toHaveAttribute('tabindex', '-1')
    cleanup()
    wrap({ value: null })
    expect(screen.getByRole('radio', { name: /Alpha Pay/ })).toHaveAttribute('tabindex', '0')
  })

  it('calls onChange with the id on click', () => {
    const onChange = vi.fn()
    wrap({ onChange })
    fireEvent.click(screen.getByRole('radio', { name: /Beta Money/ }))
    expect(onChange).toHaveBeenCalledWith('b')
  })

  it('moves and chooses with the arrow keys, wrapping at the ends, and chooses with Space', () => {
    const onChange = vi.fn()
    render(<Controlled onChange={onChange} />)
    const first = screen.getByRole('radio', { name: /Alpha Pay/ })
    first.focus()
    fireEvent.keyDown(first, { key: 'ArrowDown' })
    expect(onChange).toHaveBeenLastCalledWith('b')
    const second = screen.getByRole('radio', { name: /Beta Money/ })
    expect(second).toHaveFocus()
    expect(second).toHaveAttribute('aria-checked', 'true')
    fireEvent.keyDown(second, { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith('a')
    expect(first).toHaveFocus()
    fireEvent.keyDown(first, { key: 'ArrowUp' })
    expect(onChange).toHaveBeenLastCalledWith('b')
    fireEvent.keyDown(second, { key: 'ArrowLeft' })
    expect(onChange).toHaveBeenLastCalledWith('a')
    onChange.mockClear()
    fireEvent.keyDown(first, { key: ' ' })
    expect(onChange).toHaveBeenCalledWith('a')
  })

  it('shows the children of the chosen way only, under its row', () => {
    const { unmount } = wrap()
    expect(screen.queryByLabelText('Beta number')).toBeNull()
    unmount()
    wrap({ value: 'b' })
    expect(screen.getByLabelText('Beta number')).toBeInTheDocument()
    const row = screen.getByRole('radio', { name: /Beta Money/ })
    expect(row.nextElementSibling).toContainElement(screen.getByLabelText('Beta number'))
  })

  it('draws the radio ring and the dot', () => {
    wrap()
    const row = screen.getByRole('radio', { name: /Alpha Pay/ })
    const ring = row.lastElementChild as HTMLElement
    expect(ring).toHaveAttribute('aria-hidden', 'true')
    expect(ring).toHaveStyle({ width: '22px', height: '22px', border: `2px solid ${tokens.colors.greenDark}` })
    expect(ring.firstElementChild).toHaveStyle({ width: '11px', height: '11px', backgroundColor: tokens.colors.greenDark })
    const other = screen.getByRole('radio', { name: /Beta Money/ }).lastElementChild as HTMLElement
    expect(other).toHaveStyle({ border: `2px solid ${tokens.colors.controlBorder}` })
    expect(other.firstElementChild).toBeNull()
  })

  it('shows the more-ways row as a button only when given, and calls it', () => {
    const onClick = vi.fn()
    const { unmount } = wrap()
    expect(screen.queryByRole('button')).toBeNull()
    unmount()
    wrap({ more: { label: 'More ways', onClick } })
    const button = screen.getByRole('button', { name: 'More ways' })
    expect(button).toHaveStyle({ border: `1px dashed ${tokens.colors.border}` })
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('shows the note under the list only when given', () => {
    const { unmount } = wrap()
    expect(screen.queryByText(/registered in your name/)).toBeNull()
    unmount()
    wrap({ note: 'The number must be registered in your name.' })
    const note = screen.getByText('The number must be registered in your name.')
    expect(note.parentElement).toHaveStyle({ backgroundColor: tokens.colors.infoLight, borderRadius: `${tokens.radius.control}px` })
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap({ value: 'b', more: { label: 'More ways', onClick: () => {} }, note: 'The number must be in your name.' })
    expect(await axe(container)).toHaveNoViolations()
  })
})
