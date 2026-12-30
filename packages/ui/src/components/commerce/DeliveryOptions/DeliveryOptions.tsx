import React, { useId, useState } from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { PickupPointList } from '../../browse/PickupPointList'
import type { DeliveryOptionListProps, DeliveryShop, SummaryRailProps } from './DeliveryOptions.types'

const { colors, radius, shadows, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

function Shop({ shop, onSelect, placesLabel }: { shop: DeliveryShop; onSelect: DeliveryOptionListProps['onSelect']; placesLabel: string }) {
  const chosen = shop.options.find((o) => o.id === shop.selectedId)
  return (
    <Box component="fieldset" sx={{ m: 0, p: `${spacing.lg}px`, minWidth: 0, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface }}>
      <Box component="legend" sx={{ px: `${spacing.xs}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{shop.name} <Box component="span" sx={{ fontWeight: 400, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>· {shop.itemsLabel}</Box></Box>
      <Box sx={{ display: 'grid', gap: `${spacing.md}px` }}>
        {shop.options.map((o) => {
          const on = o.id === shop.selectedId
          return (
            <Box key={o.id} component="label" sx={{ display: 'flex', alignItems: 'flex-start', gap: `${spacing.base}px`, p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `${on ? 2 : 1}px solid ${on ? colors.greenDark : colors.divider}`, bgcolor: on ? colors.greenLight : colors.surface, cursor: 'pointer', '&:has(input:focus-visible)': ring }}>
              <Box component="input" type="radio" name={`delivery-${shop.id}`} checked={on} onChange={() => onSelect(shop.id, o.id)} sx={{ width: 20, height: 20, m: '2px 0 0', accentColor: colors.greenDark }} />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ fontWeight: 700, fontSize: typography.fontSizes.base }}>{o.title}</Box>
                <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{o.detail}</Box>
              </Box>
              <Box sx={{ fontWeight: 700, fontSize: typography.fontSizes.base }}>{o.feeLabel}</Box>
            </Box>
          )
        })}
      </Box>
      {chosen?.places && chosen.places.length > 0 ? (
        <Box sx={{ mt: `${spacing.base}px` }}>
          <PickupPointList points={chosen.places} selectedId={shop.selectedPlaceId} onSelect={(placeId) => onSelect(shop.id, chosen.id, placeId)} label={placesLabel} labels={{ select: 'Choose', selected: 'Chosen', openNow: 'Open now', closed: 'Closed', map: 'Map' }} />
        </Box>
      ) : null}
    </Box>
  )
}

/** The delivery choice in checkout: one card per shop parcel with its options, fee and date, and the places to collect from for the chosen option. */
export function DeliveryOptionList({ shops, onSelect, loading, error, labels }: DeliveryOptionListProps) {
  if (loading) return <Box aria-hidden data-testid="delivery-skeleton">{[0, 1].map((i) => <Box key={i} sx={{ height: 160, mb: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.backgroundSunken }} />)}</Box>
  if (error) {
    return (
      <Box role="alert" sx={{ p: `${spacing.lg}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.errorLight, color: colors.errorDark, fontSize: typography.fontSizes.base }}>
        {error.message}
        <Box component="button" type="button" onClick={error.onRetry} sx={{ display: 'block', minHeight: 44, mt: `${spacing.md}px`, p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontWeight: 700, color: colors.greenDark, '&:focus-visible': ring }}>{labels.retry}</Box>
      </Box>
    )
  }
  return <Box sx={{ display: 'grid', gap: `${spacing.base}px`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>{shops.map((s) => <Shop key={s.id} shop={s} onSelect={onSelect} placesLabel={labels.places} />)}</Box>
}

/** The sticky order summary beside the steps; on a phone, a total bar that opens the rows in a sheet. The total is announced politely when it changes. */
export function SummaryRail({ title, rows, total, action, note, phoneBar, labels }: SummaryRailProps) {
  const phoneQuery = useMediaQuery('(max-width:767.95px)')
  const bar = phoneBar ?? phoneQuery
  const [open, setOpen] = useState(false)
  const id = useId()
  const lines = (
    <Box component="dl" sx={{ m: 0, display: 'grid', gap: `${spacing.md}px` }}>
      {rows.map((r) => (
        <Box key={r.label} sx={{ display: 'flex', justifyContent: 'space-between', gap: `${spacing.base}px`, fontSize: typography.fontSizes.base, fontWeight: r.emphasis ? 700 : 400 }}>
          <Box component="dt" sx={{ color: r.emphasis ? colors.textPrimary : colors.textSecondary }}>{r.label}</Box>
          <Box component="dd" sx={{ m: 0 }}>{r.value}</Box>
        </Box>
      ))}
    </Box>
  )
  const totalRow = (
    <Box role="status" aria-live="polite" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: `${spacing.base}px`, fontFamily: heading, fontWeight: 800 }}>
      <span>{total.label}</span><Box component="span" sx={{ fontSize: typography.fontSizes.xl }}>{total.value}</Box>
    </Box>
  )
  if (bar) {
    return (
      <Box data-testid="summary-bar" sx={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: tokens.zIndex.sticky, boxSizing: 'border-box', p: `${spacing.base}px ${spacing.lg}px`, bgcolor: colors.surface, boxShadow: shadows.elevated, borderTop: `1px solid ${colors.divider}`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
        {open ? <Box id={id} sx={{ pb: `${spacing.base}px` }}>{lines}</Box> : null}
        <Box component="button" type="button" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)} sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.xs}px`, minHeight: 44, p: 0, mb: `${spacing.xs}px`, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, '&:focus-visible': ring }}>
          {open ? (labels?.hideDetails ?? title) : (labels?.showDetails ?? title)}<MaterialSymbol name={open ? 'expand_more' : 'expand_less'} size={20} />
        </Box>
        {totalRow}
        <Box sx={{ mt: `${spacing.md}px` }}>{action}</Box>
      </Box>
    )
  }
  return (
    <Box component="aside" aria-label={title} sx={{ position: 'sticky', top: 96, boxSizing: 'border-box', display: 'grid', gap: `${spacing.base}px`, p: `${spacing.xl}px`, borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg }}>{title}</Box>
      {lines}
      <Box sx={{ borderTop: `1px solid ${colors.divider}`, pt: `${spacing.base}px` }}>{totalRow}</Box>
      {action}
      {note ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{note}</Box> : null}
    </Box>
  )
}
