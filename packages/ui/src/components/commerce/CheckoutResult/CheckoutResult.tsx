/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { CheckoutResultAction, CheckoutResultProps } from './CheckoutResult.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

const KIND = {
  paid: { icon: 'check_circle', bg: colors.successLight, fg: colors.greenDark },
  invoice: { icon: 'receipt_long', bg: colors.greenLight, fg: colors.greenDark },
  expired: { icon: 'schedule', bg: colors.warningLight, fg: colors.warningDark },
  cancelled: { icon: 'cancel', bg: colors.errorLight, fg: colors.errorDark },
} as const

function Action({ action, filled, linkComponent }: { action: CheckoutResultAction; filled: boolean; linkComponent?: React.ElementType }) {
  const Link = (linkComponent ?? 'a') as React.ElementType
  const sx = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', minHeight: 48, px: `${spacing.xxl}px`, borderRadius: `${radius.full}px`, cursor: 'pointer', textDecoration: 'none', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, ...(filled ? { border: 0, bgcolor: colors.greenDark, color: colors.surface } : { border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark }), '&:focus-visible': ring } as const
  return action.href ? <Box component={Link} href={action.href} onClick={action.onClick} sx={sx}>{action.label}</Box> : <Box component="button" type="button" onClick={action.onClick} sx={sx}>{action.label}</Box>
}

/** The result page of a checkout: a large status mark, a title, the amount, the per-shop order numbers, the next step and the actions. */
export function CheckoutResult({ kind, title, text, amountLabel, orders, nextStep, primary, secondary, expiredAtLabel, ordersLabel, linkComponent }: CheckoutResultProps) {
  const Link = (linkComponent ?? 'a') as React.ElementType
  const tone = KIND[kind]
  return (
    <Box role="status" data-kind={kind} sx={{ boxSizing: 'border-box', mx: 'auto', maxWidth: 560, display: 'grid', justifyItems: 'center', gap: `${spacing.base}px`, p: { xs: `${spacing.xl}px`, md: `${spacing.xxxl}px` }, textAlign: 'center', borderRadius: `${radius.xl}px`, bgcolor: kind === 'paid' ? colors.successLight : colors.surface, border: `1px solid ${colors.divider}`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box aria-hidden sx={{ width: 72, height: 72, display: 'grid', placeItems: 'center', borderRadius: '50%', bgcolor: tone.bg, color: tone.fg }}><MaterialSymbol name={tone.icon} size={40} filled /></Box>
      <Box component="h1" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xxxl, lineHeight: 1.2 }}>{title}</Box>
      {amountLabel ? <Box sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl, color: tone.fg }}>{amountLabel}</Box> : null}
      {text ? <Box sx={{ fontSize: typography.fontSizes.md, color: colors.textSecondary }}>{text}</Box> : null}
      {kind === 'expired' && expiredAtLabel ? <Box sx={{ fontSize: typography.fontSizes.base, fontWeight: 700, color: colors.warningDark }}>{expiredAtLabel}</Box> : null}
      {orders && orders.length > 0 ? (
        <Box component="section" aria-label={ordersLabel} sx={{ width: '100%', textAlign: 'start' }}>
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.md}px` }}>
            {orders.map((o) => (
              <Box component="li" key={o.orderNumber}>
                <Box component={Link} href={o.href} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: `${spacing.base}px`, minHeight: 56, px: `${spacing.lg}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.surface, border: `1px solid ${colors.divider}`, color: 'inherit', textDecoration: 'none', '&:focus-visible': ring }}>
                  <span>{o.shopName}</span><Box component="span" sx={{ fontFamily: heading, fontWeight: 700 }}>{o.orderNumber}</Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      ) : null}
      {nextStep ? <Box sx={{ width: '100%', textAlign: 'start' }}>{nextStep}</Box> : null}
      {primary || secondary ? (
        <Box sx={{ display: 'flex', gap: `${spacing.md}px`, flexWrap: 'wrap', justifyContent: 'center', mt: `${spacing.md}px` }}>
          {primary ? <Action action={primary} filled linkComponent={linkComponent} /> : null}
          {secondary ? <Action action={secondary} filled={false} linkComponent={linkComponent} /> : null}
        </Box>
      ) : null}
    </Box>
  )
}
