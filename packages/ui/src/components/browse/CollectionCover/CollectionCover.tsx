/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { CollectionCoverProps } from './CollectionCover.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const scrim = 'linear-gradient(to top, rgba(0,0,0,0.62), rgba(0,0,0,0))'

/** A collection: a card (photo, title, count and a short line) for the index, or the cover with filter chips at the top of a collection page. */
export function CollectionCover({ title, imageUrl, description, countLabel, href, variant, chips, headingLevel = 2, linkComponent }: CollectionCoverProps) {
  const Link = (linkComponent ?? 'a') as React.ElementType
  const heading$ = `h${headingLevel}` as React.ElementType
  if (variant === 'card') {
    const body = (
      <>
        <Box sx={{ position: 'relative', aspectRatio: '4 / 3', bgcolor: colors.greenLight, ...(imageUrl ? { backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}) }}>
          {imageUrl ? <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: scrim }} /> : null}
        </Box>
        <Box sx={{ p: `${spacing.base}px` }}>
          <Box component={heading$} sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg, color: colors.textPrimary }}>{title}</Box>
          {description ? <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{description}</Box> : null}
          {countLabel ? <Box sx={{ mt: `${spacing.xs}px`, fontSize: typography.fontSizes.smPlus, fontWeight: 700, color: colors.greenDark }}>{countLabel}</Box> : null}
        </Box>
      </>
    )
    const sx = { display: 'block', overflow: 'hidden', borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, color: 'inherit', textDecoration: 'none', fontFamily: typography.fontFamilies.body, '&:hover': { borderColor: colors.greenDark }, '&:focus-visible': ring } as const
    return href ? <Box component={Link} href={href} sx={sx}>{body}</Box> : <Box component="article" sx={sx}>{body}</Box>
  }
  return (
    <Box component="section" aria-label={title} sx={{ fontFamily: typography.fontFamilies.body }}>
      <Box sx={{ position: 'relative', display: 'flex', alignItems: 'flex-end', minHeight: { xs: 160, md: 220 }, p: `${spacing.xl}px`, borderRadius: `${radius.xl}px`, overflow: 'hidden', bgcolor: colors.greenLight, color: imageUrl ? colors.white : colors.textPrimary, ...(imageUrl ? { backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}) }}>
        {imageUrl ? <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: scrim }} /> : null}
        <Box sx={{ position: 'relative' }}>
          <Box component={heading$} sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: { xs: typography.fontSizes.xxxl, md: typography.fontSizes.display }, lineHeight: 1.2 }}>{title}</Box>
          {description ? <Box sx={{ mt: `${spacing.xs}px`, fontSize: typography.fontSizes.md }}>{description}</Box> : null}
          {countLabel ? <Box sx={{ mt: `${spacing.xs}px`, fontSize: typography.fontSizes.base, fontWeight: 700 }}>{countLabel}</Box> : null}
        </Box>
      </Box>
      {chips ? <Box sx={{ mt: `${spacing.base}px`, display: 'flex', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>{chips}</Box> : null}
    </Box>
  )
}
