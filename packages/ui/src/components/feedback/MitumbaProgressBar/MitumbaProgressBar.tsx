import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { MitumbaProgressBarProps } from './MitumbaProgressBar.types'

const { colors, spacing, radius } = tokens
const { label } = tokens.typography.textStyles
const labelText = {
  fontFamily: label.fontFamily,
  fontSize: label.fontSize,
  fontWeight: label.fontWeight,
  lineHeight: label.lineHeight,
  letterSpacing: label.letterSpacing,
}

/** A thin progress bar with a label and a percentage above it. Display only. */
export function MitumbaProgressBar({ value, label: text, showValue = true, segments, segmentLabels, showLabel = false, 'aria-label': ariaLabel, sx }: MitumbaProgressBarProps) {
  const labelId = useId()
  if (segments && segments > 0) {
    const filled = Math.min(segments, Math.max(0, Math.round(Number.isFinite(value) ? value : 0)))
    return (
      <Box sx={[{ display: 'grid', gap: '6px' }, ...(Array.isArray(sx) ? sx : [sx])]}>
        {showLabel && <Box component="span" id={labelId} sx={{ ...labelText, color: colors.textPrimary }}>{text}</Box>}
        <Box
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={segments}
          aria-valuenow={filled}
          aria-valuetext={segmentLabels?.[filled - 1] ?? `${filled} of ${segments}`}
          aria-label={ariaLabel ?? (showLabel ? undefined : text)}
          aria-labelledby={ariaLabel || !showLabel ? undefined : labelId}
          sx={{ display: 'flex', gap: '4px' }}
        >
          {Array.from({ length: segments }, (_, index) => (
            <Box key={segmentLabels?.[index] ?? index} sx={{ flex: 1, minWidth: 0 }}>
              <Box data-testid="progress-segment" data-filled={index < filled || undefined} sx={{ height: 6, borderRadius: '3px', bgcolor: index < filled ? colors.greenDark : colors.divider }} />
              {segmentLabels?.[index] ? (
                <Box component="span" aria-hidden sx={{ display: 'block', mt: '4px', fontFamily: tokens.typography.fontFamilies.body, fontSize: 12, whiteSpace: 'nowrap', color: index < filled ? colors.textPrimary : colors.textSecondary }}>
                  {segmentLabels[index]}
                </Box>
              ) : null}
            </Box>
          ))}
        </Box>
      </Box>
    )
  }
  const clamped = Math.round(Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0)))
  return (
    <Box sx={[{ display: 'grid', gap: `${spacing.md}px` }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: `${spacing.md}px`, ...labelText }}>
        <Box component="span" id={labelId} sx={{ color: colors.textPrimary }}>{text}</Box>
        {showValue && (
          <Box component="span" aria-hidden sx={{ color: colors.textSecondary, flex: 'none' }}>{`${clamped}%`}</Box>
        )}
      </Box>
      <Box
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabel ? undefined : labelId}
        sx={{ height: 8, borderRadius: `${radius.xs}px`, bgcolor: colors.backgroundSunken, overflow: 'hidden' }}
      >
        <Box
          data-testid="progress-fill"
          sx={{
            width: `${clamped}%`,
            height: '100%',
            borderRadius: `${radius.xs}px`,
            bgcolor: colors.green,
            transition: 'width 200ms ease',
            '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
          }}
        />
      </Box>
    </Box>
  )
}

export default MitumbaProgressBar
