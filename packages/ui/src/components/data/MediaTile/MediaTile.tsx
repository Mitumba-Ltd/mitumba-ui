import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { visuallyHidden } from '../../foundation/MitumbaTextField/fieldCounter'
import type { MediaTileMenuButtonProps, MediaTileProps } from './MediaTile.types'

const { colors, radius, spacing, shadows } = tokens
const { fontFamilies } = tokens.typography

/** The 18 px more_vert button of a tile, with a 48 px hit area. */
export function MediaTileMenuButton({ 'aria-label': ariaLabel, onClick, expanded, controls }: MediaTileMenuButtonProps) {
  return (
    <Box
      component="button"
      type="button"
      aria-label={ariaLabel}
      aria-haspopup="menu"
      aria-expanded={expanded}
      aria-controls={controls}
      onClick={onClick}
      sx={{
        position: 'relative',
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 24,
        height: 24,
        p: 0,
        border: 'none',
        borderRadius: `${radius.full}px`,
        bgcolor: 'transparent',
        color: colors.textSecondary,
        cursor: 'pointer',
        '&::after': { content: '""', position: 'absolute', top: '50%', left: '50%', width: 48, height: 48, transform: 'translate(-50%, -50%)' },
        '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 },
      }}
    >
      <MaterialSymbol name="more_vert" size={18} />
    </Box>
  )
}

/**
 * A photo tile in a grid: the photo with chips over it, then a path or title, a price, a quiet stat or the
 * seller, and an optional action. It serves a seller's own stock (with a menu) and stock to buy (with an
 * action). With `href` the tile is one link; the menu and the action are separate controls.
 */
