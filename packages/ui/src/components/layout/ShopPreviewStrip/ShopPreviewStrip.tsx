import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { ShopPreviewStripProps } from './ShopPreviewStrip.types'

const { colors, spacing, radius } = tokens
const { textStyles, fontFamilies, fontWeights } = tokens.typography

/*
 * Values from the chosen design (round2 D Preview, phone) as plain dimensions, because no token has them:
 * the mark's corners are 13 px (`lg` is 12) and its initials 16 px (`titleSm` is 17), the name is in the
 * heading family at 15 px, line height 1.2, and the second line is 12.5 px (`caption` is 13).
 * The label stays at `eyebrow` (12 px): the design draws it at 10.5 px, below the 12 px floor.
 */
const MARK_RADIUS = 13
const MARK_TEXT = 16
const NAME_LINE = 1.2
const LINE_SIZE = 12.5
const LINE_HEIGHT = 1.3

/**
 * A strip that shows the shop as buyers will see it while it is being set up: a mark, the name, the link
 * and category line, and a small label. Display only; it updates as the screen passes new values.
 */
export function ShopPreviewStrip({ mark, name, placeholderName, line, placeholderLine, label }: ShopPreviewStripProps) {
  return (
    <Box
      role="group"
      aria-label={label}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: `${spacing.base}px`,
        p: `${spacing.base}px`,
        mb: `${spacing.lg}px`,
        borderRadius: `${radius.xl}px`,
        border: `1px solid ${colors.divider}`,
        background: `linear-gradient(120deg, ${colors.earthLight}, ${colors.white})`,
      }}
    >
      <Box
        aria-hidden
        data-testid="shop-preview-mark"
        sx={{
          flex: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 44,
          height: 44,
          overflow: 'hidden',
          borderRadius: `${MARK_RADIUS}px`,
          bgcolor: colors.earthLight,
          color: colors.earthDark,
          fontFamily: fontFamilies.heading,
          fontSize: MARK_TEXT,
          fontWeight: fontWeights.extrabold,
          lineHeight: 1,
        }}
      >
        {mark}
      </Box>
      <Box sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '3px' }}>
        <Box component="span" sx={{ fontFamily: fontFamilies.heading, fontSize: textStyles.bodyLg.fontSize, fontWeight: fontWeights.extrabold, lineHeight: NAME_LINE, color: colors.textPrimary }}>
          {name || placeholderName}
        </Box>
        <Box
          component="span"
          sx={{
            fontFamily: textStyles.caption.fontFamily,
            fontSize: LINE_SIZE,
            fontWeight: textStyles.caption.fontWeight,
            lineHeight: LINE_HEIGHT,
            color: colors.textSecondary,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {line || placeholderLine}
        </Box>
      </Box>
      <Box
        component="span"
        aria-hidden
        sx={{
          flex: 'none',
          fontFamily: textStyles.eyebrow.fontFamily,
          fontSize: textStyles.eyebrow.fontSize,
          fontWeight: textStyles.eyebrow.fontWeight,
          lineHeight: textStyles.eyebrow.lineHeight,
          letterSpacing: textStyles.eyebrow.letterSpacing,
          textTransform: 'uppercase',
          color: colors.textSecondary,
        }}
      >
        {label}
      </Box>
    </Box>
  )
}

export default ShopPreviewStrip