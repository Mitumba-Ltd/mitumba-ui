import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { StepHeaderProps } from './StepHeader.types'

const { colors, radius } = tokens
const { eyebrow } = tokens.typography.textStyles

/** Gap between the dots. The design draws 5 px (the nearest token, `sm`, is 6). */
const DOT_GAP = 5
const DOT = 8
const DOT_CURRENT = 24

export const DEFAULT_STEP_LABEL = 'Step {step} of {total} · {name}'

/** The line above a step title: "Step 2 of 3 · Your shop" and one dot per step, the current one long. */
export function StepHeader({ step, total, name, label = DEFAULT_STEP_LABEL }: StepHeaderProps) {
  const text = label.replace('{step}', String(step)).replace('{total}', String(total)).replace('{name}', name)
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${tokens.spacing.base}px` }}>
      <Box
        component="p"
        sx={{
          m: 0,
          fontFamily: eyebrow.fontFamily,
          fontSize: eyebrow.fontSize,
          fontWeight: eyebrow.fontWeight,
          lineHeight: eyebrow.lineHeight,
          letterSpacing: eyebrow.letterSpacing,
          textTransform: 'uppercase',
          color: colors.textSecondary,
        }}
      >
        {text}
      </Box>
      <Box component="span" aria-hidden data-testid="step-dots" sx={{ display: 'inline-flex', flex: 'none', gap: `${DOT_GAP}px` }}>
        {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
          <Box
            key={n}
            component="span"
            data-current={n === step || undefined}
            sx={{
              display: 'block',
              width: n === step ? DOT_CURRENT : DOT,
              height: DOT,
              borderRadius: `${radius.xs}px`,
              bgcolor: n <= step ? colors.greenDark : colors.border,
            }}
          />
        ))}
      </Box>
    </Box>
  )
}

export default StepHeader
