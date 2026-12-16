import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { SummaryCardProps, SummaryMarkProps, SummaryRow } from './SummaryCard.types'

const { colors, spacing, radius } = tokens
const { fontFamilies, textStyles } = tokens.typography

// Values from the design kit where it differs from the nearest token: the second line has
// line-height 1.3 (`textStyles.bodySm` is 1.45), the icon row's text is 14 px at line-height 1.35
// (`textStyles.body` is 14.5 at 1.45), the edit link has line-height 1.2 (`textStyles.buttonSm` is 1)
// and the title and second line are 4 px apart.
const titleSm = {
  fontFamily: textStyles.titleSm.fontFamily,
  fontSize: textStyles.titleSm.fontSize,
  fontWeight: textStyles.titleSm.fontWeight,
  lineHeight: textStyles.titleSm.lineHeight,
}

/** The 46 px initials square for a summary row. */
export function SummaryMark({ initials }: SummaryMarkProps) {
  return (
    <Box
      component="span"
      aria-hidden
      sx={{
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 46,
        height: 46,
        borderRadius: `${radius.control}px`,
        bgcolor: colors.earthLight,
        color: colors.earthDark,
        ...titleSm,
        lineHeight: 1,
      }}
    >
      {initials}
    </Box>
  )
}

function EditLink({ row, label }: { row: SummaryRow; label: string }) {
  return (
    <Box
      component="button"
      type="button"
      onClick={row.onEdit}
      aria-label={`${label} ${row.title}`}
      sx={{
        position: 'relative',
        flex: 'none',
        m: 0,
        p: 0,
        border: 'none',
        bgcolor: 'transparent',
        cursor: 'pointer',
        fontFamily: fontFamilies.body,
        fontSize: textStyles.buttonSm.fontSize,
        fontWeight: textStyles.buttonSm.fontWeight,
        lineHeight: 1.2,
        color: colors.greenDark,
        textDecoration: 'underline',
        textUnderlineOffset: '3px',
        textDecorationThickness: '1px',
        borderRadius: `${radius.xs}px`,
        '&::before': {
          content: '""',
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 'max(100%, 48px)',
          height: 48,
          transform: 'translate(-50%, -50%)',
        },
        '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
      }}
    >
      {label}
    </Box>
  )
}

/** A grey box that sums up what was entered, one row each, with an optional edit link per row. */
export function SummaryCard({ rows, editLabel = '', 'aria-label': ariaLabel }: SummaryCardProps) {
  return (
    <Box
      component="ul"
      aria-label={ariaLabel}
      sx={{
        listStyle: 'none',
        m: 0,
        display: 'grid',
        gap: `${spacing.base}px`,
        py: `${spacing.lg}px`,
        px: `${spacing.lgPlus}px`,
        borderRadius: `${radius.card}px`,
        bgcolor: colors.background,
        border: `1px solid ${colors.divider}`,
        '& > li + li': { borderTop: `1px solid ${colors.divider}`, pt: `${spacing.base}px` },
      }}
    >
      {rows.map((row) => {
        const isIcon = typeof row.leading === 'string'
        return (
          <Box component="li" key={row.id} sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px` }}>
            {isIcon ? <MaterialSymbol name={row.leading as string} size={20} color={colors.textSecondary} /> : row.leading}
            <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '4px' }}>
              <Box
                component="span"
                sx={
                  isIcon
                    ? { fontFamily: fontFamilies.body, fontSize: 14, fontWeight: 500, lineHeight: 1.35, color: colors.textPrimary }
                    : { ...titleSm, color: colors.textPrimary }
                }
              >
                {row.title}
              </Box>
              {row.line && (
                <Box
                  component="span"
                  sx={{
                    fontFamily: fontFamilies.body,
                    fontSize: textStyles.bodySm.fontSize,
                    fontWeight: textStyles.bodySm.fontWeight,
                    lineHeight: 1.3,
                    color: colors.textSecondary,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {row.line}
                </Box>
              )}
            </Box>
            {row.onEdit && editLabel && <EditLink row={row} label={editLabel} />}
          </Box>
        )
      })}
    </Box>
  )
}

export default SummaryCard
