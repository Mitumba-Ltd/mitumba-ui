import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { formatMoney } from '../../../format/format'
import { useMitumbaFormat } from '../../../format/provider'
import type { HeldOrderRowProps } from './HeldOrderRow.types'

const { colors, spacing, radius } = tokens
const { fontFamilies } = tokens.typography

/*
 * Values from the chosen design (round2 `waiting`, option A Steps, `heldRow`) as plain dimensions, because
 * no token has them: the 48 px photo, the 3 px gap between the two text lines and the 5 px gap between the
 * amount and the chip, the chip (22 px high, padding 0 9, radius 11), and the type: title 700 14.5 px / 1.2,
 * second line 500 13 px / 1.3, amount 800 15 px / 1 and chip 700 12 px / 1 (no `textStyles` entry has these
 * sizes, weights and line heights together).
 */
const PHOTO = 48
const PHONE = `@media (max-width:${tokens.breakpoints.md - 0.05}px)`
const SEPARATOR = ' \u00b7 '

const text = (size: number, weight: number, lineHeight: number) =>
  ({ fontFamily: fontFamilies.body, fontSize: size, fontWeight: weight, lineHeight }) as const
const oneLine = { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } as const

function Photo({ src, fallbackIcon }: { src?: string | null; fallbackIcon: string }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])
  const box = { flex: 'none', width: PHOTO, height: PHOTO, borderRadius: `${radius.lg}px`, overflow: 'hidden' } as const
  if (!src || failed) {
    return (
      <Box
        component="span"
        aria-hidden
        data-testid="held-order-photo-fallback"
        sx={{ ...box, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', bgcolor: colors.earthLight, color: colors.earthDark }}
      >
        <MaterialSymbol name={fallbackIcon} size={24} />
      </Box>
    )
  }
  return (
    <Box
      component="span"
      sx={{ ...box, display: 'block', bgcolor: colors.earthLight, '& > img': { display: 'block', width: '100%', height: '100%', objectFit: 'cover' } }}
    >
      <img src={src} alt="" width={PHOTO} height={PHOTO} onError={() => setFailed(true)} />
    </Box>
  )
}

/**
 * One order whose money is held: the item's photo, its title, who bought it and when it was delivered, the
 * amount and a chip. Static by default; with `onPress` the whole row is a button.
 */
export function HeldOrderRow({
  title,
  photoSrc,
  fallbackIcon = 'image',
  buyer,
  deliveredText,
  amount,
  heldLabel,
  compact,
  onPress,
}: HeldOrderRowProps) {
  const { money } = useMitumbaFormat()
  let sidePadding: Record<string, unknown> = { px: `${compact ? spacing.lg : spacing.xl}px` }
  if (compact === undefined) sidePadding = { px: `${spacing.xl}px`, [PHONE]: { px: `${spacing.lg}px` } }
  const pressable = Boolean(onPress)

  return (
    <Box
      component={pressable ? 'button' : 'div'}
      type={pressable ? 'button' : undefined}
      onClick={onPress}
      data-testid="held-order-row"
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: `${spacing.base}px`,
        width: '100%',
        minWidth: 0,
        boxSizing: 'border-box',
        py: `${spacing.basePlus}px`,
        ...sidePadding,
        m: 0,
        borderRadius: `${radius.card}px`,
        bgcolor: colors.surface,
        border: `1px solid ${colors.divider}`,
        color: colors.textPrimary,
        textAlign: 'left',
        font: 'inherit',
        ...(pressable && {
          minHeight: 48,
          cursor: 'pointer',
          '&:hover': { bgcolor: colors.background },
          '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
        }),
      }}
    >
      <Photo src={photoSrc} fallbackIcon={fallbackIcon} />
      <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '3px' }}>
        <Box component="span" sx={{ ...text(14.5, 700, 1.2), ...oneLine, color: colors.textPrimary }}>
          {title}
        </Box>
        <Box component="span" sx={{ ...text(13, 500, 1.3), ...oneLine, color: colors.textSecondary }}>
          {buyer}
          {SEPARATOR}
          {deliveredText}
        </Box>
      </Box>
      <Box component="span" sx={{ flex: 'none', display: 'grid', gap: '5px', justifyItems: 'end' }}>
        <Box component="span" data-testid="held-order-amount" sx={{ ...text(15, 800, 1), whiteSpace: 'nowrap', color: colors.textPrimary }}>
          {formatMoney(amount, money)}
        </Box>
        <Box
          component="span"
          data-testid="held-order-chip"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            height: 22,
            px: '9px',
            borderRadius: '11px',
            bgcolor: colors.warningLight,
            color: colors.warningText,
            whiteSpace: 'nowrap',
            ...text(12, 700, 1),
          }}
        >
          {heldLabel}
        </Box>
      </Box>
    </Box>
  )
}

export default HeldOrderRow
