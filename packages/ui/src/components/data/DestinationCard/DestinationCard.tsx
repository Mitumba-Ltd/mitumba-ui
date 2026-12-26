import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { AddTileProps, DestinationCardProps } from './DestinationCard.types'

const { colors, radius, spacing } = tokens
const { fontFamilies, textStyles } = tokens.typography

/** The on-green pill of the design. No token yet: a plain value. */
const ON_GREEN_PILL = 'rgba(255,255,255,.18)'

/**
 * Where a seller is paid, as a card: the default in deep green, a new destination waiting out its hold with
 * a bar that fills as the hold passes, or another destination in white. Display only: the actions are the
 * caller's, and only the last digits the caller passes are shown.
 */
export function DestinationCard({ label, holder, icon, state, tag, hold, actions, sx }: DestinationCardProps) {
  const labelId = useId()
  const isDefault = state === 'default'
  const done = hold && hold.total > 0 ? Math.min(1, Math.max(0, (hold.total - hold.left) / hold.total)) : 0

  return (
    <Box
      component="article"
      aria-labelledby={labelId}
      data-state={state}
      sx={[
        {
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: `${spacing.basePlus}px`,
          minHeight: 170,
          p: `${spacing.lgPlus}px`,
          borderRadius: `${radius.cardLg}px`,
          bgcolor: isDefault ? colors.greenDark : colors.white,
          color: isDefault ? colors.white : colors.textPrimary,
          border: isDefault ? `1px solid ${colors.greenDark}` : `1px solid ${colors.divider}`,
          fontFamily: fontFamilies.body,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: `${spacing.base}px` }}>
        <MaterialSymbol name={icon} size={26} />
        {tag &&
          (isDefault ? (
            <Box
              data-testid="destination-tag"
              sx={{ display: 'inline-flex', alignItems: 'center', height: 24, px: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: ON_GREEN_PILL, fontSize: 12, fontWeight: 700, lineHeight: 1 }}
            >
              {tag}
            </Box>
          ) : (
            tag
          ))}
      </Box>
      <Box>
        <Box
          id={labelId}
          sx={{ fontFamily: textStyles.title.fontFamily, fontSize: 20, fontWeight: 800, lineHeight: 1.2, letterSpacing: '0.02em', overflowWrap: 'anywhere' }}
        >
          {label}
        </Box>
        {holder && (
          <Box sx={{ mt: `${spacing.xs}px`, fontSize: 12.5, fontWeight: 500, lineHeight: 1.3, opacity: isDefault ? 0.9 : 1, color: isDefault ? colors.white : colors.textSecondary }}>
            {holder}
          </Box>
        )}
      </Box>
      {state === 'pending' && hold && (
        <Box>
          <Box
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={hold.total}
            aria-valuenow={Math.max(0, hold.total - hold.left)}
            aria-valuetext={hold.text}
            data-testid="destination-hold"
            sx={{ height: 6, borderRadius: '3px', bgcolor: colors.backgroundSunken, overflow: 'hidden' }}
          >
            <Box data-testid="destination-hold-fill" sx={{ width: `${done * 100}%`, height: '100%', borderRadius: '3px', bgcolor: colors.info }} />
          </Box>
          <Box sx={{ mt: `${spacing.sm}px`, fontSize: 12, fontWeight: 600, lineHeight: 1.3, color: colors.textSecondary }}>{hold.text}</Box>
        </Box>
      )}
      {actions && <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: `${spacing.basePlus}px`, rowGap: `${spacing.sm}px` }}>{actions}</Box>}
    </Box>
  )
}

/**
 * A dashed tile that adds a destination. A button (`onClick`) or a link (`href`). Disabled it stays focusable
 * and is announced as disabled, and its hint says why.
 */
export function AddTile({ title, hint, onClick, href, linkComponent, disabled = false, minHeight = 170 }: AddTileProps) {
  const hintId = useId()
  const Link = linkComponent ?? 'a'
  const asLink = Boolean(href) && !disabled
  const sx = {
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: `${spacing.sm}px`,
    width: '100%',
    minHeight,
    p: `${spacing.lg}px`,
    borderRadius: `${radius.cardLg}px`,
    border: `2px dashed ${colors.border}`,
    bgcolor: 'transparent',
    color: disabled ? colors.disabledText : colors.textPrimary,
    fontFamily: fontFamilies.body,
    textAlign: 'center',
    textDecoration: 'none',
    cursor: disabled ? 'default' : 'pointer',
    '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 },
  } as const
  const content = (
    <>
      <Box component="span" sx={{ display: 'inline-flex', color: disabled ? colors.disabledText : colors.greenDark }}>
        <MaterialSymbol name="add_circle" size={30} />
      </Box>
      <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 15, fontWeight: 800, lineHeight: 1.2 }}>{title}</Box>
      {hint && (
        <Box component="span" id={hintId} sx={{ fontSize: 12, fontWeight: 500, lineHeight: 1.3, color: colors.textSecondary }}>
          {hint}
        </Box>
      )}
    </>
  )
  if (asLink) {
    return (
      <Box component={Link as React.ElementType} href={href} aria-describedby={hint ? hintId : undefined} sx={sx}>
        {content}
      </Box>
    )
  }
  return (
    <Box
      component="button"
      type="button"
      aria-disabled={disabled || undefined}
      aria-describedby={hint ? hintId : undefined}
      onClick={disabled ? undefined : onClick}
      sx={sx}
    >
      {content}
    </Box>
  )
}

export default DestinationCard