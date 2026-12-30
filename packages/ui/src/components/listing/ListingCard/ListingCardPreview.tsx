import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { formatMoney, useMitumbaFormat } from '../../../format'
import { visuallyHidden } from '../../foundation/MitumbaTextField/fieldCounter'
import type { ListingCardPreviewProps } from './ListingCard.types'

const { colors, radius, spacing, shadows } = tokens
const { fontFamilies } = tokens.typography

/** The photo is this many times as tall as the card is wide. */
const PHOTO_RATIO = 1.15

/**
 * A read-only preview of how a piece looks to buyers: no swipe, no save toggle, no cart, no link,
 * and nothing in the tab order. It is a figure with a visually hidden caption.
 */
export function ListingCardPreview({
  title,
  price,
  media,
  width = 240,
  missingPriceLabel,
  meta,
  shop,
  storeName,
  previewLabel = 'Preview: how buyers see it',
}: ListingCardPreviewProps): React.ReactElement {
  const { money } = useMitumbaFormat()
  const captionId = useId()
  const photo = media[0]
  const priceMissing = !(price > 0) && Boolean(missingPriceLabel)
  const shopName = shop?.name ?? storeName

  return (
    <Box
      component="figure"
      aria-labelledby={captionId}
      sx={{
        m: 0,
        width,
        maxWidth: '100%',
        boxSizing: 'border-box',
        borderRadius: `${radius.card}px`,
        bgcolor: colors.white,
        border: `1px solid ${colors.divider}`,
        overflow: 'hidden',
        boxShadow: shadows.currentStep,
        fontFamily: fontFamilies.body,
      }}
    >
      <Box component="figcaption" id={captionId} sx={visuallyHidden}>
        {previewLabel}
      </Box>
      <Box
        data-testid="listing-preview-photo"
        sx={{
          position: 'relative',
          width: '100%',
          height: Math.round(width * PHOTO_RATIO),
          bgcolor: colors.backgroundSunken,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: colors.textTertiary,
          overflow: 'hidden',
        }}
      >
        {photo ? (
          <Box component="img" src={photo} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        ) : (
          <MaterialSymbol name="image" size={32} />
        )}
        <Box
          aria-hidden="true"
          data-testid="listing-preview-heart"
          sx={{ position: 'absolute', top: 10, right: 10, width: 32, height: 32, borderRadius: `${radius.full}px`, bgcolor: colors.white, color: colors.textSecondary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <MaterialSymbol name="favorite" size={18} />
        </Box>
      </Box>
      <Box sx={{ p: `${spacing.base}px ${spacing.basePlus}px ${spacing.basePlus}px` }}>
        {priceMissing ? (
          <Box data-testid="listing-preview-price" sx={{ fontSize: 15, fontWeight: 700, lineHeight: 1.2, color: colors.errorDark }}>
            {missingPriceLabel}
          </Box>
        ) : (
          <Box data-testid="listing-preview-price" sx={{ fontFamily: fontFamilies.heading, fontSize: 17, fontWeight: 800, lineHeight: 1, color: colors.textPrimary }}>
            {formatMoney(price, money)}
          </Box>
        )}
        <Box sx={{ mt: `${spacing.sm}px`, fontSize: 13, fontWeight: 600, lineHeight: 1.35, color: colors.textPrimary, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {title}
        </Box>
        {meta && (
          <Box sx={{ mt: `${spacing.xs}px`, fontSize: 12, fontWeight: 500, lineHeight: 1.3, color: colors.textSecondary }}>{meta}</Box>
        )}
        {shopName && (
          <Box sx={{ mt: `${spacing.mdPlus}px`, display: 'flex', alignItems: 'center', gap: `${spacing.sm}px`, fontSize: 12, fontWeight: 600, lineHeight: 1, color: colors.textSecondary }}>
            {shop && (
              <Box
                aria-hidden="true"
                data-testid="listing-preview-shop-tile"
                sx={{ width: 20, height: 20, flex: 'none', borderRadius: `${radius.sm}px`, bgcolor: colors.earthLight, color: colors.earthDark, fontFamily: fontFamilies.heading, fontSize: 9, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                {shop.initials ?? shop.name.slice(0, 2).toUpperCase()}
              </Box>
            )}
            <span>{shopName}</span>
            {shop?.verified && (
              <>
                <Box component="span" sx={{ display: 'inline-flex', color: colors.greenDark }}>
                  <MaterialSymbol name="verified" size={14} filled />
                </Box>
                <Box component="span" sx={visuallyHidden}>Verified</Box>
              </>
            )}
          </Box>
        )}
      </Box>
    </Box>
  )
}

export default ListingCardPreview
