/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ShopHeaderProps, ShopSummaryCardProps } from './ShopSummary.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

function Mark({ url, name, size }: { url?: string; name: string; size: number }) {
  return (
    <Box component="span" aria-hidden sx={{ width: size, height: size, flex: 'none', borderRadius: '50%', overflow: 'hidden', display: 'grid', placeItems: 'center', bgcolor: colors.greenLight, color: colors.greenDark, fontFamily: heading, fontWeight: 800, fontSize: size / 2.4 }}>
      {url ? <Box component="img" src={url} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : name.slice(0, 2).toUpperCase()}
    </Box>
  )
}
function Tick({ label }: { label?: string }) {
  return <Box component="span" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} sx={{ display: 'inline-flex', color: colors.greenDark }}><MaterialSymbol name="verified" size={18} filled /></Box>
}

/** The shop card on the product page: avatar, name, rating, verified, a follow slot and a strip of the shop's other pieces. */
export function ShopSummaryCard({ name, href, avatarUrl, ratingLabel, reviewCountLabel, verified, verifiedLabel, replyTimeLabel, followSlot, pieces, seeAll, linkComponent }: ShopSummaryCardProps) {
  const Link = (linkComponent ?? 'a') as React.ElementType
  const facts = [ratingLabel, reviewCountLabel, replyTimeLabel].filter(Boolean).join(' · ')
  return (
    <Box component="section" aria-label={name} sx={{ boxSizing: 'border-box', p: `${spacing.lg}px`, borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px` }}>
        <Box component={Link} href={href} sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, flex: 1, minWidth: 0, color: 'inherit', textDecoration: 'none', '&:focus-visible': ring }}>
          <Mark url={avatarUrl} name={name} size={48} />
          <Box sx={{ minWidth: 0 }}>
            <Box component="h3" sx={{ m: 0, display: 'flex', alignItems: 'center', gap: `${spacing.xs}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{name}{verified ? <Tick label={verifiedLabel} /> : null}</Box>
            {facts ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{facts}</Box> : null}
          </Box>
        </Box>
        {followSlot}
      </Box>
      {pieces && pieces.length > 0 ? (
        <Box component="ul" sx={{ m: 0, mt: `${spacing.base}px`, p: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))', gap: `${spacing.md}px` }}>
          {pieces.slice(0, 4).map((piece) => (
            <Box component="li" key={piece.id}>
              <Box component={Link} href={piece.href} sx={{ display: 'block', color: 'inherit', textDecoration: 'none', '&:focus-visible': ring }}>
                <Box component="img" src={piece.imageUrl} alt={piece.title} sx={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', borderRadius: `${radius.lg}px`, display: 'block', bgcolor: colors.backgroundSunken }} />
                <Box sx={{ mt: `${spacing.xs}px`, fontSize: typography.fontSizes.smPlus, fontWeight: 700 }}>{piece.priceLabel}</Box>
              </Box>
            </Box>
          ))}
        </Box>
      ) : null}
      {seeAll ? <Box component={Link} href={seeAll.href} sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, mt: `${spacing.xs}px`, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, '&:focus-visible': ring }}>{seeAll.label}</Box> : null}
    </Box>
  )
}

/** The shop page header: cover, logo, name, verified chip, numbers, follow slot, message button and the Items, Info and Reviews links. */
export function ShopHeader({ name, coverUrl, logoUrl, verified, verifiedLabel, tagline, numbers, followSlot, messageAction, tabs, activeTabId, away, compact, tabsLabel = name, linkComponent, look = 'default' }: ShopHeaderProps) {
  const Link = (linkComponent ?? 'a') as React.ElementType
  if (look === 'bar') {
    return (
      <Box component="header" data-testid="shop-header-bar" sx={{ display: 'flex', alignItems: 'center', gap: '12px', px: { xs: '16px', md: '32px' }, py: '10px', bgcolor: colors.surface, borderBottom: `1px solid ${colors.divider}`, fontFamily: typography.fontFamilies.body }}>
        <Mark url={logoUrl} name={name} size={36} />
        <Box component="h1" sx={{ m: 0, flex: 1, minWidth: 0, fontFamily: heading, fontWeight: 800, fontSize: 15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</Box>
        <Box component="nav" aria-label={tabsLabel} sx={{ display: { xs: 'none', md: 'flex' }, gap: '20px' }}>
          {tabs.map((tab) => {
            const on = tab.id === activeTabId
            return <Box key={tab.id} component={Link} href={tab.href} aria-current={on ? 'page' : undefined} sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, fontFamily: heading, fontWeight: 700, fontSize: 14, color: on ? colors.greenDark : colors.textSecondary, textDecoration: 'none', '&:hover': { color: colors.greenDark }, '&:focus-visible': ring }}>{tab.label}</Box>
          })}
        </Box>
        {followSlot}
      </Box>
    )
  }
  const nav = (
    <Box component="nav" aria-label={tabsLabel} sx={{ display: 'flex', gap: `${spacing.xs}px`, overflowX: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
      {tabs.map((tab) => {
        const on = tab.id === activeTabId
        return (
          <Box key={tab.id} component={Link} href={tab.href} aria-current={on ? 'page' : undefined} sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, px: `${spacing.base}px`, whiteSpace: 'nowrap', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: on ? colors.greenDark : colors.textSecondary, textDecoration: 'none', borderBottom: `3px solid ${on ? colors.greenDark : 'transparent'}`, '&:focus-visible': ring }}>{tab.label}</Box>
        )
      })}
    </Box>
  )
  if (compact) {
    return (
      <Box component="header" data-testid="shop-header-compact" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, px: `${spacing.lg}px`, bgcolor: colors.surface, borderBottom: `1px solid ${colors.divider}`, fontFamily: typography.fontFamilies.body }}>
        <Mark url={logoUrl} name={name} size={32} />
        <Box component="h1" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md, whiteSpace: 'nowrap' }}>{name}</Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>{nav}</Box>
        {followSlot}
      </Box>
    )
  }
  return (
    <Box component="header" sx={{ bgcolor: colors.surface, borderRadius: `${radius.xl}px`, overflow: 'hidden', border: `1px solid ${colors.divider}`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box data-testid="shop-cover" sx={{ height: 160, bgcolor: colors.greenLight, ...(coverUrl ? { backgroundImage: `url(${coverUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}) }} />
      {away ? <Box role="status" sx={{ px: `${spacing.lg}px`, py: `${spacing.md}px`, bgcolor: colors.warningLight, fontSize: typography.fontSizes.base }}><b>{away.label}</b>{away.until ? ` ${away.until}` : ''}</Box> : null}
      <Box sx={{ px: `${spacing.xl}px`, pb: `${spacing.base}px` }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: `${spacing.base}px`, mt: '-32px', flexWrap: 'wrap' }}>
          <Box sx={{ border: `4px solid ${colors.surface}`, borderRadius: '50%', display: 'flex' }}><Mark url={logoUrl} name={name} size={80} /></Box>
          <Box sx={{ flex: 1, minWidth: 200, pt: '36px' }}>
            <Box component="h1" sx={{ m: 0, display: 'flex', alignItems: 'center', gap: `${spacing.sm}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xxxl }}>{name}{verified ? <Tick label={verifiedLabel} /> : null}</Box>
            {tagline ? <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{tagline}</Box> : null}
          </Box>
          <Box sx={{ display: 'flex', gap: `${spacing.md}px`, alignItems: 'center', pt: `${spacing.md}px` }}>
            {followSlot}
            {messageAction ? <Box component="button" type="button" onClick={messageAction.onClick} sx={{ height: 44, px: `${spacing.xl}px`, borderRadius: `${radius.full}px`, border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, '&:focus-visible': ring }}>{messageAction.label}</Box> : null}
          </Box>
        </Box>
        <Box component="dl" sx={{ m: 0, mt: `${spacing.base}px`, display: 'flex', flexWrap: 'wrap', gap: `${spacing.xl}px` }}>
          {numbers.map((n) => (
            <Box key={n.label}>
              <Box component="dd" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg }}>{n.value}</Box>
              <Box component="dt" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{n.label}</Box>
            </Box>
          ))}
        </Box>
      </Box>
      <Box sx={{ px: `${spacing.lg}px`, borderTop: `1px solid ${colors.divider}` }}>{nav}</Box>
    </Box>
  )
}
