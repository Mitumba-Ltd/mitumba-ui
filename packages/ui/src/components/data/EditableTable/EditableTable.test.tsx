// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import * as ui from '../../../index'
import { EditableTable } from './EditableTable'
import type { EditableColumn, EditableRow } from './EditableTable.types'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const columns: EditableColumn[] = [
  { key: 'length', label: 'Length', kind: 'label', width: '1fr' },
  { key: 'price', label: 'Price', kind: 'number', width: '1.3fr', prefix: 'KES' },
  { key: 'stock', label: 'Stock', kind: 'number', width: '1fr' },
  { key: 'on', label: 'On sale', kind: 'switch', width: '60px' },
]

const initial: EditableRow[] = [
  { id: 'a', values: { length: '2 yards', price: '800', stock: '4', on: true } },
  { id: 'b', values: { length: '4 yards', price: '1500', stock: '0', on: true } },
  { id: 'c', values: { length: '6 yards', price: '2200', stock: '3', on: false } },
]

function Harness({ rows = initial, onSpy, columns: cols = columns, zeroOffKey = 'stock', density, addActions }: { rows?: EditableRow[]; onSpy?: (...a: unknown[]) => void; columns?: EditableColumn[]; zeroOffKey?: string; density?: 'regular' | 'compact'; addActions?: React.ReactNode }) {
  const [state, setState] = useState(rows)
  return (
    <MitumbaThemeProvider>
      <EditableTable
        caption="Options"
        columns={cols}
        rows={state}
        zeroOffKey={zeroOffKey}
        onChange={(id, key, value) => {
          onSpy?.(id, key, value)
          setState((prev) => prev.map((r) => (r.id === id ? { ...r, values: { ...r.values, [key]: value } } : r)))
        }}
        density={density}
        addActions={addActions}
      />
    </MitumbaThemeProvider>
  )
}

