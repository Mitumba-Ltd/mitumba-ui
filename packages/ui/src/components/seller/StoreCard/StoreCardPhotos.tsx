import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { SemanticSurface } from '../../../internal/SemanticSurface'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import type { StoreCardProps } from './StoreCard.types'

const { colors, radius, sizes, spacing, typography } = tokens
const heading = typography.fontFamilies.heading
const body = typography.fontFamilies.body
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

const initialsOf = (name: string) => name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()

/**
 * The two photo layouts of the redesigned browse pages: `inset` (the shop directory: three rounded photos on a padded card, then the
 * shop line with Follow) and `latest` (Following: the shop line with a count of what is new and a menu, then the newest pieces in
 * a row, six on a laptop and three on a phone).
 */
export function StoreCardPhotos({
  look, name, avatarUrl, subtitle, cityLabel, ratingLabel, followerCountLabel, coverImages = [], followSlot, footerLabel, badge, menuSlot, href, linkComponent, onClick, titleLevel, sx,
}: StoreCardProps & { look: 'inset' | 'latest' }) {
  const latest = look === 'latest'
  const size = latest ? sizes.avatarLg : sizes.avatarMd
  const facts = [cityLabel, ratingLabel, followerCountLabel].filter(Boolean).join(' · ') || subtitle
  const interactive = Boolean(href || onClick)
  const photos = coverImages.slice(0, latest ? 6 : 3)

  const photoRow = photos.length > 0 && (
    <Box data-testid="store-card-photos" sx={{ display: 'flex', gap: `${latest ? spacing.md : spacing.sm}px` }}>
      {photos.map((src, index) => (
        <Box
          key={`${src}-${index}`}
          component="img"
          src={src}
          alt=""
          sx={{ flex: 1, minWidth: 0, aspectRatio: '1 / 1', objectFit: 'cover', display: latest && index >= 3 ? { xs: 'none', md: 'block' } : 'block', borderRadius: `${latest ? radius.thumb : radius.md}px`, bgcolor: colors.background }}
        />
      ))}
    </Box>
  )

  const identity = (
    <SemanticSurface
      href={href}
      linkComponent={linkComponent}
      onClick={onClick}
      aria-label={interactive ? (subtitle ? `${name}, ${subtitle}` : name) : undefined}
      sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, flex: 1, minWidth: 0, p: 0, border: 0, bgcolor: 'transparent', textAlign: 'start', color: 'inherit', textDecoration: 'none', appearance: 'none', cursor: interactive ? 'pointer' : 'default', '&:focus-visible': ring }}
    >
      <Box component="span" aria-hidden sx={{ width: size, height: size, flex: 'none', borderRadius: '50%', overflow: 'hidden', display: 'grid', placeItems: 'center', bgcolor: colors.greenLight, color: colors.greenDark, fontFamily: heading, fontWeight: 800, fontSize: latest ? typography.fontSizes.mdPlus : typography.fontSizes.basePlus }}>
        {avatarUrl ? <Box component="img" src={avatarUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : initialsOf(name)}
      </Box>
      <Box component="span" sx={{ minWidth: 0, display: 'block' }}>
        <SemanticTitle titleLevel={titleLevel} sx={{ fontFamily: heading, fontWeight: 800, fontSize: latest ? typography.fontSizes.md : typography.fontSizes.basePlus, color: colors.textPrimary, lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</SemanticTitle>
        {facts ? <Box component="span" sx={{ display: 'block', fontFamily: body, fontSize: typography.fontSizes.smPlus, color: colors.textSecondary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{facts}</Box> : null}
      </Box>
    </SemanticSurface>
  )

  return (
    <Box
      component="article"
      sx={[{ boxSizing: 'border-box', width: '100%', minWidth: 0, display: 'flex', flexDirection: 'column', gap: `${spacing.base}px`, p: `${spacing.basePlus}px`, bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px` }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      {!latest && photoRow}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.md}px` }}>
        {identity}
        {(latest && (badge || menuSlot)) ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, flex: 'none' }}>
            {badge ? <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', height: sizes.tagHeight, px: `${sizes.tagPadX}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.greenLight, color: colors.greenDark, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.sm, whiteSpace: 'nowrap' }}>{badge}</Box> : null}
            {menuSlot}
          </Box>
        ) : null}
        {!latest ? followSlot : null}
      </Box>
      {latest && photoRow}
      {!latest && footerLabel ? <Box data-testid="store-card-footer" sx={{ fontFamily: body, fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{footerLabel}</Box> : null}
    </Box>
  )
}
