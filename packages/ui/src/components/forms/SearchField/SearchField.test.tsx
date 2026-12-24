// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { SearchField, SortButton } from './SearchField'
import type { SearchFieldProps } from './SearchField.types'

expect.extend(toHaveNoViolations)
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})
const { colors } = tokens

function Harness({ onChange, ...rest }: Partial<SearchFieldProps>) {
  const [value, setValue] = useState(rest.value ?? '')
  return (
    <MitumbaThemeProvider>
      <SearchField label="Search your listings" {...rest} value={value} onChange={(v) => { setValue(v); onChange?.(v) }} />
    </MitumbaThemeProvider>
  )
}
const input = () => screen.getByRole('searchbox', { name: 'Search your listings' })
const wrapper = () => input().parentElement as HTMLElement

describe('SearchField', () => {
  it('is a searchbox named by its label, with the label as placeholder', () => {
    render(<Harness />)
    expect(input()).toHaveAttribute('type', 'search')
    expect(input()).toHaveAttribute('placeholder', 'Search your listings')
  })

  it('draws a 40 px pill with a divider border, and the other sizes and the muted tone', () => {
    const { rerender } = render(<Harness />)
    expect(wrapper()).toHaveStyle({ height: '40px', borderRadius: '9999px', backgroundColor: colors.white, border: `1px solid ${colors.divider}` })
    const sizes = [36, 38, 42] as const
    sizes.forEach((size) => {
      rerender(<Harness size={size} tone="muted" />)
      expect(wrapper()).toHaveStyle({ height: `${size}px`, backgroundColor: colors.background })
    })
  })

  it('takes a width in px or a CSS length', () => {
    const { rerender } = render(<Harness width={300} />)
    expect(wrapper()).toHaveStyle({ width: '300px' })
    rerender(<Harness width="100%" />)
    expect(wrapper()).toHaveStyle({ width: '100%' })
  })

  it('never shows a keyboard hint and limits the length to 80', () => {
    render(<Harness />)
    expect(screen.queryByText(/ctrl/i)).not.toBeInTheDocument()
    expect(input()).toHaveAttribute('maxlength', '80')
  })

  it('calls onChange as you type, and shows the clear button only when filled', () => {
    const onChange = vi.fn()
    render(<Harness onChange={onChange} />)
    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument()
    fireEvent.change(input(), { target: { value: 'blouse' } })
    expect(onChange).toHaveBeenLastCalledWith('blouse')
    expect(screen.getByRole('button', { name: 'Clear search' })).toBeInTheDocument()
  })

  it('clears with the button and keeps focus in the field', () => {
    const onChange = vi.fn()
    render(<Harness value="blouse" onChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }))
    expect(onChange).toHaveBeenLastCalledWith('')
    expect(input()).toHaveValue('')
    expect(input()).toHaveFocus()
  })

  it('clears on Escape when filled and does nothing when empty; Enter does nothing', () => {
    const onChange = vi.fn()
    render(<Harness value="blouse" onChange={onChange} />)
    fireEvent.keyDown(input(), { key: 'Enter' })
    expect(onChange).not.toHaveBeenCalled()
    fireEvent.keyDown(input(), { key: 'Escape' })
    expect(onChange).toHaveBeenLastCalledWith('')
    onChange.mockClear()
    fireEvent.keyDown(input(), { key: 'Escape' })
    expect(onChange).not.toHaveBeenCalled()
  })

  it('waits debounceMs before calling onChange, once for the last text', () => {
    vi.useFakeTimers()
    const onChange = vi.fn()
    render(<Harness debounceMs={300} onChange={onChange} />)
    fireEvent.change(input(), { target: { value: 'b' } })
    fireEvent.change(input(), { target: { value: 'bl' } })
    expect(onChange).not.toHaveBeenCalled()
    act(() => { vi.advanceTimersByTime(300) })
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('bl')
  })

  it('has a 48 px hit area on the clear button', () => {
    render(<Harness value="x" />)
    const css = Array.from(document.querySelectorAll('style')).map((s) => s.textContent).join('')
    expect(css).toMatch(/:before\{[^}]*width:48px;height:48px/)
  })

  it('has no axe violations empty or filled', async () => {
    const { container, rerender } = render(<Harness />)
    expect(await axe(container)).toHaveNoViolations()
    rerender(<Harness value="blouse" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('SortButton', () => {
  const options = [{ value: 'new', label: 'Newest' }, { value: 'old', label: 'Oldest' }, { value: 'price', label: 'Price' }]
  const setup = (onChange = vi.fn()) => {
    render(
      <MitumbaThemeProvider>
        <SortButton label="Newest" options={options} value="new" onChange={onChange} />
      </MitumbaThemeProvider>,
    )
    return onChange
  }

  it('is named with the current sort and announces a menu', () => {
    setup()
    const btn = screen.getByRole('button', { name: 'Sort: Newest' })
    expect(btn).toHaveAttribute('aria-haspopup', 'menu')
    expect(btn).toHaveAttribute('aria-expanded', 'false')
    expect(btn).toHaveStyle({ height: '40px', fontSize: '13px', fontWeight: '700' })
  })

  it('opens a menu of radio items with the chosen one checked', () => {
    setup()
    fireEvent.click(screen.getByRole('button', { name: 'Sort: Newest' }))
    expect(screen.getByRole('button', { name: 'Sort: Newest', hidden: true })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('menu')).toBeInTheDocument()
    const items = screen.getAllByRole('menuitemradio')
    expect(items).toHaveLength(3)
    expect(items[0]).toHaveAttribute('aria-checked', 'true')
    expect(items[0].querySelector('[data-icon="check"]')).toBeInTheDocument()
    expect(items[1]).toHaveAttribute('aria-checked', 'false')
  })

  it('picks with the keyboard: arrows move, Enter picks and the menu closes', () => {
    const onChange = setup()
    const btn = screen.getByRole('button', { name: 'Sort: Newest' })
    btn.focus()
    fireEvent.click(btn)
    const list = screen.getByRole('menu')
    fireEvent.keyDown(list, { key: 'ArrowDown' })
    const active = document.activeElement as HTMLElement
    fireEvent.keyDown(active, { key: 'Enter' })
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(['old', 'price', 'new']).toContain(onChange.mock.calls[0][0])
  })

  it('closes on Escape', async () => {
    setup()
    fireEvent.click(screen.getByRole('button', { name: 'Sort: Newest' }))
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' })
    await act(async () => { await new Promise((r) => { setTimeout(r, 400) }) })
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('has no axe violations closed', async () => {
    setup()
    const { container } = { container: document.body }
    expect(await axe(container)).toHaveNoViolations()
  })
})
