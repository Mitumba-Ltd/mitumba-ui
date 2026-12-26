import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { ShareSplitEditor } from './ShareSplitEditor'
import type { ShareRow } from './ShareSplitEditor.types'

const meta: Meta<typeof ShareSplitEditor> = {
  title: 'Data/ShareSplitEditor',
  component: ShareSplitEditor,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof ShareSplitEditor>

const names = ['Blouses', 'Skirts', 'Dresses', 'Trousers', 'Jackets', 'Scarves', 'Belts', 'Hats']

function make(shares: number[]): ShareRow[] {
  return shares.map((share, i) => ({ id: `r${i}`, label: names[i], share }))
}

/** Keeps the rows in state so every story can be edited. */
function Editable({ initial, canAdd = false, canRemove = false, width = 420, maxRows }: { initial: ShareRow[]; canAdd?: boolean; canRemove?: boolean; width?: number; maxRows?: number }) {
  const [rows, setRows] = useState(initial)
  return (
    <Box sx={{ width, maxWidth: '100%' }}>
      <ShareSplitEditor
        label="What's inside"
        rows={rows}
        maxRows={maxRows}
        onChange={(id, share) => setRows((prev) => prev.map((r) => (r.id === id ? { ...r, share } : r)))}
        onAdd={canAdd ? () => setRows((prev) => [...prev, { id: `r${prev.length}-${Date.now()}`, label: names[prev.length] ?? `Item ${prev.length + 1}`, share: 0 }]) : undefined}
        onRemove={canRemove ? (id) => setRows((prev) => prev.filter((r) => r.id !== id)) : undefined}
      />
    </Box>
  )
}

export const AddsUp: Story = { render: () => <Editable initial={make([50, 30, 20])} /> }

export const UnderOneHundred: Story = { render: () => <Editable initial={make([50, 30, 10])} /> }

export const OverOneHundred: Story = { render: () => <Editable initial={make([60, 40, 30])} /> }

export const SixRows: Story = { render: () => <Editable initial={make([25, 20, 20, 15, 10, 10])} /> }

export const AddAndRemove: Story = { render: () => <Editable initial={make([60, 40])} canAdd canRemove /> }

export const AtTheMostRows: Story = { render: () => <Editable initial={make([40, 30, 30])} canAdd canRemove maxRows={3} /> }

/** The "What's inside" block of a new bale, as chosen. */
export const WhatsInside: Story = {
  render: () => (
    <Box sx={{ width: 520, p: 3, bgcolor: tokens.colors.surface }}>
      <Editable initial={make([50, 30, 10])} width={472} />
    </Box>
  ),
}
