import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { StatusChip } from '../StatusChip'
import type { AmountBreakdownProps, AmountLine } from './AmountBreakdown.types'

const { colors, spacing, radius, shadows, typography } = tokens
const { fontFamilies } = typography

/*
 * Values from the chosen designs as plain dimensions: the card's title is 16 px and its total 18 px in the heading
 * font (no styles for them: `titleSm` is 17 px), rows pad 5 px (no 5 px token) at 13 px / 1.3, the divider's
 * margin is 8 px 0 10 px, the note is 12 px / 1.45, and the bare rows are 13.5 px at line height 2.1 with a
 * 16 px / 1.6 total.
 */

const visuallyHidden = { position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 } as const

function Amount({ line, sign }: { line: AmountLine; sign: string }) {
  return (
    <>
      {line.deduction && (
        <>
          <span aria-hidden>{sign}</span>
          <Box component="span" sx={visuallyHidden}>minus </Box>
        </>
      )}
      {line.amount}
    </>
  )
}

/** What a seller gets from a sale: the item price, each deduction and the total, with a note on when it is paid. Display only. */
export function AmountBreakdown({
  lines,
  totalLabel,
  total,
  look = 'card',
  title,
  note,
  noteIcon = 'lock_clock',
  estimate = false,
  estimateLabel = 'Estimate',
  links,
}: AmountBreakdownProps) {
  const titleId = `amount-breakdown-${useId().replace(/:/g, '')}-title`
  const noteEl = note != null && (
    <Box
      sx={{
        display: 'flex',
        gap: `${spacing.md}px`,
        fontFamily: fontFamilies.body,
        fontSize: 12,
        fontWeight: 500,
        lineHeight: 1.45,
        color: colors.textSecondary,
      }}
    >
      <Box component="span" sx={{ display: 'inline-flex', mt: '1px' }}>
        <MaterialSymbol name={noteIcon} size={16} />
      </Box>
      <Box component="span">{note}</Box>
    </Box>
  )
  const chip = estimate && (
    <Box component="span" aria-hidden sx={{ display: 'inline-flex', ml: `${spacing.md}px`, verticalAlign: 'middle' }}>
      <StatusChip label={estimateLabel} size="xs" tone="neutral" />
    </Box>
  )

  if (look === 'statement') {
    return (
      <Box component="section" aria-labelledby={titleId} sx={{ boxSizing: 'border-box', borderRadius: '16px', bgcolor: colors.white, border: `1px solid ${colors.divider}`, p: '16px', fontFamily: fontFamilies.body, color: colors.textPrimary }}>
        <Box component="span" id={titleId} sx={{ display: 'block', mb: '10px', fontFamily: fontFamilies.heading, fontSize: 16, fontWeight: 800, lineHeight: 1.2 }}>{title ?? totalLabel}</Box>
        <Box component="dl" sx={{ m: 0, display: 'grid', gap: '8px' }}>
          {lines.map((line) => (
            <Box key={`${line.label}-${line.amount}`} sx={{ display: 'flex', justifyContent: 'space-between', gap: `${spacing.base}px`, fontSize: 14, lineHeight: 1.3, color: line.deduction ? colors.textSecondary : colors.textPrimary }}>
              <Box component="dt">{line.label}</Box>
              <Box component="dd" sx={{ m: 0, fontWeight: 600, whiteSpace: 'nowrap' }}><Amount line={line} sign={'\u2212 '} /></Box>
            </Box>
          ))}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: `${spacing.base}px`, mt: '2px', pt: '10px', borderTop: `1px solid ${colors.divider}`, fontFamily: fontFamilies.heading, fontSize: 16, fontWeight: 800 }}>
            <Box component="dt">{totalLabel}</Box>
            <Box component="dd" sx={{ m: 0 }}>{total}{estimate && <Box component="span" sx={visuallyHidden}>{`, ${estimateLabel}`}</Box>}{chip}</Box>
          </Box>
        </Box>
        {note != null ? <Box sx={{ mt: '8px', fontSize: 12, lineHeight: 1.45, color: colors.textSecondary }}>{note}</Box> : null}
        {links != null ? <Box sx={{ mt: '8px', display: 'flex', gap: '16px', fontSize: 13, fontWeight: 700, '& a, & button': { color: colors.greenDark, textDecoration: 'none', minHeight: 44, display: 'inline-flex', alignItems: 'center' } }}>{links}</Box> : null}
      </Box>
    )
  }

  if (look === 'bare') {
    return (
      <Box>
        <Box component="dl" sx={{ display: 'grid', gap: '2px', m: 0 }}>
          {lines.map((line) => (
            <Box key={`${line.label}-${line.amount}`} sx={{ display: 'flex', justifyContent: 'space-between', gap: `${spacing.base}px`, fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 500, lineHeight: 2.1, color: colors.textSecondary }}>
              <Box component="dt">{line.label}</Box>
              <Box component="dd" sx={{ m: 0, fontWeight: 700, color: colors.textPrimary }}>
                <Amount line={line} sign={'\u2212'} />
              </Box>
            </Box>
          ))}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: `${spacing.base}px`, pt: `${spacing.md}px`, mt: `${spacing.sm}px`, borderTop: `1px solid ${colors.divider}`, fontFamily: fontFamilies.body, fontSize: 16, fontWeight: 800, lineHeight: 1.6, color: colors.textPrimary }}>
            <Box component="dt">{totalLabel}</Box>
            <Box component="dd" sx={{ m: 0 }}>
              {total}
              {estimate && <Box component="span" sx={visuallyHidden}>{`, ${estimateLabel}`}</Box>}
              {chip}
            </Box>
          </Box>
        </Box>
        {noteEl && <Box sx={{ mt: `${spacing.mdPlus}px` }}>{noteEl}</Box>}
      </Box>
    )
  }

  return (
    <Box
      component="section"
      aria-labelledby={titleId}
      sx={{ boxSizing: 'border-box', borderRadius: `${radius.card}px`, bgcolor: colors.white, border: `1px solid ${colors.divider}`, boxShadow: shadows.hairline }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.mdPlus}px`, p: `${spacing.lg}px ${spacing.lgPlus}px ${spacing.base}px` }}>
        <Box component="span" id={titleId} sx={{ fontFamily: fontFamilies.heading, fontSize: 16, fontWeight: 800, lineHeight: 1.2, color: colors.textPrimary }}>
          {title ?? totalLabel}
        </Box>
        <Box component="span" aria-hidden sx={{ fontFamily: fontFamilies.heading, fontSize: 18, fontWeight: 800, lineHeight: 1, color: colors.greenDark }}>
          {total}
          {chip}
        </Box>
      </Box>
      <Box sx={{ px: `${spacing.lgPlus}px`, pb: `${spacing.lg}px` }}>
        <Box component="dl" sx={{ m: 0 }}>
          {lines.map((line) => (
            <Box
              key={`${line.label}-${line.amount}`}
              sx={{ display: 'flex', justifyContent: 'space-between', gap: `${spacing.base}px`, py: '5px', fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 500, lineHeight: 1.3, color: line.deduction ? colors.textSecondary : colors.textPrimary }}
            >
              <Box component="dt">{line.label}</Box>
              <Box component="dd" sx={{ m: 0, fontWeight: 600 }}>
                <Amount line={line} sign={'\u2212 '} />
              </Box>
            </Box>
          ))}
        </Box>
        {noteEl && (
          <>
            <Box aria-hidden sx={{ height: 1, bgcolor: colors.divider, m: `${spacing.md}px 0 ${spacing.mdPlus}px` }} />
            {noteEl}
          </>
        )}
        <Box component="dl" sx={{ ...visuallyHidden }}>
          <Box component="dt">{totalLabel}</Box>
          <Box component="dd" sx={{ m: 0 }}>
            {total}
            {estimate && `, ${estimateLabel}`}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default AmountBreakdown
