import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { bodyFont, focusRing, heading } from '../internal/shared'
import type { TravellingBannerProps } from './Market.types'

const { colors, spacing, typography } = tokens

const action = {
  m: 0, p: 0, minHeight: 44, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base,
  color: colors.greenDark, textDecoration: 'underline', textUnderlineOffset: '3px', '&:focus-visible': focusRing,
} as const

/** The one-line offer to switch market when the visitor appears to be in another one. A `region` with two buttons. */
export function TravellingBanner({ onSwitch, onKeep, labels }: TravellingBannerProps) {
  const id = useId()
  return (
    <Box
      role="region"
      aria-labelledby={id}
      sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: `${spacing.base}px`, boxSizing: 'border-box', width: '100%', px: { xs: `${spacing.lg}px`, md: `${spacing.xxxl}px` }, py: `${spacing.base}px`, bgcolor: colors.infoLight, fontFamily: bodyFont, color: colors.textPrimary }}
    >
      <MaterialSymbol name="public" size={22} color={colors.infoDark} />
      <Box id={id} component="span" sx={{ flex: '1 1 220px', minWidth: 0, fontSize: typography.fontSizes.base, lineHeight: 1.45 }}>{labels.message}</Box>
      <Box sx={{ display: 'flex', gap: `${spacing.xl}px`, alignItems: 'center' }}>
        <Box component="button" type="button" onClick={onSwitch} sx={action}>{labels.switch}</Box>
        <Box component="button" type="button" onClick={onKeep} sx={action}>{labels.keep}</Box>
      </Box>
    </Box>
  )
}
