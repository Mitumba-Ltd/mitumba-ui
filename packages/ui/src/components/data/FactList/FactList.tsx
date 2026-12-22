import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { FactListProps } from './FactList.types'

const { colors, spacing, radius } = tokens
const { fontFamilies, fontWeights } = tokens.typography

/*
 * Values from the chosen design as plain dimensions: the label is 14 px at line height 1.3 (`textStyles.body`
 * is 14.5 px at 1.45) and the value is 14 px at line height 1.3 (`textStyles.label` is at 1.2).
 */
const text = { fontFamily: fontFamilies.body, fontSize: 14, lineHeight: 1.3 } as const

/** Rows of an icon, a label and a value in a grey box: what was matched, what is verified, what is in review. */
export function FactList({ items, 'aria-label': ariaLabel }: FactListProps) {
  return (
    <Box
      component="dl"
      aria-label={ariaLabel}
      sx={{
        display: 'grid',
        gap: `${spacing.base}px`,
        m: 0,
        py: `${spacing.lg}px`,
        px: `${spacing.lgPlus}px`,
        borderRadius: `${radius.card}px`,
        bgcolor: colors.background,
        border: `1px solid ${colors.divider}`,
        boxSizing: 'border-box',
      }}
    >
      {items.map((item) => (
        <Box
          key={`${item.label}-${item.value}`}
          sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: `${spacing.base}px`, rowGap: `${spacing.xs}px` }}
        >
          <MaterialSymbol name={item.icon} size={21} color={colors.textSecondary} />
          <Box component="dt" sx={{ ...text, flex: '1 1 0', minWidth: 'min-content', fontWeight: fontWeights.medium, color: colors.textSecondary }}>
            {item.label}
          </Box>
          <Box
            component="dd"
            sx={{ ...text, m: 0, flex: '0 1 auto', maxWidth: '100%', minWidth: 0, fontWeight: fontWeights.bold, color: colors.textPrimary, textAlign: 'right', overflowWrap: 'anywhere' }}
          >
            {item.value}
          </Box>
        </Box>
      ))}
    </Box>
  )
}

export default FactList
