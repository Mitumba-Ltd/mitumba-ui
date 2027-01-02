/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { BaleBuyAction, BaleBuyBoxCheckoutProps, BaleBuyBoxProps, BaleBuyBoxStackedProps, BaleBuyBoxTwoWaysProps, BaleCardProps } from './Bale.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/** A bale in a grid or shelf: cover, grade as text with a dot, origin, weight, price per bale and per kg, pieces, the wholesaler with its trust score and a stock line. One link. */
export function BaleCard({ title, imageUrl, grade, originLabel, weightLabel, priceLabel, pricePerKgLabel, piecesLabel, wholesaler, stockLabel, soldOut, saved, onToggleSaved, href, linkComponent, skeleton, labels, appearance = 'default', priceUnit, minOrderLabel, imageHeight = 168, compact = false }: BaleCardProps) {
  const Link = (linkComponent ?? 'a') as React.ElementType
  const mp = appearance === 'marketplace'
  // The marketplace card, and its compact form on a wholesaler's own page: plain dimensions from the chosen designs.
  const mpLook = compact ? { pad: '12px', title: 14, line: 'normal', price: 16 } : { pad: '14px', title: 15, line: 1.25, price: 18 }
  if (skeleton) return <Box aria-hidden data-testid="bale-skeleton" sx={{ borderRadius: `${radius.lg}px`, border: `1px solid ${colors.divider}`, overflow: 'hidden' }}><Box sx={{ aspectRatio: '4 / 3', bgcolor: colors.backgroundSunken }} /><Box sx={{ p: `${spacing.base}px` }}>{[70, 40, 55].map((w) => <Box key={w} sx={{ height: 14, mb: `${spacing.md}px`, width: `${w}%`, borderRadius: `${radius.sm}px`, bgcolor: colors.backgroundSunken }} />)}</Box></Box>
  return (
    <Box component="article" aria-label={title} sx={{ position: 'relative', overflow: 'hidden', borderRadius: mp ? '16px' : `${radius.lg}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, opacity: soldOut ? 0.7 : 1, fontFamily: typography.fontFamilies.body, color: colors.textPrimary, '&:hover': { borderColor: colors.greenDark } }}>
      <Box sx={{ position: 'relative', ...(mp ? { height: imageHeight } : { aspectRatio: '4 / 3' }), bgcolor: colors.earthLight, ...(imageUrl ? { backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}) }}>
        {mp && grade ? (
          <Box sx={{ position: 'absolute', top: 10, left: 10, display: 'inline-flex', alignItems: 'center', height: 24, px: '10px', borderRadius: '12px', bgcolor: grade.color, color: colors.white, fontFamily: heading, fontSize: 12, fontWeight: 800 }}>{grade.label}</Box>
        ) : null}
        {mp || !grade ? null : (
        <Box sx={{ display: 'inline-flex', position: 'absolute', left: spacing.md, bottom: spacing.md, alignItems: 'center', gap: `${spacing.sm}px`, px: `${spacing.md}px`, py: `${spacing.xxs}px`, borderRadius: `${radius.full}px`, bgcolor: colors.surface, fontSize: typography.fontSizes.sm, fontWeight: 700 }}>
          <Box component="span" aria-hidden data-testid="grade-dot" sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: grade.color }} />{grade.label}
        </Box>
        )}
      </Box>
      <Box sx={{ p: mp ? mpLook.pad : `${spacing.base}px` }}>
        <Box component={Link} href={href} sx={{ display: 'block', color: 'inherit', textDecoration: 'none', fontFamily: heading, fontWeight: 800, fontSize: mp ? mpLook.title : typography.fontSizes.basePlus, lineHeight: mp ? mpLook.line : undefined, '&::after': { content: '""', position: 'absolute', inset: 0 }, '&:focus-visible': { ...ring, outlineOffset: '-2px' } }}>{title}</Box>
        <Box sx={{ mt: `${spacing.xs}px`, fontSize: mp ? 12 : typography.fontSizes.base, color: colors.textSecondary }}>{(mp ? [piecesLabel] : [originLabel, weightLabel, piecesLabel]).filter(Boolean).join(' · ')}</Box>
        <Box sx={{ mt: `${spacing.xs}px`, display: 'flex', alignItems: 'baseline', gap: `${spacing.md}px` }}><Box component="span" sx={{ fontFamily: heading, fontWeight: 800, fontSize: mp ? mpLook.price : typography.fontSizes.lg, color: mp ? colors.successDark : undefined }}>{priceLabel}{mp && priceUnit ? <Box component="span" sx={{ fontFamily: typography.fontFamilies.body, fontWeight: 600, fontSize: 12, color: colors.textSecondary }}>{` ${priceUnit}`}</Box> : null}</Box>{pricePerKgLabel && !mp ? <Box component="span" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{pricePerKgLabel}</Box> : null}</Box>
        {mp && (pricePerKgLabel || minOrderLabel) ? <Box sx={{ fontSize: 12, color: colors.textSecondary }}>{[pricePerKgLabel, minOrderLabel].filter(Boolean).join(' · ')}</Box> : null}
        {wholesaler ? <Box sx={{ mt: mp ? '4px' : `${spacing.md}px`, display: 'flex', justifyContent: mp ? 'flex-start' : 'space-between', alignItems: 'center', gap: mp ? '6px' : `${spacing.md}px`, fontSize: mp ? 12 : typography.fontSizes.smPlus, fontWeight: mp ? 600 : undefined, color: colors.textSecondary }}>
          {wholesaler.href ? <Box component={Link} href={wholesaler.href} sx={{ position: 'relative', zIndex: 1, color: 'inherit', '&:focus-visible': ring }}>{wholesaler.name}</Box> : <span>{wholesaler.name}</span>}
          {mp && wholesaler.verified ? <Box component="span" role="img" aria-label="Verified" sx={{ display: 'inline-flex', color: colors.greenDark, }}><MaterialSymbol name="verified" size={15} filled /></Box> : null}
          {wholesaler.trustLabel ? <span>{mp ? `· ${wholesaler.trustLabel}` : wholesaler.trustLabel}</span> : null}
        </Box> : null}
        {stockLabel ? <Box sx={{ mt: `${spacing.xs}px`, fontSize: typography.fontSizes.smPlus, fontWeight: 700, color: soldOut ? colors.errorDark : colors.warningDark }}>{stockLabel}</Box> : null}
      </Box>
      {onToggleSaved ? <Box component="button" type="button" aria-pressed={saved} aria-label={`${saved ? labels?.saved ?? 'Saved' : labels?.save ?? 'Save'}: ${title}`} onClick={onToggleSaved} sx={{ position: 'absolute', top: spacing.md, right: spacing.md, zIndex: 2, width: 44, height: 44, display: 'grid', placeItems: 'center', p: 0, border: 0, borderRadius: '50%', bgcolor: colors.surface, cursor: 'pointer', color: saved ? colors.error : colors.textPrimary, '&:focus-visible': ring }}><MaterialSymbol name="favorite" size={22} filled={saved} /></Box> : null}
    </Box>
  )
}

/** The buy box of a bale: price per bale and per kg, how many are left, quantity, pickup or freight with its cost, and two paths: Order and pay into escrow, or Ask for a price. */
function Stacked({ priceLabel, pricePerKgLabel, options, leftLabel, soldOut, quantity, handover, totalRows, buyNow, addToCart, ask, escrowNote, labels }: BaleBuyBoxStackedProps) {
  const btn = (filled: boolean) => ({ boxSizing: 'border-box', minHeight: 52, px: `${spacing.xl}px`, borderRadius: `${radius.full}px`, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:disabled': { opacity: 0.5, cursor: 'not-allowed' }, '&:focus-visible': ring, ...(filled ? { border: 0, bgcolor: colors.greenDark, color: colors.surface } : { border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark }) }) as const
  const step = { width: 44, height: 44, display: 'grid', placeItems: 'center', p: 0, borderRadius: '50%', border: `1px solid ${colors.border}`, bgcolor: colors.surface, cursor: 'pointer', '&:disabled': { opacity: 0.4, cursor: 'default' }, '&:focus-visible': ring } as const
  return (
    <Box component="section" sx={{ boxSizing: 'border-box', display: 'grid', gap: `${spacing.base}px`, p: `${spacing.xl}px`, borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: `${spacing.md}px`, flexWrap: 'wrap' }}><Box component="span" sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xxxl, color: colors.greenDark }}>{priceLabel}</Box>{pricePerKgLabel ? <Box component="span" sx={{ color: colors.textSecondary }}>{pricePerKgLabel}</Box> : null}</Box>
      {leftLabel ? <Box sx={{ fontWeight: 700, color: soldOut ? colors.errorDark : colors.warningDark }}>{leftLabel}</Box> : null}
      {options}
      {soldOut ? null : (
        <>
          <Box role="group" aria-label={labels.quantity} sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px` }}>
            <Box component="span" sx={{ fontWeight: 700 }}>{labels.quantity}</Box>
            <Box component="button" type="button" aria-label={labels.decrease} disabled={quantity.value <= 1} onClick={() => quantity.onChange(quantity.value - 1)} sx={step}><MaterialSymbol name="remove" size={20} /></Box>
            <Box component="output" aria-live="polite" sx={{ minWidth: 28, textAlign: 'center', fontWeight: 800 }}>{quantity.value}</Box>
            <Box component="button" type="button" aria-label={labels.increase} disabled={quantity.value >= quantity.max} onClick={() => quantity.onChange(quantity.value + 1)} sx={step}><MaterialSymbol name="add" size={20} /></Box>
          </Box>
          <Box component="fieldset" sx={{ m: 0, p: 0, border: 0, display: 'grid', gap: `${spacing.md}px` }}>
            <Box component="legend" sx={{ p: 0, mb: `${spacing.xs}px`, fontWeight: 700 }}>{labels.handover}</Box>
            {handover.options.map((o) => {
              const on = o.value === handover.value
              return (
                <Box key={o.value} component="label" sx={{ display: 'flex', alignItems: 'flex-start', gap: `${spacing.base}px`, p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `${on ? 2 : 1}px solid ${on ? colors.greenDark : colors.divider}`, bgcolor: on ? colors.greenLight : colors.surface, cursor: 'pointer', '&:focus-within': ring }}>
                  <Box component="input" type="radio" name="bale-handover" checked={on} onChange={() => handover.onChange(o.value)} sx={{ width: 20, height: 20, m: '2px 0 0', accentColor: colors.greenDark }} />
                  <Box sx={{ flex: 1 }}><Box sx={{ fontWeight: 700 }}>{o.label}</Box>{o.detail ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{o.detail}</Box> : null}</Box>
                  {o.costLabel ? <Box sx={{ fontWeight: 700 }}>{o.costLabel}</Box> : null}
                </Box>
              )
            })}
          </Box>
          {totalRows && totalRows.length > 0 ? <Box component="dl" sx={{ m: 0, display: 'grid', gap: `${spacing.xs}px` }}>{totalRows.map((r) => <Box key={r.label} sx={{ display: 'flex', justifyContent: 'space-between' }}><Box component="dt" sx={{ color: colors.textSecondary }}>{r.label}</Box><Box component="dd" sx={{ m: 0, fontWeight: 700 }}>{r.value}</Box></Box>)}</Box> : null}
          <Box component="button" type="button" disabled={buyNow.disabled || buyNow.loading} aria-busy={buyNow.loading || undefined} onClick={buyNow.onClick} sx={btn(true)}>{buyNow.label}</Box>
          {addToCart ? <Box component="button" type="button" onClick={addToCart.onClick} sx={btn(false)}>{addToCart.label}</Box> : null}
        </>
      )}
      <Box component="button" type="button" onClick={ask.onClick} sx={btn(false)}>{ask.label}</Box>
      {escrowNote ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{escrowNote}</Box> : null}
    </Box>
  )
}

