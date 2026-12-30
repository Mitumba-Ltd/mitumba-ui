import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ActiveFilterChipsProps } from './FilterRail.types'

const { colors, radius, spacing, typography } = tokens
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/** The removable chips above the grid, with Clear all. Nothing is drawn when no filter is on. */
export function ActiveFilterChips({ chips, onRemove, onClearAll, labels }: ActiveFilterChipsProps) {
  if (chips.length === 0) return null
  return (
    <Box component="ul" aria-label={labels.region} sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: `${spacing.md}px`, fontFamily: typography.fontFamilies.body }}>
      {chips.map((chip) => (
        <Box component="li" key={chip.id}>
          <Box component="button" type="button" aria-label={labels.remove(chip.label)} onClick={() => onRemove(chip.id)}
            sx={{ display: 'inline-flex', alignItems: 'center', gap: `${spacing.sm}px`, minHeight: 36, pl: `${spacing.base}px`, pr: `${spacing.md}px`, border: 0, borderRadius: `${radius.full}px`, bgcolor: colors.greenLight, color: colors.greenDark, cursor: 'pointer', fontWeight: 700, fontSize: typography.fontSizes.base, '&:focus-visible': ring }}>
            {chip.label}
            <MaterialSymbol name="close" size={16} />
          </Box>
        </Box>
      ))}
      <Box component="li">
        <Box component="button" type="button" onClick={onClearAll} sx={{ minHeight: 36, p: `0 ${spacing.md}px`, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.textSecondary, textDecoration: 'underline', '&:focus-visible': ring }}>{labels.clearAll}</Box>
      </Box>
    </Box>
  )
}
