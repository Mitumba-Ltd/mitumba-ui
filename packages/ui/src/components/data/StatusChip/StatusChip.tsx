import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ChipTone, CountBadgeProps, DeadlineChipProps, DeadlineTone, StatusChipProps } from './StatusChip.types'

const { colors, radius } = tokens
const { body, micro } = tokens.typography.textStyles

const TONES: Record<ChipTone, { bg: string; fg: string }> = {
  done: { bg: colors.greenLight, fg: colors.greenDark },
  info: { bg: colors.infoLight, fg: colors.infoDark },
  warn: { bg: colors.warningLight, fg: colors.warningText },
  earth: { bg: colors.earthLight, fg: colors.earthDark },
  muted: { bg: colors.backgroundSunken, fg: colors.textSecondary },
  error: { bg: colors.errorLight, fg: colors.errorDark },
  neutral: { bg: colors.background, fg: colors.textPrimary },
  sold: { bg: colors.chipSold, fg: colors.textPrimary },
  removed: { bg: colors.chipRemoved, fg: colors.textSecondary },
  solid: { bg: colors.greenDark, fg: colors.white },
}

// Plain dimensions the designs draw and no token covers: 24/22/20 px heights, 7/6/12 px radii, the 94% white over a photo.
const SIZES = {
  md: { height: 24, px: 10, fontSize: 12, fontWeight: 700, gap: 5 },
  sm: { height: 22, px: 9, fontSize: micro.fontSize, fontWeight: micro.fontWeight, gap: 4 },
  xs: { height: 20, px: 7, fontSize: 12, fontWeight: 700, gap: 4 },
} as const

/**
 * A read-only label that names a state, a role or a kind: a pill with an optional dot, or a tag with an optional icon.
 * It has no hover, focus or click; the row or card that holds it handles the click.
 */
export function StatusChip({ label, tone = 'neutral', dot, size = 'md', shape = 'pill', icon, onImage = false }: StatusChipProps) {
  const s = SIZES[size]
  const showDot = dot ?? size === 'md'
  const { bg, fg } = TONES[tone]
  // The xs tag in its neutral tone is the quiet bordered "Estimate" look.
  const quiet = size === 'xs' && tone === 'neutral'
  // Radii are strings: a number in `sx` is multiplied by the theme's shape unit.
  let borderRadius = `${radius.full}px`
  if (onImage) borderRadius = '12px'
  else if (shape === 'tag') borderRadius = size === 'xs' ? `${radius.sm}px` : '7px'
  const px = shape === 'tag' && size === 'sm' ? 8 : s.px
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: `${s.gap}px`,
        height: onImage ? 24 : s.height,
        px: `${px}px`,
        boxSizing: 'border-box',
        borderRadius,
        backgroundColor: onImage ? 'rgba(255,255,255,0.94)' : bg,
        color: quiet && !onImage ? colors.textSecondary : fg,
        border: quiet && !onImage ? `1px solid ${colors.divider}` : 'none',
        fontFamily: body.fontFamily,
        fontSize: s.fontSize,
        fontWeight: s.fontWeight,
        lineHeight: 1,
        whiteSpace: 'nowrap',
        verticalAlign: 'middle',
      }}
    >
      {showDot && <Box component="span" aria-hidden data-testid="status-chip-dot" sx={{ flex: 'none', width: 6, height: 6, borderRadius: '50%', backgroundColor: 'currentColor' }} />}
      {icon && <MaterialSymbol name={icon} size={14} />}
      {label}
    </Box>
  )
}

const DEADLINE_LOOK: Record<Exclude<DeadlineTone, 'quiet'>, Record<string, string>> = {
  overdue: { backgroundColor: colors.error, color: colors.white },
  urgent: { backgroundColor: colors.warningLight, color: colors.warningText },
  calm: { backgroundColor: colors.background, color: colors.textPrimary, border: `1px solid ${colors.divider}` },
}

/** A countdown pill that turns urgent and then overdue. The caller words the time; the chip only draws it. */
export function DeadlineChip({ label, tone, icon, dense = false }: DeadlineChipProps) {
  if (tone === 'quiet') {
    return (
      <Box component="span" sx={{ fontFamily: body.fontFamily, fontSize: dense ? 12 : 12.5, fontWeight: 600, lineHeight: 1, whiteSpace: 'nowrap', color: colors.textSecondary }}>
        {label}
      </Box>
    )
  }
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        height: 26,
        px: '10px',
        boxSizing: 'border-box',
        borderRadius: `${radius.full}px`,
        fontFamily: body.fontFamily,
        fontSize: 12,
        fontWeight: 700,
        lineHeight: 1,
        whiteSpace: 'nowrap',
        verticalAlign: 'middle',
        ...DEADLINE_LOOK[tone],
      }}
    >
      <MaterialSymbol name={icon ?? (tone === 'overdue' ? 'error' : 'schedule')} size={15} />
      {label}
    </Box>
  )
}

const BADGE_LOOK = {
  warn: { backgroundColor: colors.warning, color: colors.white },
  soft: { backgroundColor: colors.warningLight, color: colors.warningText },
  unread: { backgroundColor: colors.greenDark, color: colors.white },
} as const

const visuallyHidden = { position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 } as const

/** A small round number: how many orders need you, how many messages are unread. Draws nothing at 0 unless `showZero` is set. */
export function CountBadge({ count, tone = 'soft', size = 20, label, max = 99, showZero = false, onIcon = false }: CountBadgeProps) {
  if (count === 0 && !showZero) return null
  const text = count > max ? `${max}+` : String(count)
  return (
    <Box
      component="span"
      sx={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        minWidth: size,
        height: size,
        px: onIcon ? '5px' : '6px',
        borderRadius: `${size / 2}px`,
        fontFamily: onIcon ? tokens.typography.fontFamilies.heading : body.fontFamily,
        border: onIcon ? `2px solid ${colors.surface}` : undefined,
        // The designs draw 11 px (20) and 10.5 px (18); the 12 px floor is kept.
        fontSize: 12,
        fontWeight: onIcon ? 800 : 700,
        lineHeight: 1,
        verticalAlign: 'middle',
        ...BADGE_LOOK[tone],
      }}
    >
      <span aria-hidden={label ? true : undefined}>{text}</span>
      {label && <Box component="span" sx={visuallyHidden}>{label}</Box>}
    </Box>
  )
}

export default StatusChip
