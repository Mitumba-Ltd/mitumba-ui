import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { EditableTable } from './EditableTable'
import { StatusChip } from '../StatusChip'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import type { EditableColumn, EditableRow, EditableTableProps } from './EditableTable.types'

const meta: Meta<typeof EditableTable> = {
  title: 'Data/EditableTable',
  component: EditableTable,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof EditableTable>

const optionColumns: EditableColumn[] = [
  { key: 'length', label: 'Length', kind: 'label', width: '1fr' },
  { key: 'price', label: 'Price', kind: 'number', width: '1.3fr', prefix: 'KES' },
  { key: 'stock', label: 'Stock', kind: 'number', width: '1fr' },
  { key: 'on', label: 'On sale', kind: 'switch', width: '60px' },
]

const optionRows: EditableRow[] = [
  { id: '2', values: { length: '2 yards', price: '800', stock: '6', on: true } },
  { id: '3', values: { length: '3 yards', price: '1150', stock: '4', on: true } },
  { id: '4', values: { length: '4 yards', price: '1500', stock: '0', on: true } },
  { id: '6', values: { length: '6 yards', price: '2200', stock: '3', on: true } },
]

const addActions = (
  <>
    <MitumbaPrimaryButton variant="outline" height={38} label="Add a length" />
    <MitumbaPrimaryButton variant="ghost" height={38} label="Add colours" />
  </>
)

/** Keeps the rows in state so every story can be edited. */
function Editable(props: Omit<EditableTableProps, 'onChange' | 'rows'> & { initial: EditableRow[]; width?: number }) {
  const { initial, width = 560, caption, columns, zeroOffKey, density, addActions: actions } = props
  const [rows, setRows] = useState(initial)
  return (
    <Box sx={{ width, maxWidth: '100%' }}>
      <EditableTable
        caption={caption}
        columns={columns}
        zeroOffKey={zeroOffKey}
        density={density}
        addActions={actions}
        rows={rows}
        onChange={(id, key, value) => setRows((prev) => prev.map((r) => (r.id === id ? { ...r, values: { ...r.values, [key]: value } } : r)))}
      />
    </Box>
  )
}

export const Options: Story = {
  render: () => <Editable caption="Options" columns={optionColumns} initial={optionRows} zeroOffKey="stock" addActions={addActions} />,
}

export const OneRowOff: Story = {
  render: () => (
    <Editable
      caption="Options"
      columns={optionColumns}
      zeroOffKey="stock"
      initial={[...optionRows.slice(0, 3), { id: '8', values: { length: '8 yards', price: '2900', stock: '2', on: false } }]}
    />
  ),
}

const baleColumns: EditableColumn[] = [
  { key: 'grade', label: 'Grade', kind: 'label', width: '.7fr' },
  { key: 'weight', label: 'Weight', kind: 'number', width: '.8fr', suffix: 'kg' },
  { key: 'price', label: 'Price a bale', kind: 'number', width: '1.3fr', prefix: 'KES' },
  { key: 'stock', label: 'Stock', kind: 'number', width: '.8fr' },
  { key: 'min', label: 'Minimum', kind: 'number', width: '.8fr' },
  { key: 'on', label: 'On sale', kind: 'switch', width: '56px' },
]

const baleRows: EditableRow[] = [
  { id: 'a', name: 'Grade A', values: { grade: <StatusChip label="A" tone="done" size="sm" />, weight: '45', price: '18000', stock: '12', min: '1', on: true } },
  { id: 'b', name: 'Grade B', values: { grade: <StatusChip label="B" tone="earth" size="sm" />, weight: '45', price: '12500', stock: '20', min: '2', on: true } },
  { id: 'c', name: 'Grade C', values: { grade: <StatusChip label="C" tone="earth" size="sm" />, weight: '50', price: '8000', stock: '0', min: '2', on: true } },
]

export const BaleGradesWithTags: Story = {
  render: () => <Editable caption="Grades and weights" columns={baleColumns} initial={baleRows} zeroOffKey="stock" density="compact" width={720} />,
}

export const ErrorCell: Story = {
  render: () => (
    <Editable
      caption="Options"
      columns={optionColumns}
      zeroOffKey="stock"
      initial={[
        optionRows[0],
        { id: '3', values: { length: '3 yards', price: '', stock: '4', on: true }, error: { price: 'Enter a price for 3 yards.' } },
        optionRows[3],
      ]}
    />
  ),
}

export const WithAddActions: Story = {
  render: () => <Editable caption="Options" columns={optionColumns} initial={optionRows.slice(0, 2)} zeroOffKey="stock" addActions={addActions} />,
}

/** Below 600 px each row is a card: the label on top, the fields in two columns and the switch at the right of the label. */
export const PhoneCards: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <Box sx={{ width: 343, bgcolor: tokens.colors.background, p: 0 }}>
      <Editable caption="Options" columns={optionColumns} initial={optionRows.slice(0, 3)} zeroOffKey="stock" addActions={addActions} width={343} />
    </Box>
  ),
}

/** The options step of the new listing, as chosen. */
export const OptionsStep: Story = {
  render: () => (
    <Box sx={{ width: 640, p: 3, bgcolor: tokens.colors.surface }}>
      <Editable caption="Options, each with a price and stock" columns={optionColumns} initial={optionRows} zeroOffKey="stock" addActions={addActions} width={592} />
    </Box>
  ),
}

/** The grades step of a new bale, as chosen. */
export const GradesStep: Story = {
  render: () => (
    <Box sx={{ width: 760, p: 3, bgcolor: tokens.colors.surface }}>
      <Editable caption="Grades and weights" columns={baleColumns} initial={baleRows} zeroOffKey="stock" density="compact" addActions={<MitumbaPrimaryButton variant="outline" height={38} label="Add a grade" />} width={712} />
    </Box>
  ),
}
