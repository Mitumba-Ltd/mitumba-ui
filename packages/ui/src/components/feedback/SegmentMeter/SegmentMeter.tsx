import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { SegmentMeterPart, SegmentMeterProps } from './SegmentMeter.types'

const { colors, spacing, radius } = tokens
const { body } = tokens.typography.fontFamilies

// Plain dimensions the designs draw and no token covers: segment heights 5, 6, 8 and 14 px, corners 3 and 7 px,
// the 16 and 22 px fixed widths, the 3 px gap, 10 px swatches, 12.5 px text.
const RADIUS: Record<5 | 6 | 8 | 14, number> = { 5: 3, 6: 3, 8: radius.xs, 14: 7 }
const PART_COLOUR: Record<SegmentMeterPart['tone'], string> = { green: colors.green, warn: colors.warning, muted: colors.border }

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max)
}

function Proportional({ parts, label, showLegend }: { parts: SegmentMeterPart[]; label: string; showLegend: boolean }) {
  const safe = parts.map((p) => ({ ...p, value: Math.max(0, p.value) }))
  const sum = safe.reduce((a, p) => a + p.value, 0)
  const name = `${label}: ${safe.map((p) => `${p.label} ${p.value}`).join(', ')}`
  return (
    <Box sx={{ display: 'grid', gap: `${spacing.base}px` }}>
      <Box role="img" aria-label={name} data-testid="segment-meter-bar" sx={{ display: 'flex', height: 14, borderRadius: '7px', overflow: 'hidden', backgroundColor: colors.divider }}>
        {sum > 0 &&
          safe
            .filter((p) => p.value > 0)
            .map((p) => <Box key={p.label} component="span" data-testid="segment-meter-part" sx={{ width: `${(p.value / sum) * 100}%`, backgroundColor: PART_COLOUR[p.tone] }} />)}
      </Box>
      {showLegend && (
        <Box component="ul" sx={{ display: 'flex', flexWrap: 'wrap', gap: `${spacing.lg}px`, m: 0, p: 0, listStyle: 'none', fontFamily: body, fontWeight: 600, fontSize: 12.5, lineHeight: 1, color: colors.textPrimary }}>
          {safe.map((p) => (
            <Box component="li" key={p.label} sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.sm}px` }}>
              <Box component="span" sx={{ width: 10, height: 10, borderRadius: '3px', backgroundColor: PART_COLOUR[p.tone], flex: 'none' }} />
              {p.label} {p.value}
            </Box>
          ))}
        </Box>
      )}
    </Box>
  )
}

/**
 * A row of short bars that shows how far along something is (equal segments) or how a whole splits up
 * (proportional segments with a legend). Display only.
 */
export function SegmentMeter({
  total = 0,
  filled = 0,
  current = 'none',
  parts,
  segment = { width: 'fill', height: 5 },
  gap = 4,
  empty = 'divider',
  caption,
  captionPlacement = 'below',
  showLegend = true,
  kind = 'progress',
  valueText,
  label,
}: SegmentMeterProps) {
  if (parts) return <Proportional parts={parts} label={label} showLegend={showLegend} />

  const count = Math.max(0, Math.floor(total))
  const done = clamp(Math.floor(filled), 0, count)
  const fill = segment.width === 'fill'
  const emptyColour = empty === 'sunken' ? colors.backgroundSunken : colors.divider
  const currentColour = current === 'error' ? colors.error : colors.warning
  const text = valueText ?? (typeof caption === 'string' ? caption : `${done} of ${count}`)
  const below = captionPlacement === 'below'

  const bar = (
    <Box
      role={kind === 'usage' ? 'meter' : 'progressbar'}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={count}
      aria-valuenow={done}
      aria-valuetext={text}
      sx={{ display: fill ? 'flex' : 'inline-flex', gap: `${gap}px`, flex: fill && !below ? 1 : 'none' }}
    >
      {Array.from({ length: count }, (_, i) => {
        let bg: string = emptyColour
        let state = 'empty'
        if (i < done) {
          bg = colors.green
          state = 'filled'
        } else if (i === done && current !== 'none') {
          bg = currentColour
          state = 'current'
        }
        return (
          <Box
            // eslint-disable-next-line react/no-array-index-key
            key={i}
            component="span"
            data-testid="segment-meter-segment"
            data-state={state}
            sx={{ flex: fill ? '1 1 0' : 'none', width: fill ? undefined : segment.width, height: segment.height, borderRadius: `${RADIUS[segment.height]}px`, backgroundColor: bg }}
          />
        )
      })}
    </Box>
  )

  if (caption === undefined || caption === null) return bar

  if (below) {
    return (
      <Box>
        {bar}
        <Box sx={{ mt: `${spacing.md}px`, fontFamily: body, fontWeight: 700, fontSize: 12, lineHeight: 'normal', color: colors.textSecondary }}>{caption}</Box>
      </Box>
    )
  }
  const captionNode = <Box component="span" sx={{ fontFamily: body, fontWeight: 600, fontSize: 12.5, lineHeight: 1, color: colors.textSecondary }}>{caption}</Box>
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: `${spacing.mdPlus}px` }}>
      {captionPlacement === 'before' && captionNode}
      {bar}
      {captionPlacement === 'after' && captionNode}
    </Box>
  )
}

export default SegmentMeter
