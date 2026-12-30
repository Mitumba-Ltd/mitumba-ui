import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { PickupPoint, PickupPointListProps } from './PickupPointList.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

function Details({ point, labels, mapHref }: { point: PickupPoint; labels: PickupPointListProps['labels']; mapHref?: (p: PickupPoint) => string }) {
  return (
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
        <Box component="span" sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.basePlus }}>{point.name}</Box>
        {point.open !== undefined ? <Box component="span" sx={{ px: `${spacing.md}px`, borderRadius: `${radius.full}px`, bgcolor: point.open ? colors.successLight : colors.background, color: point.open ? colors.success : colors.textSecondary, fontSize: typography.fontSizes.sm, fontWeight: 700 }}>{point.open ? labels.openNow : labels.closed}</Box> : null}
      </Box>
      <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{point.address}</Box>
      {point.hoursLabel ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{point.hoursLabel}</Box> : null}
      {point.partnerLabel || point.feeLabel ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{[point.partnerLabel, point.feeLabel].filter(Boolean).join(' · ')}</Box> : null}
      {mapHref ? <Box component="a" href={mapHref(point)} aria-label={`${labels.map}: ${point.name}`} sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, '&:focus-visible': ring }}>{labels.map}</Box> : null}
    </Box>
  )
}

/**
 * Places to collect or hand over a parcel, with distance, opening hours and a choose action. With `onSelect` the list is a `radiogroup`;
 * without it, a plain list. Distances and hours are strings from the app.
 */
export function PickupPointList({ points, selectedId, onSelect, mapHref, emptyState, loading, label, labels }: PickupPointListProps) {
  if (loading) {
    return (
      <Box aria-hidden data-testid="pickup-skeleton">
        {[0, 1, 2].map((i) => <Box key={i} sx={{ height: 88, mb: `${spacing.md}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.backgroundSunken }} />)}
      </Box>
    )
  }
  if (points.length === 0) return emptyState ? <Box>{emptyState}</Box> : null
  const selectable = Boolean(onSelect)
  const rowSx = (on: boolean) => ({ display: 'flex', alignItems: 'flex-start', gap: `${spacing.base}px`, boxSizing: 'border-box', p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `${on ? 2 : 1}px solid ${on ? colors.greenDark : colors.divider}`, bgcolor: on ? colors.greenLight : colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }) as const
  return (
    <Box component="ul" role={selectable ? 'radiogroup' : undefined} aria-label={label} sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.md}px` }}>
      {points.map((point) => {
        const on = point.id === selectedId
        const distance = point.distanceLabel ? <Box component="span" sx={{ flex: 'none', fontSize: typography.fontSizes.base, fontWeight: 700 }}>{point.distanceLabel}</Box> : null
        return (
          <Box component="li" key={point.id} role={selectable ? 'none' : undefined}>
            {selectable ? (
              <Box sx={rowSx(on)}>
                <Box component="button" type="button" role="radio" aria-checked={on} aria-label={`${point.name}, ${point.address}`} onClick={() => onSelect?.(point.id)} sx={{ flex: 'none', width: 44, height: 44, m: '-10px', display: 'grid', placeItems: 'center', p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', '&:focus-visible': ring }}>
                  <Box component="span" aria-hidden sx={{ width: 22, height: 22, boxSizing: 'border-box', display: 'grid', placeItems: 'center', borderRadius: '50%', border: `2px solid ${on ? colors.greenDark : colors.border}` }}>{on ? <Box component="span" sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: colors.greenDark }} /> : null}</Box>
                </Box>
                <Details point={point} labels={labels} mapHref={mapHref} />
                {distance}
                {on ? <Box component="span" sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', gap: `${spacing.xs}px`, fontSize: typography.fontSizes.sm, fontWeight: 700, color: colors.greenDark }}><MaterialSymbol name="check" size={16} />{labels.selected}</Box> : <Box component="span" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{labels.select}</Box>}
              </Box>
            ) : (
              <Box sx={rowSx(false)}>
                <MaterialSymbol name="location_on" size={22} color={colors.greenDark} />
                <Details point={point} labels={labels} mapHref={mapHref} />
                {distance}
              </Box>
            )}
          </Box>
        )
      })}
    </Box>
  )
}
