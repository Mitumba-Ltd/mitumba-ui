import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ParcelTrackProps } from './ParcelTrack.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies

/** Parcel tracking: the route from origin to destination with the current position, the courier and number, the history of events and where to collect. */
export function ParcelTrack({ from, to, courierLabel, parcelNumber, etaLabel, events, collect, stale, labels }: ParcelTrackProps) {
  const done = events.filter((e) => e.done).length
  const progress = events.length === 0 ? 0 : Math.min(100, Math.round((done / events.length) * 100))
  return (
    <Box component="section" sx={{ display: 'grid', gap: `${spacing.lg}px`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box sx={{ p: `${spacing.lg}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>
          <Box component="span"><Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.sm, fontWeight: 400, color: colors.textSecondary }}>{labels.from}</Box>{from}</Box>
          <Box aria-hidden data-testid="route" sx={{ flex: 1, position: 'relative', height: 4, borderRadius: `${radius.full}px`, bgcolor: colors.divider }}>
            <Box sx={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${progress}%`, borderRadius: `${radius.full}px`, bgcolor: colors.green }} />
            <Box sx={{ position: 'absolute', left: `${progress}%`, top: '50%', width: 16, height: 16, transform: 'translate(-50%, -50%)', borderRadius: '50%', bgcolor: colors.greenDark, border: `3px solid ${colors.surface}` }} />
          </Box>
          <Box component="span" sx={{ textAlign: 'end' }}><Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.sm, fontWeight: 400, color: colors.textSecondary }}>{labels.to}</Box>{to}</Box>
        </Box>
        {courierLabel || parcelNumber ? <Box sx={{ mt: `${spacing.base}px`, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{[courierLabel, parcelNumber].filter(Boolean).join(' · ')}</Box> : null}
        {etaLabel ? <Box sx={{ mt: `${spacing.xs}px`, fontSize: typography.fontSizes.base }}><b>{labels.eta}</b> {etaLabel}</Box> : null}
        {stale ? <Box role="status" sx={{ mt: `${spacing.md}px`, fontSize: typography.fontSizes.base, color: colors.warningDark }}>{labels.stale} {stale.atLabel}</Box> : null}
      </Box>
      {collect ? (
        <Box component="section" aria-label={labels.collect} sx={{ p: `${spacing.lg}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.greenLight }}>
          <Box component="h3" sx={{ m: 0, display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}><MaterialSymbol name="location_on" size={20} color={colors.greenDark} />{labels.collect}</Box>
          <Box sx={{ mt: `${spacing.md}px`, fontWeight: 700 }}>{collect.placeName}</Box>
          <Box sx={{ color: colors.textSecondary }}>{collect.address}</Box>
          {collect.hoursLabel ? <Box sx={{ color: colors.textSecondary }}>{collect.hoursLabel}</Box> : null}
          {collect.code ? <Box sx={{ mt: `${spacing.base}px` }}><Box component="span" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{labels.code} </Box><Box component="span" data-testid="collect-code" sx={{ userSelect: 'all', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl, letterSpacing: '0.12em' }}>{collect.code}</Box></Box> : null}
        </Box>
      ) : null}
      <Box component="section" aria-label={labels.history}>
        <Box component="h3" sx={{ m: 0, mb: `${spacing.base}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{labels.history}</Box>
        {events.length === 0 ? <Box role="status" sx={{ color: colors.textSecondary, fontSize: typography.fontSizes.base }}>{labels.noEvents}</Box> : (
          <Box component="ol" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.base}px` }}>
            {[...events].reverse().map((e) => (
              <Box component="li" key={e.id} aria-current={e.current ? 'step' : undefined} sx={{ display: 'flex', gap: `${spacing.base}px`, alignItems: 'flex-start', opacity: e.done || e.current ? 1 : 0.55 }}>
                <Box aria-hidden sx={{ flex: 'none', width: 20, height: 20, mt: '2px', display: 'grid', placeItems: 'center', borderRadius: '50%', bgcolor: e.done || e.current ? colors.greenDark : colors.divider, color: colors.surface }}>{e.done ? <MaterialSymbol name="check" size={14} /> : null}</Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ fontWeight: e.current ? 800 : 600, fontSize: typography.fontSizes.base }}>{e.label}</Box>
                  <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{[e.place, e.atLabel].filter(Boolean).join(' · ')}</Box>
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  )
}