describe('EditableTable', () => {
  it('is a table named by its caption with column and row headers', () => {
    render(<Harness />)
    const table = screen.getByRole('table', { name: 'Options' })
    expect(within(table).getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['Length', 'Price', 'Stock', 'On sale'])
    expect(within(table).getByRole('rowheader', { name: /2 yards/ })).toBeInTheDocument()
    expect(table.querySelector('caption')).toHaveTextContent('Options')
  })

  it('names every field and switch by its column and row', () => {
    render(<Harness />)
    expect(screen.getByRole('textbox', { name: 'Price, 4 yards' })).toHaveValue('1500')
    expect(screen.getByRole('textbox', { name: 'Stock, 2 yards' })).toHaveValue('4')
    expect(screen.getByRole('switch', { name: 'On sale, 6 yards' })).not.toBeChecked()
  })

  it('draws the head and the frame from the tokens', () => {
    render(<Harness />)
    expect(screen.getByRole('columnheader', { name: 'Price' })).toHaveStyle({ fontSize: '12px', fontWeight: '700', color: colors.textSecondary })
    const frame = screen.getByRole('table').parentElement as HTMLElement
    expect(frame).toHaveStyle({ borderRadius: `${tokens.radius.control}px`, overflow: 'hidden' })
  })

  it('accepts digits only and reports each edit', () => {
    const spy = vi.fn()
    render(<Harness onSpy={spy} />)
    const price = screen.getByRole('textbox', { name: 'Price, 2 yards' })
    fireEvent.change(price, { target: { value: '9a5b0' } })
    expect(spy).toHaveBeenCalledWith('a', 'price', '950')
    expect(price).toHaveValue('950')
  })

  it('shows a row with zero stock as off, forces its switch off and disables it', () => {
    render(<Harness />)
    const sw = screen.getByRole('switch', { name: 'On sale, 4 yards' })
    expect(sw).not.toBeChecked()
    expect(sw).toBeDisabled()
    expect(screen.getByRole('rowheader', { name: /4 yards/ })).toHaveTextContent('not on sale')
    expect(screen.getByRole('rowheader', { name: /4 yards/ })).toHaveStyle({ color: colors.textSecondary })
  })

  it('turns the switch off when the stock becomes zero and re-enables it above zero', () => {
    const spy = vi.fn()
    render(<Harness onSpy={spy} />)
    fireEvent.change(screen.getByRole('textbox', { name: 'Stock, 2 yards' }), { target: { value: '0' } })
    expect(spy).toHaveBeenCalledWith('a', 'stock', '0')
    expect(spy).toHaveBeenCalledWith('a', 'on', false)
    const sw = screen.getByRole('switch', { name: 'On sale, 2 yards' })
    expect(sw).toBeDisabled()
    fireEvent.change(screen.getByRole('textbox', { name: 'Stock, 2 yards' }), { target: { value: '5' } })
    expect(screen.getByRole('switch', { name: 'On sale, 2 yards' })).not.toBeDisabled()
  })

  it('says a switched-off row is off in text', () => {
    render(<Harness />)
    expect(screen.getByRole('rowheader', { name: /6 yards/ })).toHaveTextContent('not on sale')
    expect(screen.getByRole('rowheader', { name: /2 yards/ })).not.toHaveTextContent('not on sale')
  })

  it('toggles a row by its switch', () => {
    const spy = vi.fn()
    render(<Harness onSpy={spy} />)
    fireEvent.click(screen.getByRole('switch', { name: 'On sale, 2 yards' }))
    expect(spy).toHaveBeenCalledWith('a', 'on', false)
  })

  it('moves to the same column of the next row on Enter', () => {
    render(<Harness />)
    const first = screen.getByRole('textbox', { name: 'Price, 2 yards' })
    first.focus()
    fireEvent.keyDown(first, { key: 'Enter' })
    expect(screen.getByRole('textbox', { name: 'Price, 4 yards' })).toHaveFocus()
  })

  it('steps a number with the arrow keys and stops at the minimum', () => {
    const spy = vi.fn()
    render(
      <Harness
        onSpy={spy}
        columns={[
          { key: 'length', label: 'Length', kind: 'label', width: '1fr' },
          { key: 'price', label: 'Price', kind: 'number', width: '1fr', step: 50, min: 100 },
        ]}
        zeroOffKey={undefined}
        rows={[{ id: 'a', values: { length: '2 yards', price: '120' } }]}
      />,
    )
    const price = screen.getByRole('textbox', { name: 'Price, 2 yards' })
    fireEvent.keyDown(price, { key: 'ArrowUp' })
    expect(spy).toHaveBeenLastCalledWith('a', 'price', '170')
    fireEvent.keyDown(price, { key: 'ArrowDown' })
    fireEvent.keyDown(price, { key: 'ArrowDown' })
    expect(spy).toHaveBeenLastCalledWith('a', 'price', '100')
  })

  it('ties an error to its cell, with the message under the row', () => {
    render(<Harness rows={[{ id: 'a', values: { length: '2 yards', price: '', stock: '4', on: true }, error: { price: 'Enter a price' } }]} />)
    const price = screen.getByRole('textbox', { name: 'Price, 2 yards' })
    expect(price).toHaveAttribute('aria-invalid', 'true')
    expect(price).toHaveAccessibleDescription('Enter a price')
    expect(screen.getByText('Enter a price')).toHaveStyle({ fontSize: '12px', fontWeight: '600', color: colors.errorDark })
    expect(screen.getByRole('textbox', { name: 'Stock, 2 yards' })).not.toHaveAttribute('aria-invalid')
  })

  it('renders a node in a label cell and names cells with the row name', () => {
    render(
      <Harness
        columns={columns}
        rows={[{ id: 'g', name: 'Grade A', values: { length: <span>Grade chip</span>, price: '10', stock: '2', on: true } }]}
      />,
    )
    expect(screen.getByText('Grade chip')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Price, Grade A' })).toBeInTheDocument()
  })

  it('draws the add actions under the table', () => {
    render(<Harness addActions={<button type="button">Add a length</button>} />)
    expect(screen.getByRole('button', { name: 'Add a length' })).toBeInTheDocument()
  })

  it('uses a 10 px gap and 9 px row padding at compact density', () => {
    render(<Harness density="compact" />)
    const row = screen.getAllByRole('row')[1] as HTMLElement
    expect(row).toHaveStyle({ gap: '10px', paddingTop: '9px' })
    const regular = render(<Harness />)
    const r2 = within(regular.container).getAllByRole('row')[1] as HTMLElement
    expect(r2).toHaveStyle({ gap: '12px', paddingTop: '10px' })
  })

  it('is exported from the package entry', () => {
    expect(typeof (ui as Record<string, unknown>).EditableTable).toBe('function')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Harness
        rows={[
          ...initial,
          { id: 'e', values: { length: '8 yards', price: '', stock: '2', on: true }, error: { price: 'Enter a price' } },
        ]}
        addActions={<button type="button">Add a length</button>}
      />,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
