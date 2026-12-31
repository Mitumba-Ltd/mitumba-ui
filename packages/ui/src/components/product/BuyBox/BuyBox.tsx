import React from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { BuyBoxProps } from './BuyBox.types'

const { colors, radius, shadows, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const hidden = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } as const

/**
 * The price, delivery and actions block of the product page. Sticky on a laptop; on a phone the price and the primary action are a bottom bar.
 * It presents and calls back: stock and orderability are the app's decisions.
 */
export function BuyBox({ priceLabel, wasPriceLabel, delivery, options, primary, secondary, saved, onToggleSaved, trust, sticky = true, unavailable, labels, look = 'default', priceNote, deliveryRows, ask, barLabel }: BuyBoxProps) {
  const phone = useMediaQuery('(max-width:767.95px)')
  const mp = look === 'marketplace'
  let priceSize: number = phone ? typography.fontSizes.xxl : typography.fontSizes.xxxl
  if (mp) priceSize = 26
  const price = (
    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
      <Box component="span" sx={hidden}>{labels.price}</Box>
      <Box component="span" sx={{ fontFamily: heading, fontWeight: 800, fontSize: priceSize, color: mp ? colors.textPrimary : colors.greenDark }}>{priceLabel}</Box>
      {mp && priceNote ? <Box component="span" sx={{ fontSize: 13, color: colors.textSecondary }}>{priceNote}</Box> : null}
      {wasPriceLabel ? <Box component="s" sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{wasPriceLabel}</Box> : null}
    </Box>
  )
  const primaryButton = (
    <Box
      component="button"
      type="button"
      onClick={primary.onClick}
      disabled={primary.disabled || primary.loading}
      aria-busy={primary.loading || undefined}
      sx={{ flex: 1, minWidth: 0, height: phone ? 48 : 52, px: `${spacing.xl}px`, border: 0, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark, color: colors.surface, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:hover': { bgcolor: colors.green }, '&:disabled': { opacity: 0.5, cursor: primary.loading ? 'progress' : 'not-allowed' }, '&:focus-visible': ring }}
    >
      {primary.label}
    </Box>
  )
  const actions = unavailable ?? (
    <Box sx={{ display: 'flex', gap: `${spacing.base}px` }}>
      {primaryButton}
      {secondary && !phone ? (
        <Box component="button" type="button" onClick={secondary.onClick} sx={{ flex: 1, minWidth: 0, height: 52, px: `${spacing.xl}px`, borderRadius: `${radius.full}px`, border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:focus-visible': ring }}>{secondary.label}</Box>
      ) : null}
    </Box>
  )

  if (mp) {
    const mpButton = (label: string, onClick: () => void, filled: boolean, disabled?: boolean, busy?: boolean) => (
      <Box component="button" type="button" onClick={onClick} disabled={disabled} aria-busy={busy || undefined} sx={{ flex: 1, minWidth: 0, height: 52, px: `${spacing.xl}px`, borderRadius: 26, border: filled ? 0 : `1.5px solid ${colors.greenDark}`, bgcolor: filled ? colors.greenDark : colors.surface, color: filled ? colors.surface : colors.greenDark, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:hover': filled ? { bgcolor: colors.green } : undefined, '&:disabled': { opacity: 0.5, cursor: busy ? 'progress' : 'not-allowed' }, '&:focus-visible': ring }}>{label}</Box>
    )
    const rows = deliveryRows ?? (delivery ? [{ icon: 'local_shipping', title: delivery.title, detail: delivery.detail } as NonNullable<BuyBoxProps['deliveryRows']>[number]] : [])
    return (
      <>
        <Box component="section" sx={{ position: sticky && !phone ? 'sticky' : 'static', top: sticky && !phone ? 96 : undefined, boxSizing: 'border-box', display: 'grid', gap: '14px', p: `${spacing.lg}px`, borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
          {price}
          {rows.length > 0 ? (
            <Box sx={{ display: 'grid', gap: '10px', fontSize: typography.fontSizes.base }}>
              {rows.map((r) => (
                <Box key={r.title} sx={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <MaterialSymbol name={r.icon} size={22} color={colors.greenDark} />
                  <Box sx={{ flex: 1, minWidth: 0 }}><Box sx={{ fontWeight: 700 }}>{r.title}</Box><Box sx={{ color: colors.textSecondary }}>{r.detail}</Box></Box>
                  {r.actionLabel ? <Box component="button" type="button" onClick={r.onAction} sx={{ p: 0, minHeight: 24, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: 13, color: colors.greenDark, '&:focus-visible': ring }}>{r.actionLabel}</Box> : null}
                </Box>
              ))}
            </Box>
          ) : null}
          {options}
          {unavailable ?? (
            <Box sx={{ display: 'grid', gap: `${spacing.base}px` }}>
              <Box sx={{ display: 'flex', gap: `${spacing.base}px` }}>
                {mpButton(primary.label, primary.onClick, true, primary.disabled || primary.loading, primary.loading)}
                {secondary ? mpButton(secondary.label, secondary.onClick, false) : null}
              </Box>
              {ask ? (
                <Box component="button" type="button" onClick={ask.onClick} sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: `${spacing.md}px`, height: 48, border: 0, borderRadius: 24, bgcolor: colors.background, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.textPrimary, '&:focus-visible': ring }}>
                  <MaterialSymbol name={ask.icon ?? 'chat_bubble_outline'} size={20} />{ask.label}
                </Box>
              ) : null}
            </Box>
          )}
          {trust && trust.length > 0 ? (
            <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.md}px`, fontSize: 13, color: colors.textSecondary }}>
              {trust.map((tr) => <Box component="li" key={tr.text} sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px` }}><MaterialSymbol name={tr.icon} size={18} color={colors.greenDark} />{tr.text}</Box>)}
            </Box>
          ) : null}
        </Box>
        {phone && !unavailable ? (
          <Box data-testid="buy-box-bar" sx={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: tokens.zIndex.sticky, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: '12px', p: '10px 16px', bgcolor: colors.surface, boxShadow: shadows.elevated, borderTop: `1px solid ${colors.divider}` }}>
            {onToggleSaved ? (
              <Box component="button" type="button" aria-pressed={saved} aria-label={saved ? labels.saved : labels.save} onClick={onToggleSaved} sx={{ width: 52, height: 52, flex: 'none', display: 'grid', placeItems: 'center', p: 0, border: `1.5px solid ${colors.border}`, borderRadius: '50%', bgcolor: colors.surface, cursor: 'pointer', color: saved ? colors.error : colors.textPrimary, '&:focus-visible': ring }}><MaterialSymbol name="favorite" size={22} filled={saved} /></Box>
            ) : null}
            <Box component="button" type="button" onClick={primary.onClick} disabled={primary.disabled || primary.loading} aria-busy={primary.loading || undefined} sx={{ flex: 1, minWidth: 0, height: 52, px: `${spacing.xl}px`, border: 0, borderRadius: 26, bgcolor: colors.greenDark, color: colors.surface, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:disabled': { opacity: 0.5 }, '&:focus-visible': ring }}>{barLabel ?? primary.label}</Box>
          </Box>
        ) : null}
      </>
    )
  }

  if (phone) {
    return (
      <Box data-testid="buy-box-bar" sx={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: tokens.zIndex.sticky, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.base}px ${spacing.lg}px`, bgcolor: colors.surface, boxShadow: shadows.elevated, borderTop: `1px solid ${colors.divider}` }}>
        {onToggleSaved ? (
          <Box component="button" type="button" aria-pressed={saved} aria-label={saved ? labels.saved : labels.save} onClick={onToggleSaved} sx={{ width: 48, height: 48, flex: 'none', display: 'grid', placeItems: 'center', p: 0, border: `1px solid ${colors.border}`, borderRadius: '50%', bgcolor: colors.surface, cursor: 'pointer', color: saved ? colors.error : colors.textPrimary, '&:focus-visible': ring }}><MaterialSymbol name="favorite" size={22} filled={saved} /></Box>
        ) : null}
        <Box sx={{ minWidth: 0 }}>{price}</Box>
        {unavailable ? <Box sx={{ flex: 1 }}>{unavailable}</Box> : primaryButton}
      </Box>
    )
  }
  return (
    <Box component="section" sx={{ position: sticky ? 'sticky' : 'static', top: sticky ? 96 : undefined, boxSizing: 'border-box', display: 'grid', gap: `${spacing.base}px`, p: `${spacing.xl}px`, borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, boxShadow: shadows.card, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      {price}
      {delivery ? (
        <Box sx={{ display: 'flex', gap: `${spacing.base}px`, alignItems: 'flex-start', p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.greenLight }}>
          <MaterialSymbol name="local_shipping" size={22} color={colors.greenDark} />
          <Box sx={{ flex: 1, minWidth: 0, fontSize: typography.fontSizes.base }}>
            <Box sx={{ fontWeight: 700 }}>{delivery.title}</Box>
            <Box sx={{ color: colors.textSecondary }}>{delivery.detail}</Box>
          </Box>
          {delivery.costLabel ? <Box sx={{ fontWeight: 700, fontSize: typography.fontSizes.base }}>{delivery.costLabel}</Box> : null}
        </Box>
      ) : null}
      {options}
      {actions}
      {onToggleSaved ? (
        <Box component="button" type="button" aria-pressed={saved} onClick={onToggleSaved} sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: `${spacing.md}px`, minHeight: 44, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.textPrimary, '&:focus-visible': ring }}>
          <MaterialSymbol name="favorite" size={20} filled={saved} color={saved ? colors.error : undefined} />{saved ? labels.saved : labels.save}
        </Box>
      ) : null}
      {trust && trust.length > 0 ? (
        <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.md}px`, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>
          {trust.map((t) => <Box component="li" key={t.text} sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px` }}><MaterialSymbol name={t.icon} size={18} color={colors.greenDark} />{t.text}</Box>)}
        </Box>
      ) : null}
    </Box>
  )
}
