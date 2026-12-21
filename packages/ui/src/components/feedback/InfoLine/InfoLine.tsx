import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { InfoLineProps } from './InfoLine.types'

const { colors, spacing } = tokens
const { body } = tokens.typography.textStyles

/**
 * A short rule or note under a form or a choice, with a small info icon beside the first line. It has no
 * background: a quiet line, not a banner.
 */
export function InfoLine({ children, icon = 'info', centered = false }: InfoLineProps) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: `${spacing.mdPlus}px`, justifyContent: centered ? 'center' : 'flex-start', color: colors.textSecondary }}>
      <Box component="span" data-testid="info-line-icon" sx={{ flex: 'none', display: 'inline-flex', mt: '1px' }}>
        <MaterialSymbol name={icon} size={19} />
      </Box>
      <Box
        component="p"
        sx={{
          m: 0,
          minWidth: 0,
          textAlign: 'left',
          fontFamily: body.fontFamily,
          // The chosen design draws 14 px at line height 1.45 (`body` is 14.5 px).
          fontSize: 14,
          fontWeight: body.fontWeight,
          lineHeight: 1.45,
          letterSpacing: body.letterSpacing,
          color: colors.textSecondary,
        }}
      >
        {children}
      </Box>
    </Box>
  )
}

export default InfoLine
