import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { CaptureTipsProps } from './CaptureTips.types'

const { colors, spacing, radius } = tokens
const { fontFamilies, fontWeights } = tokens.typography

/*
 * Values from the chosen design as plain dimensions: the tips are 14 px at line height 1.3
 * (`textStyles.body` is 14.5 px at 1.45).
 */
const tipText = { fontFamily: fontFamilies.body, fontSize: 14, fontWeight: fontWeights.medium, lineHeight: 1.3 } as const

/** A box with a dashed face oval and short tips, shown before a selfie. Display only: it never opens the camera. */
export function CaptureTips({ tips, 'aria-label': ariaLabel }: CaptureTipsProps) {
  return (
    <Box
      role="group"
      aria-label={ariaLabel}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: `${spacing.lg}px`,
        py: `${spacing.lg}px`,
        px: `${spacing.lgPlus}px`,
        borderRadius: `${radius.card}px`,
        bgcolor: colors.background,
        boxSizing: 'border-box',
      }}
    >
      <Box
        aria-hidden
        sx={{
          flex: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 64,
          height: 78,
          borderRadius: '50%',
          border: `3px dashed ${colors.green}`,
          boxSizing: 'border-box',
          color: colors.greenDark,
        }}
      >
        <MaterialSymbol name="face" size={36} color={colors.greenDark} />
      </Box>
      <Box component="ul" sx={{ display: 'grid', gap: `${spacing.sm}px`, m: 0, p: 0, listStyle: 'none', minWidth: 0 }}>
        {tips.map((tip) => (
          <Box key={tip} component="li" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, ...tipText, color: colors.textPrimary }}>
            <MaterialSymbol name="check" size={18} color={colors.greenDark} />
            <span>{tip}</span>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default CaptureTips
