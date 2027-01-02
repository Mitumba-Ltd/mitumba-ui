import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { StepStatusRowProps } from './StepLayout.types'

const { colors, spacing, typography } = tokens

const TONE = {
  neutral: { bg: colors.backgroundSunken, fg: colors.textSecondary },
  locked: { bg: colors.backgroundSunken, fg: colors.disabledText },
  done: { bg: colors.greenLight, fg: colors.greenDark },
} as const

/** An icon, a label, an optional detail line and an optional trailing element. */
export function StepStatusRow({ icon, label, detail, tone = 'neutral', trailing }: StepStatusRowProps) {
  return (
    <Box data-tone={tone} sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, py: `${spacing.md}px` }}>
      <Box aria-hidden sx={{ width: 36, height: 36, flex: 'none', borderRadius: '50%', bgcolor: TONE[tone].bg, color: TONE[tone].fg, display: 'grid', placeItems: 'center' }}>{icon}</Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ fontWeight: 700, fontSize: typography.fontSizes.base, color: tone === 'locked' ? colors.textSecondary : colors.textPrimary }}>{label}</Box>
        {detail ? <Box sx={{ fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{detail}</Box> : null}
      </Box>
      {trailing ? <Box sx={{ flex: 'none' }}>{trailing}</Box> : null}
    </Box>
  )
}

export default StepStatusRow
