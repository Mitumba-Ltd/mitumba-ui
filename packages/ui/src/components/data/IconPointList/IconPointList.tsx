import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { IconPointListProps } from './IconPointList.types'

const { colors, spacing, radius } = tokens
const { fontFamilies } = tokens.typography

// Values from the design kit where it differs from the nearest token: the 'sm' square's radius is
// 11 px (`lg` is 12), the title is 14.5 px (`textStyles.label` is 14), the line has line-height 1.4
// (`textStyles.bodySm` is 1.45) and the title and line are 3 px apart (`xs` is 4).
const SIZES = {
  sm: { square: 36, squareRadius: 11, icon: 20, rowGap: spacing.base },
  md: { square: 38, squareRadius: radius.lg, icon: 21, rowGap: spacing.basePlus },
} as const

/** A list of points, each with a tinted icon square, a bold title and one line. */
export function IconPointList({ points, size = 'sm', 'aria-label': ariaLabel }: IconPointListProps) {
  const s = SIZES[size]
  return (
    <Box component="ul" aria-label={ariaLabel} sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: `${s.rowGap}px` }}>
      {points.map((p) => (
        <Box component="li" key={`${p.icon}-${p.title}`} sx={{ display: 'flex', gap: `${spacing.base}px`, alignItems: 'flex-start' }}>
          <Box
            component="span"
            aria-hidden
            data-testid="point-square"
            sx={{
              flex: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: s.square,
              height: s.square,
              borderRadius: `${s.squareRadius}px`,
              bgcolor: colors.greenLight,
              color: colors.greenDark,
            }}
          >
            <MaterialSymbol name={p.icon} size={s.icon} />
          </Box>
          <Box component="span" sx={{ display: 'grid', gap: '3px', minWidth: 0 }}>
            <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 14.5, fontWeight: 700, lineHeight: 1.2, color: colors.textPrimary }}>
              {p.title}
            </Box>
            <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 500, lineHeight: 1.4, color: colors.textSecondary }}>
              {p.description}
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  )
}

export default IconPointList
