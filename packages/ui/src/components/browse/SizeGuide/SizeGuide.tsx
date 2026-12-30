import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { HowToMeasureProps, SizeGuideTableProps } from './SizeGuide.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/** A size table for one garment type, with an optional unit toggle. A real table; a wide one scrolls with its first column in view. */
export function SizeGuideTable({ columns, rows, unit, caption, stickyFirstColumn = true, unitLabel }: SizeGuideTableProps) {
  const sticky = stickyFirstColumn ? { position: 'sticky', left: 0, bgcolor: colors.surface, zIndex: 1 } as const : {}
  return (
    <Box sx={{ fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      {unit ? (
        <Box role="group" aria-label={unitLabel} sx={{ display: 'inline-flex', mb: `${spacing.md}px`, p: `${spacing.xxs}px`, borderRadius: `${radius.full}px`, bgcolor: colors.background }}>
          {unit.options.map((o) => (
            <Box key={o.value} component="button" type="button" aria-pressed={o.value === unit.value} onClick={() => unit.onChange(o.value)} sx={{ minHeight: 36, minWidth: 56, px: `${spacing.base}px`, border: 0, borderRadius: `${radius.full}px`, cursor: 'pointer', fontWeight: 700, fontSize: typography.fontSizes.base, bgcolor: o.value === unit.value ? colors.surface : 'transparent', color: colors.textPrimary, '&:focus-visible': ring }}>{o.label}</Box>
          ))}
        </Box>
      ) : null}
      <Box data-testid="size-table-scroll" tabIndex={0} role="region" aria-label={caption} sx={{ overflowX: 'auto', border: `1px solid ${colors.divider}`, borderRadius: `${radius.md}px`, '&:focus-visible': ring }}>
        <Box component="table" sx={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0, fontSize: typography.fontSizes.base }}>
          <Box component="caption" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{caption}</Box>
          <thead>
            <tr>
              <Box component="td" aria-hidden sx={{ ...sticky, bgcolor: colors.greenLight, borderBottom: `1px solid ${colors.divider}` }} />
              {columns.map((c) => <Box component="th" scope="col" key={c} sx={{ p: `${spacing.base}px`, minWidth: 64, textAlign: 'center', fontFamily: heading, fontWeight: 800, bgcolor: colors.greenLight, borderBottom: `1px solid ${colors.divider}`, whiteSpace: 'nowrap' }}>{c}</Box>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <Box component="th" scope="row" sx={{ ...sticky, p: `${spacing.base}px`, textAlign: 'start', fontWeight: 700, whiteSpace: 'nowrap', borderBottom: `1px solid ${colors.divider}` }}>{row.label}</Box>
                {row.values.map((v, i) => <Box component="td" key={columns[i] ?? i} sx={{ p: `${spacing.base}px`, textAlign: 'center', borderBottom: `1px solid ${colors.divider}` }}>{v}</Box>)}
              </tr>
            ))}
          </tbody>
        </Box>
      </Box>
    </Box>
  )
}

/** How to measure: numbered steps, each with a title, a line and a slot for an illustration. */
export function HowToMeasure({ steps, title }: HowToMeasureProps) {
  return (
    <Box component="section" aria-label={title} sx={{ fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      {title ? <Box component="h2" sx={{ m: 0, mb: `${spacing.base}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl }}>{title}</Box> : null}
      <Box component="ol" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.lg}px`, counterReset: 'step' }}>
        {steps.map((step) => (
          <Box component="li" key={step.title} sx={{ display: 'flex', gap: `${spacing.base}px`, alignItems: 'flex-start', counterIncrement: 'step', '&::before': { content: 'counter(step)', flex: 'none', width: 32, height: 32, display: 'grid', placeItems: 'center', borderRadius: '50%', bgcolor: colors.greenLight, color: colors.greenDark, fontFamily: heading, fontWeight: 800 } }}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Box component="h3" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{step.title}</Box>
              <Box sx={{ mt: `${spacing.xs}px`, fontSize: typography.fontSizes.base, lineHeight: 1.5, color: colors.textSecondary }}>{step.text}</Box>
              {step.illustration ? <Box sx={{ mt: `${spacing.md}px` }}>{step.illustration}</Box> : null}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
