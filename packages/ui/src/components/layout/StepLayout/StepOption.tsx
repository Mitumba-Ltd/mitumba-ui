import React, { useId } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import { tokens } from '@mitumba/tokens'
import type { StepOptionProps } from './StepLayout.types'

const { colors, radius, spacing, typography } = tokens

/** A choice card with radio semantics. Put several in an element with `role="radiogroup"`. */
export function StepOption({ selected, onSelect, icon, title, detail, badge, disabled, disabledReason }: StepOptionProps) {
  const reasonId = useId()
  return (
    <ButtonBase
      role="radio"
      aria-checked={selected}
      aria-disabled={disabled || undefined}
      aria-describedby={disabled && disabledReason ? reasonId : undefined}
      tabIndex={disabled ? -1 : 0}
      onClick={() => { if (!disabled) onSelect() }}
      sx={{ width: '100%', display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.base}px ${spacing.lg}px`, textAlign: 'start', borderRadius: `${radius.lg}px`, border: `${selected ? 2 : 1}px solid ${selected ? colors.greenDark : colors.border}`, bgcolor: selected ? colors.greenTint : colors.surface, opacity: disabled ? 0.6 : 1, cursor: disabled ? 'not-allowed' : 'pointer', '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } }}
    >
      <Box aria-hidden sx={{ width: 40, height: 40, flex: 'none', borderRadius: '50%', bgcolor: colors.greenLight, color: colors.greenDark, display: 'grid', placeItems: 'center' }}>{icon}</Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ fontFamily: typography.fontFamilies.heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.textPrimary }}>{title}</Box>
        <Box sx={{ fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{detail}</Box>
        {disabled && disabledReason ? <Box id={reasonId} sx={{ mt: '2px', fontSize: typography.fontSizes.sm, color: colors.warningText }}>{disabledReason}</Box> : null}
      </Box>
      {badge ? <Box component="span" sx={{ flex: 'none', px: '10px', py: '2px', borderRadius: `${radius.full}px`, bgcolor: colors.greenLight, color: colors.greenDark, fontSize: typography.fontSizes.xs, fontWeight: 700 }}>{badge}</Box> : null}
    </ButtonBase>
  )
}

export default StepOption
