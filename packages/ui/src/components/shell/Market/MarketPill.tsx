import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { focusRing, heading } from '../internal/shared'
import type { MarketOption, MarketPillProps } from './Market.types'

const { colors, radius, spacing, typography } = tokens

/** The market's tile: its flag or code on a light green rounded square. */
export function MarketTile({ market, size }: { market: MarketOption; size: number }) {
  return (
    <Box
      component="span"
      aria-hidden
      sx={{ width: size, height: size, flex: 'none', display: 'inline-grid', placeItems: 'center', borderRadius: `${radius.md}px`, bgcolor: colors.greenLight, color: colors.greenDark, fontFamily: heading, fontWeight: 800, fontSize: size >= 44 ? typography.fontSizes.lg : typography.fontSizes.sm }}
    >
      {market.flag ?? market.code}
    </Box>
  )
}

/** The pill in the shell header that shows the market and opens the chooser. 40 px high, with a 44 px hit area. */
export function MarketPill({ market, onClick, compact, open, ariaLabel, label }: MarketPillProps) {
  return (
    <Box
      component="button"
      type="button"
      aria-label={ariaLabel ?? market.name}
      aria-haspopup="dialog"
      aria-expanded={open ?? false}
      onClick={onClick}
      sx={{
        position: 'relative', boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center', gap: `${spacing.md}px`, flex: 'none', height: 40, m: 0,
        pl: `${spacing.md}px`, pr: `${spacing.mdPlus}px`, borderRadius: `${radius.full}px`, cursor: 'pointer',
        border: open ? `2px solid ${colors.greenDark}` : `1px solid ${colors.border}`, bgcolor: colors.surface, color: colors.textPrimary,
        fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, whiteSpace: 'nowrap',
        '&:hover': { bgcolor: colors.background },
        '&:focus-visible': focusRing,
        '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 44, transform: 'translateY(-50%)' },
      }}
    >
      <MarketTile market={market} size={24} />
      <Box component="span">{label ?? (compact ? market.code : market.name)}</Box>
      <MaterialSymbol name="expand_more" size={18} color={colors.textSecondary} />
    </Box>
  )
}