export function MediaTile({
  href,
  linkComponent,
  look,
  photo,
  photoHeight,
  topLeft,
  bottomLeft,
  topRight,
  path,
  title,
  price,
  priceNote,
  emptyPriceLabel,
  stat,
  seller,
  menu,
  action,
  sx,
}: MediaTileProps) {
  const uid = useId()
  const buy = (look ?? (seller || path || action ? 'buy' : 'own')) === 'buy'
  const height = photoHeight ?? (buy ? 110 : 190)
  const ids = { title: `${uid}-title`, price: `${uid}-price`, tl: `${uid}-tl`, bl: `${uid}-bl`, tr: `${uid}-tr` }
  const hasPrice = Boolean(price)
  const priceText = price ?? emptyPriceLabel
  const labelledBy = [ids.title, priceText ? ids.price : null, topLeft ? ids.tl : null, bottomLeft ? ids.bl : null, topRight ? ids.tr : null].filter(Boolean).join(' ')
  const Link = linkComponent ?? 'a'

  const titleSx = buy
    ? { fontSize: 14, fontWeight: 800, lineHeight: 1.25, color: colors.textPrimary }
    : { fontSize: 13.5, fontWeight: 700, lineHeight: 1.3, color: colors.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0, flex: 1 }
  const titleNode = href ? (
    <Box
      component={Link as React.ElementType}
      href={href}
      id={ids.title}
      aria-labelledby={labelledBy}
      sx={{
        ...titleSx,
        display: 'block',
        textDecoration: 'none',
        '&::after': { content: '""', position: 'absolute', inset: 0, zIndex: 1, borderRadius: 'inherit' },
        '&:focus-visible': { outline: 'none' },
        '&:focus-visible::after': { outline: `2px solid ${colors.greenDark}`, outlineOffset: -2 },
      }}
    >
      {title}
    </Box>
  ) : (
    <Box id={ids.title} sx={titleSx}>
      {title}
    </Box>
  )

  return (
    <Box
      component="article"
      sx={[
        {
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          borderRadius: `${buy ? radius.xl : radius.card}px`,
          bgcolor: colors.white,
          border: `1px solid ${colors.divider}`,
          overflow: 'hidden',
          fontFamily: fontFamilies.body,
          '&:hover': { boxShadow: shadows.raised },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box data-testid="media-tile-photo" sx={{ position: 'relative', flex: 'none', height, bgcolor: colors.backgroundSunken, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.textTertiary, overflow: 'hidden' }}>
        {photo?.src ? (
          <Box component="img" src={photo.src} alt={photo.alt ?? ''} sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        ) : (
          <MaterialSymbol name="image" size={32} />
        )}
        {topLeft && (
          <Box id={ids.tl} sx={{ position: 'absolute', top: 10, left: 10, display: 'inline-flex' }}>
            {topLeft}
          </Box>
        )}
        {topRight && (
          <Box id={ids.tr} sx={{ position: 'absolute', top: 10, right: 10, display: 'inline-flex' }}>
            {topRight}
          </Box>
        )}
        {bottomLeft && (
          <Box id={ids.bl} sx={{ position: 'absolute', bottom: 10, left: 10, display: 'inline-flex' }}>
            {bottomLeft}
          </Box>
        )}
      </Box>

      {buy ? (
        <Box sx={{ p: `${spacing.base}px ${spacing.basePlus}px ${spacing.basePlus}px`, display: 'grid', gap: `${spacing.xs}px`, flex: 1, alignContent: 'start' }}>
          {path && <Box sx={{ fontSize: 11.5, fontWeight: 600, lineHeight: 1.2, color: colors.textSecondary }}>{path}</Box>}
          {titleNode}
          {priceText && (
            <Box id={ids.price} sx={{ mt: `${spacing.xxs}px`, fontSize: 14, fontWeight: 800, lineHeight: 1.2, color: hasPrice ? colors.greenDark : colors.textSecondary }}>
              {priceText}
            </Box>
          )}
          {priceNote && <Box sx={{ fontSize: 12, fontWeight: 500, lineHeight: 1.2, color: colors.textSecondary }}>{priceNote}</Box>}
          {seller && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.xs}px`, mt: `${spacing.xs}px`, minWidth: 0, fontSize: 12, fontWeight: 600, lineHeight: 1.2, color: colors.textPrimary, whiteSpace: 'nowrap' }}>
              <Box component="span" sx={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>{seller.name}</Box>
              {seller.verified && (
                <>
                  <Box component="span" sx={{ display: 'inline-flex', color: colors.greenDark }}>
                    <MaterialSymbol name="verified" size={14} filled />
                  </Box>
                  <Box component="span" sx={visuallyHidden}>Verified</Box>
                </>
              )}
              {seller.place && <Box component="span" sx={{ flex: 'none', fontWeight: 500, color: colors.textSecondary }}>· {seller.place}</Box>}
            </Box>
          )}
          {action && <Box sx={{ position: 'relative', zIndex: 2, mt: `${spacing.md}px` }}>{action}</Box>}
        </Box>
      ) : (
        <Box sx={{ p: `${spacing.base}px ${spacing.basePlus}px` }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: `${spacing.md}px` }}>
            {titleNode}
            {menu && <Box sx={{ position: 'relative', zIndex: 2, display: 'inline-flex', flex: 'none' }}>{menu}</Box>}
          </Box>
          {(priceText || stat) && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: `${spacing.md}px`, mt: `${spacing.sm}px` }}>
              {priceText ? (
                <Box id={ids.price} sx={{ fontSize: 14, fontWeight: 800, lineHeight: 1.2, color: hasPrice ? colors.textPrimary : colors.textSecondary }}>
                  {priceText}
                </Box>
              ) : (
                <span />
              )}
              {stat && (
                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: `${spacing.xs}px`, fontSize: 12, fontWeight: 600, lineHeight: 1.2, color: colors.textSecondary }}>
                  <MaterialSymbol name={stat.icon} size={14} />
                  {stat.text}
                </Box>
              )}
            </Box>
          )}
        </Box>
      )}
    </Box>
  )
}

export default MediaTile