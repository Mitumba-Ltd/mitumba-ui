// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { ChoiceCard, ChoiceGroup } from './ChoiceCard'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const FACTS = ['One', 'Two', 'Three']

function Group({ initial = null, onChange = () => undefined, layout = 'tile' as const }: { initial?: string | null; onChange?: (v: string) => void; layout?: 'tile' | 'row' }) {
  const [value, setValue] = useState<string | null>(initial)
  return (
    <MitumbaThemeProvider>
      <ChoiceGroup
        aria-label="How will you sell?"
        value={value}
        layout={layout}
        onChange={(v) => {
          setValue(v)
          onChange(v)
        }}
      >
        <ChoiceCard value="retail" title="Pieces in a shop" icon="storefront" facts={FACTS} />
        <ChoiceCard value="wholesale" title="Bales" icon="inventory_2" facts={FACTS} tone="earth" />
        <ChoiceCard value="other" title="Other" icon="more_horiz" facts={FACTS} disabled />
      </ChoiceGroup>
    </MitumbaThemeProvider>
  )
}

describe('ChoiceCard', () => {
  it('is a radiogroup with named radios described by their facts', () => {
    render(<Group />)
    expect(screen.getByRole('radiogroup', { name: 'How will you sell?' })).toBeInTheDocument()
    const radio = screen.getByRole('radio', { name: 'Pieces in a shop' })
    expect(radio).toHaveAccessibleDescription('One Two Three')
    expect(radio).toHaveAttribute('aria-checked', 'false')
  })

  it('chooses on click anywhere on the card and calls onChange once', () => {
    const onChange = vi.fn()
    render(<Group onChange={onChange} />)
    fireEvent.click(screen.getAllByText('Two')[0])
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('retail')
    expect(screen.getByRole('radio', { name: 'Pieces in a shop' })).toHaveAttribute('aria-checked', 'true')
    fireEvent.click(screen.getByRole('radio', { name: 'Pieces in a shop' }))
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it('has one tab stop: the first card when nothing is chosen, the chosen card otherwise', () => {
    const { unmount } = render(<Group />)
    expect(screen.getByRole('radio', { name: 'Pieces in a shop' })).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('radio', { name: 'Bales' })).toHaveAttribute('tabindex', '-1')
    unmount()
    render(<Group initial="wholesale" />)
    expect(screen.getByRole('radio', { name: 'Bales' })).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('radio', { name: 'Pieces in a shop' })).toHaveAttribute('tabindex', '-1')
  })

  it('moves and chooses with the arrow keys, skipping disabled cards', () => {
    const onChange = vi.fn()
    render(<Group initial="retail" onChange={onChange} />)
    const retail = screen.getByRole('radio', { name: 'Pieces in a shop' })
    retail.focus()
    fireEvent.keyDown(retail, { key: 'ArrowRight' })
    expect(screen.getByRole('radio', { name: 'Bales' })).toHaveFocus()
    expect(onChange).toHaveBeenLastCalledWith('wholesale')
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Bales' }), { key: 'ArrowDown' })
    expect(screen.getByRole('radio', { name: 'Pieces in a shop' })).toHaveFocus()
    expect(onChange).toHaveBeenLastCalledWith('retail')
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Pieces in a shop' }), { key: 'ArrowLeft' })
    expect(screen.getByRole('radio', { name: 'Bales' })).toHaveFocus()
  })

  it('chooses with Space', () => {
    const onChange = vi.fn()
    render(<Group onChange={onChange} />)
    const radio = screen.getByRole('radio', { name: 'Bales' })
    radio.focus()
    fireEvent.keyDown(radio, { key: ' ' })
    expect(onChange).toHaveBeenCalledWith('wholesale')
  })

  it('does not choose a disabled card', () => {
    const onChange = vi.fn()
    render(<Group onChange={onChange} />)
    const other = screen.getByRole('radio', { name: 'Other' })
    expect(other).toHaveAttribute('aria-disabled', 'true')
    expect(other).toHaveAttribute('tabindex', '-1')
    fireEvent.click(other)
    expect(onChange).not.toHaveBeenCalled()
  })

  it('shows the chosen state as a 2 px greenDark border and greenTint fill', () => {
    render(<Group initial="retail" />)
    const style = getComputedStyle(screen.getByRole('radio', { name: 'Pieces in a shop' }))
    expect(style.borderTopWidth).toBe('2px')
    expect(style.borderTopColor).toBe('rgb(44, 122, 62)')
    expect(style.backgroundColor).toBe('rgb(246, 251, 247)')
    expect(getComputedStyle(screen.getByRole('radio', { name: 'Bales' })).borderTopWidth).toBe('1px')
  })

  it('draws the row layout with a 20 px radius', () => {
    render(<Group layout="row" />)
    expect(getComputedStyle(screen.getByRole('radio', { name: 'Bales' })).borderTopLeftRadius).toBe('20px')
  })

  it('draws the tile layout with a 24 px radius and 24 px padding', () => {
    render(<Group layout="tile" />)
    const style = getComputedStyle(screen.getByRole('radio', { name: 'Bales' }))
    expect(style.borderTopLeftRadius).toBe('24px')
    expect(style.paddingTop).toBe('24px')
  })

  it('has no axe violations', async () => {
    const { container } = render(<Group initial="retail" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
