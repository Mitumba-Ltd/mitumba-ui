// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { SegmentedChoice } from './SegmentedChoice'
import type { SegmentedChoiceOption, SegmentedChoiceProps } from './SegmentedChoice.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const parcel: SegmentedChoiceOption[] = [
  { value: 'drop', title: 'Drop it off', description: 'Open until 7 pm.' },
  { value: 'deliver', title: 'Deliver for me', description: 'A rider collects today.', aside: '\u2212 150' },
  { value: 'later', title: 'Later', description: 'Not yet.', disabled: true },
]

const ui = (props: Partial<SegmentedChoiceProps> = {}) => (
  <MitumbaThemeProvider>
    <SegmentedChoice label="Parcel" options={parcel} value="drop" onChange={vi.fn()} layout="stack" marker="radio" selectedFill="light" {...props} />
  </MitumbaThemeProvider>
)

describe('SegmentedChoice radio cards', () => {
  it('names each card by its title and describes it by its line and amount', () => {
    render(ui())
    const deliver = screen.getByRole('radio', { name: 'Deliver for me' })
    expect(deliver).toHaveAccessibleDescription('A rider collects today. \u2212 150')
    expect(screen.getByRole('radio', { name: 'Drop it off' })).toHaveAccessibleDescription('Open until 7 pm.')
  })

  it('draws the radio dot and the light fill on the chosen card', () => {
    render(ui())
    const on = screen.getByRole('radio', { name: 'Drop it off' })
    expect(on).toHaveAttribute('aria-checked', 'true')
    expect(on).toHaveStyle({ borderWidth: '2px', borderColor: tokens.colors.greenDark, backgroundColor: tokens.colors.greenLight })
    expect(on.querySelectorAll('[aria-hidden="true"]').length).toBeGreaterThan(0)
    expect(screen.getByRole('radio', { name: 'Deliver for me' })).toHaveStyle({ borderWidth: '1px', backgroundColor: tokens.colors.white })
  })

  it('stacks the cards with a 10 px gap', () => {
    render(ui())
    expect(screen.getByRole('radiogroup')).toHaveStyle({ gap: `${tokens.spacing.mdPlus}px` })
  })

  it('draws a grid with the given number of columns', () => {
    render(ui({ layout: 'grid', columns: 3, marker: 'icon', options: parcel.map((o) => ({ ...o, icon: 'mail' })) }))
    expect(screen.getByRole('radiogroup')).toHaveStyle({ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: `${tokens.spacing.mdPlus}px` })
  })

  it('uses the tint fill unless asked for the light one', () => {
    render(ui({ selectedFill: undefined }))
    expect(screen.getByRole('radio', { name: 'Drop it off' })).toHaveStyle({ backgroundColor: tokens.colors.greenTint })
  })

  it('draws a disabled option on the background colour and disables it', () => {
    render(ui())
    const later = screen.getByRole('radio', { name: 'Later' })
    expect(later).toBeDisabled()
    expect(later).toHaveStyle({ backgroundColor: tokens.colors.background })
  })

  it('moves and chooses with the arrow keys and skips a disabled option', () => {
    const onChange = vi.fn()
    render(ui({ onChange, value: 'deliver' }))
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Deliver for me' }), { key: 'ArrowDown' })
    expect(onChange).toHaveBeenLastCalledWith('drop')
    expect(screen.getByRole('radio', { name: 'Drop it off' })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Drop it off' }), { key: 'ArrowUp' })
    expect(onChange).toHaveBeenLastCalledWith('deliver')
  })

  it('chooses an option when its card is clicked', () => {
    const onChange = vi.fn()
    render(ui({ onChange }))
    fireEvent.click(screen.getByRole('radio', { name: 'Deliver for me' }))
    expect(onChange).toHaveBeenCalledWith('deliver')
  })

  it('keeps one tab stop, on the chosen card', () => {
    render(ui({ value: 'deliver' }))
    expect(screen.getByRole('radio', { name: 'Deliver for me' })).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('radio', { name: 'Drop it off' })).toHaveAttribute('tabindex', '-1')
  })

  it('leaves the default row look unchanged', () => {
    render(ui({ layout: undefined, marker: undefined, selectedFill: undefined, options: parcel.slice(0, 1).concat({ value: 'b', title: 'B' }) }))
    const on = screen.getByRole('radio', { name: /Drop it off/ })
    expect(on).toHaveStyle({ backgroundColor: tokens.colors.greenTint })
    expect(on).not.toHaveAttribute('aria-labelledby')
  })

  it.each([
    ['stack with radio', { layout: 'stack', marker: 'radio' }],
    ['grid with radio', { layout: 'grid', columns: 3, marker: 'radio' }],
    ['grid with icons', { layout: 'grid', marker: 'icon', density: 'compact' }],
  ] as const)('has no accessibility violations: %s', async (_name, props) => {
    const { container } = render(ui({ ...props, options: parcel.map((o) => ({ ...o, icon: 'mail' })) }))
    expect(await axe(container)).toHaveNoViolations()
  })
})
