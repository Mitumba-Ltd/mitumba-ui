import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { useStatusPalette } from '../palette'
import type { ResponseGraphProps } from './ResponseGraph.types'

const { radius, spacing, typography } = tokens
const W = 600
const H = 150

/**
 * ResponseGraph: a small line chart of one or two series over time (response time in ms), drawn as an SVG that scales with its box,
 * with a legend, the largest value and the first and last time. The text alternative gives the average and the range of each series;
 * the two series differ by legend text and line position, not only by colour.
 */
export function ResponseGraph({ series, ariaLabel, formatTime, formatValue, height = H, emptyText }: ResponseGraphProps) {
  const p = useStatusPalette()
  const lineColour = { primary: p.okText, warning: p.warnText }
  const all = series.flatMap((s) => s.points)
  if (!series.some((s) => s.points.length >= 2)) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, px: `${spacing.lg}px`, py: `${spacing.mdPlus + 4}px`, border: `1px dashed ${p.border}`, borderRadius: `${radius.lg}px`, color: p.textSecondary, fontFamily: typography.fontFamilies.body }}>
        <MaterialSymbol name="check_circle" size={20} color={p.okText} />
        {emptyText}
      </Box>
    )
  }
  const times = all.map((pt) => Date.parse(pt.t))
  const t0 = Math.min(...times)
  const t1 = Math.max(...times)
  const top = Math.max(...all.map((pt) => pt.value))
  const max = top * 1.1 || 1
  const x = (ts: number) => (t1 === t0 ? 0 : ((ts - t0) / (t1 - t0)) * W)
  const y = (v: number) => H - (v / max) * H
  const summary = series.map((s) => {
    const values = s.points.map((pt) => pt.value)
    const avg = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0
    return `${s.label}: ${formatValue(Math.round(avg))}; ${formatValue(Math.min(...values))} to ${formatValue(Math.max(...values))}`
  }).join('. ')
  const grid = [0.25, 0.5, 0.75]
  const meta = { fontSize: typography.fontSizes.smPlus, lineHeight: 1.4, color: p.textSecondary }

  return (
    <Box component="figure" sx={{ m: 0, fontFamily: typography.fontFamilies.body, color: p.text }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: `${spacing.base}px`, my: `${spacing.sm}px` }}>
        <Box component="span" sx={meta}>{formatValue(top)}</Box>
        <Box sx={{ display: 'flex', gap: `${spacing.base}px`, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          {series.map((s) => (
            <Box key={s.label} component="span" data-tone={s.tone} sx={{ display: 'inline-flex', alignItems: 'center', gap: `${spacing.sm}px`, fontSize: typography.fontSizes.sm, fontWeight: 600 }}>
              <Box aria-hidden component="i" sx={{ width: 14, height: 3, borderRadius: '2px', bgcolor: lineColour[s.tone] }} />
              {s.label}
            </Box>
          ))}
        </Box>
      </Box>
      <Box
        component="svg"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={ariaLabel ?? summary}
        sx={{ display: 'block', width: '100%', height, bgcolor: p.sunken, borderRadius: `${radius.md}px` }}
      >
        {grid.map((f) => (
          <line key={f} x1={0} x2={W} y1={(H * f).toFixed(0)} y2={(H * f).toFixed(0)} stroke={p.divider} strokeWidth={1} vectorEffect="non-scaling-stroke" />
        ))}
        {series.map((s) => (
          <path
            key={s.label}
            data-tone={s.tone}
            d={s.points.map((pt, i) => `${i ? 'L' : 'M'}${x(Date.parse(pt.t)).toFixed(1)} ${y(pt.value).toFixed(1)}`).join('')}
            fill="none"
            stroke={lineColour[s.tone]}
            strokeWidth={2}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: `${spacing.base}px`, my: `${spacing.sm}px` }}>
        <Box component="span" sx={meta}>{formatTime(new Date(t0).toISOString())}</Box>
        <Box component="span" sx={meta}>{formatTime(new Date(t1).toISOString())}</Box>
      </Box>
    </Box>
  )
}

export default ResponseGraph
