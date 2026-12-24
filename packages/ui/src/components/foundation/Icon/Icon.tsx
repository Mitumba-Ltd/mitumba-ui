import React from 'react'
import Box from '@mui/material/Box'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { IconProps } from './Icon.types'

/**
 * A Material Symbols Rounded icon that takes its colour from the surrounding text. Decorative by default
 * (hidden from assistive tech); pass `label` when the icon is the only thing that says what it means.
 */
export function Icon({ name, size = 20, label, filled = false }: IconProps) {
  const glyph = <MaterialSymbol name={name} size={size} filled={filled} />
  if (!label) return glyph
  return (
    <Box component="span" role="img" aria-label={label} sx={{ display: 'inline-flex', flex: 'none' }}>
      {glyph}
    </Box>
  )
}