import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { tokens } from '@mitumba/tokens'
import { MitumbaScrollbars } from './scrollbars'

const rows = Array.from({ length: 30 }, (_, i) => `Row ${i + 1}`)
const tiles = Array.from({ length: 20 }, (_, i) => `Tile ${i + 1}`)

/** A vertical panel and a horizontal shelf under the shared scrollbar look. Hover a panel to darken its thumb. */
function Demo() {
  return (
    <Box sx={{ display: 'grid', gap: `${tokens.spacing.lg}px`, p: `${tokens.spacing.lg}px`, bgcolor: 'background.default', color: 'text.primary' }}>
      <MitumbaScrollbars />
      <Box tabIndex={0} aria-label="Scrolling panel" sx={{ height: 240, width: 320, overflowY: 'auto', bgcolor: 'background.paper', border: `1px solid ${tokens.colors.divider}`, borderRadius: `${tokens.radius.md}px` }}>
        {rows.map((row) => <Typography key={row} sx={{ p: `${tokens.spacing.sm}px ${tokens.spacing.md}px` }}>{row}</Typography>)}
      </Box>
      <Box tabIndex={0} aria-label="Scrolling shelf" sx={{ display: 'flex', gap: `${tokens.spacing.sm}px`, overflowX: 'auto', width: 480, pb: `${tokens.spacing.xs}px` }}>
        {tiles.map((tile) => <Box key={tile} sx={{ flex: 'none', width: 96, height: 64, bgcolor: tokens.colors.greenLight, borderRadius: `${tokens.radius.md}px`, display: 'grid', placeItems: 'center' }}>{tile}</Box>)}
      </Box>
    </Box>
  )
}

const meta: Meta<typeof Demo> = { title: 'Theme/Scrollbars', component: Demo, parameters: { layout: 'fullscreen' } }
export default meta

export const Default: StoryObj<typeof Demo> = {}