const { shadows } = tokens
const { body } = typography.fontFamilies
const panel = { bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px`, boxSizing: 'border-box' } as const

function ActionButton({ action, ghost, height, fs }: { action: BaleBuyAction; ghost?: boolean; height: number | Record<string, number>; fs?: number }) {
  const sx = {
    display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height, boxSizing: 'border-box', borderRadius: '22px', cursor: 'pointer', textDecoration: 'none',
    fontFamily: heading, fontWeight: 700, fontSize: fs ?? typography.fontSizes.basePlus, whiteSpace: 'nowrap', '&:focus-visible': ring,
    '&:disabled, &[aria-disabled="true"]': { opacity: 0.5, cursor: 'default' },
    ...(ghost ? { bgcolor: colors.surface, color: colors.greenDark, border: `1.5px solid ${colors.greenDark}` } : { bgcolor: colors.greenDark, color: colors.surface, border: 0 }),
  } as const
  const busy = action.loading || undefined
  if (action.href && !action.disabled) return <Box component="a" href={action.href} onClick={action.onClick} aria-busy={busy} sx={sx}>{action.label}</Box>
  return <Box component="button" type="button" onClick={action.onClick} disabled={action.disabled || action.loading} aria-busy={busy} sx={sx}>{action.label}</Box>
}

function TwoWays({ title, buyNow, ask, soldOut, soldOutLabel }: BaleBuyBoxTwoWaysProps) {
  const order = soldOut ? { ...buyNow.action, label: soldOutLabel ?? buyNow.action.label, disabled: true } : buyNow.action
  return (
    <Box component="section" aria-label={title} sx={{ ...panel, p: { xs: '16px 20px', md: '20px' }, fontFamily: body, color: colors.textPrimary }}>
      <Box component="h2" sx={{ display: { xs: 'none', md: 'block' }, m: 0, fontFamily: heading, fontWeight: 800, fontSize: 17 }}>{title}</Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: '10px', md: '12px' }, mt: { xs: 0, md: '12px' } }}>
        <Box sx={{ border: `2px solid ${colors.greenDark}`, borderRadius: `${radius.control}px`, p: '14px', bgcolor: colors.greenLight, display: 'flex', flexDirection: 'column' }}>
          <Box component="h3" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>
            {buyNow.title}
            <Box component="span" sx={{ display: { xs: 'inline', md: 'none' }, fontFamily: body, fontWeight: 400 }}> · {buyNow.priceLabel}{buyNow.unitLabel ? ` ${buyNow.unitLabel}` : ''}</Box>
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <Box sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xxl, color: colors.successDark, my: '4px' }}>{buyNow.priceLabel}</Box>
            {buyNow.detail ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary, mb: '10px' }}>{buyNow.detail}</Box> : null}
          </Box>
          <Box sx={{ mt: { xs: '10px', md: 'auto' } }}><ActionButton action={order} height={{ xs: 48, md: 44 }} /></Box>
        </Box>
        <Box sx={{ border: `1px solid ${colors.border}`, borderRadius: `${radius.control}px`, p: '14px', display: 'flex', flexDirection: 'column' }}>
          <Box component="h3" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{ask.title}</Box>
          {ask.text ? <Box sx={{ display: { xs: 'none', md: 'block' }, fontSize: typography.fontSizes.smPlus, color: colors.textSecondary, m: '4px 0 10px', minHeight: 52 }}>{ask.text}</Box> : null}
          <Box sx={{ mt: { xs: '10px', md: 'auto' } }}><ActionButton action={ask.action} ghost height={{ xs: 48, md: 44 }} /></Box>
        </Box>
      </Box>
    </Box>
  )
}

function Checkout({ item, chips, pay, note }: BaleBuyBoxCheckoutProps) {
  return (
    <Box sx={{ fontFamily: body, color: colors.textPrimary }}>
      <Box sx={{ ...panel, p: '20px', boxShadow: shadows.card }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {item.imageUrl ? <Box component="img" src={item.imageUrl} alt="" sx={{ width: 64, height: 64, flex: 'none', borderRadius: '50%', objectFit: 'cover', bgcolor: colors.greenLight }} /> : null}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{item.title}</Box>
            {item.detail ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{item.detail}</Box> : null}
          </Box>
          <Box sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl, whiteSpace: 'nowrap' }}>{item.totalLabel}</Box>
        </Box>
        {chips.length ? (
          <Box sx={{ mt: '14px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {chips.map((ch) => (
              <Box key={ch.id} component="button" type="button" onClick={ch.onClick} sx={{ display: 'inline-flex', alignItems: 'center', gap: '6px', height: 36, px: '14px', boxSizing: 'border-box', borderRadius: '18px', border: `1px solid ${colors.border}`, bgcolor: colors.surface, color: colors.textPrimary, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.smPlus, whiteSpace: 'nowrap', '&:focus-visible': ring }}>
                <MaterialSymbol name="edit" size={18} />{ch.label}
              </Box>
            ))}
          </Box>
        ) : null}
        <Box sx={{ mt: '16px' }}><ActionButton action={pay} height={52} /></Box>
      </Box>
      {note ? <Box sx={{ mt: '20px', fontSize: typography.fontSizes.smPlus, lineHeight: 1.5, color: colors.textSecondary }}>{note}</Box> : null}
    </Box>
  )
}

/** The buy box of a bale. `layout="two-ways"` is the bale page's "Two ways to buy" card (Buy now and Ask for a price); `layout="checkout"` is the one-card checkout with chips and the pay button; the default is the stacked box. */
export function BaleBuyBox(props: BaleBuyBoxProps) {
  const { layout } = props
  if (layout === 'two-ways') return <TwoWays {...(props as BaleBuyBoxTwoWaysProps)} />
  if (layout === 'checkout') return <Checkout {...(props as BaleBuyBoxCheckoutProps)} />
  return <Stacked {...(props as BaleBuyBoxStackedProps)} />
}
