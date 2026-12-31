/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { RequestCardProps, SavedAlertCardProps, WholesalerHeaderProps } from './WholesaleCards.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const TONE = { open: [colors.warningLight, colors.warningDark], answered: [colors.infoLight, colors.infoDark], chosen: [colors.successLight, colors.greenDark], ended: [colors.background, colors.textSecondary] } as const

/** A bale request in the list: what was asked, a progress meter (sent, answered, chosen), the lowest price so far, the number of quotes and one link. */
export function RequestCard({ title, subtitle, progress, quoteCountLabel, lowestPriceLabel, statusLabel, tone, action, lastLine, linkComponent, look = 'card', statusIcon }: RequestCardProps) {
  const Link = (linkComponent ?? 'a') as React.ElementType
  const [bg, fg] = TONE[tone]
  const { step, steps } = progress
  if (look === 'marketplace') {
    const quiet = tone === 'open' || tone === 'ended'
    return (
      <Box component="article" aria-label={title} data-tone={tone} sx={{ display: 'grid', gap: '10px', p: '20px', borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
        <Box>
          <Box component="h3" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: 16 }}>{title}</Box>
          {subtitle ? <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary, mb: '8px' }}>{subtitle}</Box> : null}
          <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: '6px', height: 26, px: '10px', borderRadius: `${radius.full}px`, bgcolor: quiet ? colors.background : colors.greenLight, color: quiet ? colors.textSecondary : colors.greenDark, fontFamily: heading, fontSize: typography.fontSizes.sm, fontWeight: 700 }}>
            {statusIcon ? <MaterialSymbol name={statusIcon} size={16} /> : null}{statusLabel}
          </Box>
        </Box>
        <Box>
          <Box role="meter" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={step} aria-valuetext={steps[step - 1]} aria-label={statusLabel} sx={{ display: 'flex', gap: '4px' }}>
            {steps.map((s, i) => <Box key={s} aria-hidden sx={{ flex: 1, height: 6, borderRadius: 3, bgcolor: i < step ? colors.greenDark : colors.divider }} />)}
          </Box>
          <Box aria-hidden sx={{ display: 'flex', gap: '4px', mt: '4px', fontSize: typography.fontSizes.xs }}>
            {steps.map((s, i) => <Box key={s} sx={{ flex: 1, fontWeight: 600, color: i < step ? colors.textPrimary : colors.textSecondary }}>{s}</Box>)}
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: `${spacing.base}px` }}>
          <Box sx={{ fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{lowestPriceLabel ?? lastLine}</Box>
          <Box component={Link} href={action.href} sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, color: colors.greenDark, textDecoration: 'none', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base, '&:focus-visible': ring }}>{action.label} ›</Box>
        </Box>
      </Box>
    )
  }
  return (
    <Box component="article" aria-label={title} data-tone={tone} sx={{ display: 'grid', gap: `${spacing.base}px`, p: `${spacing.lg}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: `${spacing.base}px` }}>
        <Box><Box component="h3" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{title}</Box>{subtitle ? <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{subtitle}</Box> : null}</Box>
        <Box component="span" sx={{ flex: 'none', px: `${spacing.md}px`, py: `${spacing.xxs}px`, borderRadius: `${radius.full}px`, bgcolor: bg, color: fg, fontSize: typography.fontSizes.sm, fontWeight: 700 }}>{statusLabel}</Box>
      </Box>
      <Box>
        <Box role="meter" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={step} aria-valuetext={steps[step - 1]} aria-label={statusLabel} sx={{ display: 'flex', gap: `${spacing.xs}px` }}>
          {steps.map((s, i) => <Box key={s} aria-hidden sx={{ flex: 1, height: 6, borderRadius: `${radius.full}px`, bgcolor: i < step ? colors.greenDark : colors.divider }} />)}
        </Box>
        <Box aria-hidden sx={{ display: 'flex', mt: `${spacing.xs}px`, fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{steps.map((s, i) => <Box key={s} sx={{ flex: 1, fontWeight: i === step - 1 ? 700 : 400, color: i === step - 1 ? colors.textPrimary : undefined }}>{s}</Box>)}</Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: `${spacing.base}px`, flexWrap: 'wrap' }}>
        <Box sx={{ fontSize: typography.fontSizes.base }}>{quoteCountLabel}{lowestPriceLabel ? <Box component="b" sx={{ ml: `${spacing.md}px`, color: colors.greenDark }}>{lowestPriceLabel}</Box> : null}</Box>
        <Box component={Link} href={action.href} sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, px: `${spacing.xl}px`, borderRadius: `${radius.full}px`, border: `1.5px solid ${colors.greenDark}`, color: colors.greenDark, textDecoration: 'none', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, '&:focus-visible': ring }}>{action.label}</Box>
      </Box>
      {lastLine ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{lastLine}</Box> : null}
    </Box>
  )
}

/** The public wholesaler page header: logo, name, trust score, rating, reply time, depots served and the Ask for a price action. */
export function WholesalerHeader({ name, logoUrl, trust, ratingLabel, replyTimeLabel, facts, primary, verified, verifiedLabel, look = 'card', place, chips }: WholesalerHeaderProps) {
  if (look === 'marketplace') {
    const line = [place, trust ? `${trust.label}${trust.score ? ` ${trust.score}` : ''}` : undefined, ratingLabel, replyTimeLabel].filter(Boolean).join(' · ')
    return (
      <Box component="header" sx={{ display: 'grid', gap: '12px', p: '24px', borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}>
          <Box aria-hidden sx={{ flex: 'none', width: 64, height: 64, borderRadius: '50%', overflow: 'hidden', display: 'grid', placeItems: 'center', bgcolor: colors.greenDark, color: colors.surface, fontFamily: heading, fontWeight: 800, fontSize: 26 }}>{logoUrl ? <Box component="img" src={logoUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : name.slice(0, 1).toUpperCase()}</Box>
          <Box sx={{ flex: 1, minWidth: 180 }}>
            <Box component="h1" sx={{ m: 0, display: 'flex', alignItems: 'center', gap: '6px', fontFamily: heading, fontWeight: 800, fontSize: 22 }}>{name}{verified ? <Box component="span" role={verifiedLabel ? 'img' : undefined} aria-label={verifiedLabel} aria-hidden={verifiedLabel ? undefined : true} sx={{ display: 'inline-flex', color: colors.greenDark }}><MaterialSymbol name="verified" size={20} filled /></Box> : null}</Box>
            {line ? <Box data-testid="trust" sx={{ mt: '2px', fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{line}</Box> : null}
          </Box>
          {primary ? <Box component="button" type="button" onClick={primary.onClick} sx={{ minHeight: 44, px: '22px', border: `1.5px solid ${colors.greenDark}`, borderRadius: `${radius.full}px`, bgcolor: colors.surface, color: colors.greenDark, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, '&:focus-visible': ring }}>{primary.label}</Box> : null}
        </Box>
        {chips && chips.length > 0 ? (
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {chips.map((c) => <Box component="li" key={c.label} sx={{ display: 'inline-flex', alignItems: 'center', gap: '6px', height: 28, px: '10px', borderRadius: `${radius.full}px`, bgcolor: c.tone === 'quiet' ? colors.background : colors.greenLight, color: c.tone === 'quiet' ? colors.textSecondary : colors.greenDark, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.sm }}>{c.icon ? <MaterialSymbol name={c.icon} size={16} /> : null}{c.label}</Box>)}
          </Box>
        ) : null}
      </Box>
    )
  }
  return (
    <Box component="header" sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: `${spacing.lg}px`, p: `${spacing.xl}px`, borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box aria-hidden sx={{ flex: 'none', width: 72, height: 72, borderRadius: '50%', overflow: 'hidden', display: 'grid', placeItems: 'center', bgcolor: colors.greenLight, color: colors.greenDark, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl }}>{logoUrl ? <Box component="img" src={logoUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : name.slice(0, 2).toUpperCase()}</Box>
      <Box sx={{ flex: 1, minWidth: 200 }}>
        <Box component="h1" sx={{ m: 0, display: 'flex', alignItems: 'center', gap: `${spacing.sm}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xxxl }}>{name}{verified ? <Box component="span" role={verifiedLabel ? 'img' : undefined} aria-label={verifiedLabel} aria-hidden={verifiedLabel ? undefined : true} sx={{ display: 'inline-flex', color: colors.greenDark }}><MaterialSymbol name="verified" size={22} filled /></Box> : null}</Box>
        <Box sx={{ mt: `${spacing.xs}px`, display: 'flex', gap: `${spacing.base}px`, flexWrap: 'wrap', fontSize: typography.fontSizes.base, color: colors.textSecondary }}>
          {trust ? <span data-testid="trust"><b>{trust.label}</b>{trust.score ? ` ${trust.score}` : ''}</span> : null}
          {ratingLabel ? <span>{ratingLabel}</span> : null}
          {replyTimeLabel ? <span>{replyTimeLabel}</span> : null}
        </Box>
        {facts && facts.length > 0 ? <Box component="dl" sx={{ m: 0, mt: `${spacing.md}px`, display: 'flex', gap: `${spacing.xl}px`, flexWrap: 'wrap' }}>{facts.map((f) => <Box key={f.label}><Box component="dt" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{f.label}</Box><Box component="dd" sx={{ m: 0, fontWeight: 700 }}>{f.value}</Box></Box>)}</Box> : null}
      </Box>
      {primary ? <Box component="button" type="button" onClick={primary.onClick} sx={{ minHeight: 48, px: `${spacing.xxl}px`, border: 0, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark, color: colors.surface, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:focus-visible': ring }}>{primary.label}</Box> : null}
    </Box>
  )
}

/** A saved bale alert: what it matches, what is new since the last visit, an on or off switch, See matching and Edit. */
export function SavedAlertCard({ title, criteria, newCountLabel, on, onToggle, seeMatching, onEdit, onDelete, busy, labels, linkComponent, look = 'card', noNewLabel }: SavedAlertCardProps) {
  const mp = look === 'marketplace'
  const Link = (linkComponent ?? 'a') as React.ElementType
  const text = { minHeight: 44, px: `${spacing.base}px`, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', '&:focus-visible': ring } as const
  if (mp) {
    const pill = newCountLabel ?? noNewLabel
    const link = { ...text, minHeight: 44, px: 0 }
    return (
      <Box component="article" aria-label={title} aria-busy={busy || undefined} sx={{ display: 'grid', gap: '8px', p: '16px', borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: `${spacing.base}px` }}>
          <Box component="h3" sx={{ m: 0, flex: 1, fontFamily: heading, fontWeight: 800, fontSize: 15 }}>{title}</Box>
          <Box component="button" type="button" role="switch" aria-checked={on} aria-label={`${labels.alerts}: ${title}`} disabled={busy} onClick={() => onToggle(!on)} sx={{ position: 'relative', flex: 'none', width: 48, height: 28, p: 0, border: 0, borderRadius: `${radius.full}px`, bgcolor: on ? colors.greenDark : colors.border, cursor: 'pointer', '&:disabled': { opacity: 0.6, cursor: 'progress' }, '&::before': { content: '""', position: 'absolute', top: 3, left: on ? 23 : 3, width: 22, height: 22, borderRadius: '50%', bgcolor: colors.surface }, '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 44, transform: 'translateY(-50%)' }, '&:focus-visible': ring }} />
        </Box>
        <Box sx={{ fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{criteria.join(' · ')}</Box>
        {pill ? <Box data-testid="alert-new" sx={{ justifySelf: 'start', px: '10px', py: '3px', borderRadius: `${radius.full}px`, bgcolor: newCountLabel ? colors.greenLight : colors.background, color: newCountLabel ? colors.greenDark : colors.textSecondary, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.sm }}>{pill}</Box> : null}
        <Box sx={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Box component={Link} href={seeMatching.href} sx={link}>{seeMatching.label}</Box>
          <Box component="button" type="button" onClick={onEdit} sx={link}>{labels.edit}</Box>
          {onDelete ? <Box component="button" type="button" onClick={onDelete} sx={{ ...link, color: colors.error }}>{labels.delete}</Box> : null}
        </Box>
      </Box>
    )
  }
  return (
    <Box component="article" aria-label={title} aria-busy={busy || undefined} sx={{ display: 'grid', gap: `${spacing.md}px`, p: `${spacing.lg}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.divider}`, bgcolor: on && newCountLabel ? colors.greenLight : colors.surface, opacity: on ? 1 : 0.85, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px` }}>
        <Box component="h3" sx={{ m: 0, flex: 1, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{title}</Box>
        <Box component="button" type="button" role="switch" aria-checked={on} aria-label={`${labels.alerts}: ${title}`} disabled={busy} onClick={() => onToggle(!on)} sx={{ position: 'relative', flex: 'none', width: 44, height: 26, p: 0, border: 0, borderRadius: `${radius.full}px`, bgcolor: on ? colors.greenDark : colors.border, cursor: 'pointer', '&:disabled': { opacity: 0.6, cursor: 'progress' }, '&::before': { content: '""', position: 'absolute', top: 3, left: on ? 21 : 3, width: 20, height: 20, borderRadius: '50%', bgcolor: colors.surface }, '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 44, transform: 'translateY(-50%)' }, '&:focus-visible': ring }} />
      </Box>
      <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>{criteria.map((c) => <Box component="li" key={c} sx={{ px: `${spacing.md}px`, py: `${spacing.xxs}px`, borderRadius: `${radius.full}px`, bgcolor: colors.background, fontSize: typography.fontSizes.base }}>{c}</Box>)}</Box>
      {newCountLabel ? <Box data-testid="alert-new" sx={{ fontWeight: 700, color: colors.greenDark, fontSize: typography.fontSizes.base }}>{newCountLabel}</Box> : null}
      <Box sx={{ display: 'flex', gap: `${spacing.xs}px`, flexWrap: 'wrap' }}>
        <Box component={Link} href={seeMatching.href} sx={text}>{seeMatching.label}</Box>
        <Box component="button" type="button" onClick={onEdit} sx={text}>{labels.edit}</Box>
        {onDelete ? <Box component="button" type="button" onClick={onDelete} sx={{ ...text, color: colors.error }}>{labels.delete}</Box> : null}
      </Box>
    </Box>
  )
}
