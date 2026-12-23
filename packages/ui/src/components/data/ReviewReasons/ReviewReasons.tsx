import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { focusRing, hitArea48 } from '../../../internal/LabelledField'
import type { ReviewReasonsProps } from './ReviewReasons.types'

const { colors, spacing, radius, typography } = tokens
const { fontFamilies } = typography

/*
 * Values from the chosen design as plain dimensions: the border is `warningBorder` (the contract says `warning`
 * at 30%, which is not the design's #F6D3A8), the title is Manrope 800 15 px (`textStyles.titleSm` is 17 px),
 * the reason is 14 px at line height 1.45 (`textStyles.body` is 14.5 px), and Fix is 14 px at line height 1.2.
 */

/** The reasons a reviewer gave for sending an application back: one card per part, with a link to fix it. */
export function ReviewReasons({ reasons, fixLabel, onFix, fixedIds = [], fixedLabel = 'Fixed', headingLevel = 3 }: ReviewReasonsProps) {
  const level = `h${headingLevel}` as const
  return (
    <Box component="ul" sx={{ display: 'grid', gap: `${spacing.mdPlus}px`, alignContent: 'start', m: 0, p: 0, listStyle: 'none' }}>
      {reasons.map((r) => {
        const fixed = fixedIds.includes(r.id)
        return (
          <Box
            key={r.id}
            component="li"
            sx={{
              display: 'grid',
              gap: `${spacing.md}px`,
              py: `${spacing.basePlus}px`,
              px: `${spacing.lg}px`,
              borderRadius: `${radius.xl}px`,
              bgcolor: colors.warningLight,
              border: `1px solid ${colors.warningBorder}`,
              boxSizing: 'border-box',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px` }}>
              <Box component={level} sx={{ m: 0, fontFamily: fontFamilies.heading, fontSize: 15, fontWeight: 800, lineHeight: 1.2, color: colors.textPrimary }}>
                {r.title}
              </Box>
              {fixed ? (
                <Box
                  component="span"
                  sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', gap: `${spacing.sm}px`, ...typography.textStyles.label, color: colors.greenDark }}
                >
                  <MaterialSymbol name="check_circle" size={20} color={colors.greenDark} filled />
                  {fixedLabel}
                </Box>
              ) : (
                <Box
                  component="button"
                  type="button"
                  aria-label={`${fixLabel} ${r.title}`}
                  onClick={() => onFix(r.id)}
                  sx={{
                    flex: 'none',
                    p: 0,
                    border: 'none',
                    bgcolor: 'transparent',
                    cursor: 'pointer',
                    fontFamily: fontFamilies.body,
                    fontSize: 14,
                    fontWeight: 700,
                    lineHeight: 1.2,
                    color: colors.greenDark,
                    textDecoration: 'underline',
                    textUnderlineOffset: '3px',
                    textDecorationThickness: '1px',
                    ...hitArea48,
                    ...focusRing,
                  }}
                >
                  {fixLabel}
                </Box>
              )}
            </Box>
            <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 14, fontWeight: 500, lineHeight: 1.45, color: colors.warningText, whiteSpace: 'pre-line' }}>
              {r.reason}
            </Box>
          </Box>
        )
      })}
    </Box>
  )
}

export default ReviewReasons
