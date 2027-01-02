import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { SearchHeroProps } from './SearchHero.types'

const { colors, radius, spacing, typography } = tokens
const {heading} = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/**
 * The visitor's Home hero ("search first"): a headline, one large search field, popular searches as chips and the category pills.
 * Layout only; the search field is passed in.
 */
export function SearchHero({ title, subtitle, search, popular, categories, look = 'band', linkComponent, labels }: SearchHeroProps) {
  const popularId = React.useId()
  const mk = look === 'marketplace'
  const Link = (linkComponent ?? 'a') as React.ElementType
  return (
    <Box component="section" sx={{ boxSizing: 'border-box', bgcolor: mk ? 'transparent' : colors.greenLight, borderRadius: mk ? 0 : `${radius.xxl}px`, px: mk ? 0 : { xs: `${spacing.lg}px`, md: `${spacing.huge}px` }, py: mk ? { xs: `${spacing.md}px`, md: `${spacing.xxl}px` } : { xs: `${spacing.xxl}px`, md: `${spacing.xxxlPlus}px` }, textAlign: 'center', color: colors.textPrimary }}>
      <Box component="h1" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: mk ? { xs: 26, md: 36 } : { xs: typography.fontSizes.xxxl, md: typography.fontSizes.display }, lineHeight: mk ? 1.15 : 1.2, letterSpacing: '-0.5px' }}>{title}</Box>
      {subtitle ? <Box sx={{ mt: `${spacing.md}px`, fontSize: typography.fontSizes.md, color: colors.textSecondary }}>{subtitle}</Box> : null}
      <Box sx={{ mt: mk ? `${spacing.lg}px` : `${spacing.xl}px`, mx: 'auto', maxWidth: mk ? 640 : 720, textAlign: 'start' }}>{search}</Box>
      {popular && popular.length > 0 ? (
        <Box sx={{ mt: mk ? `${spacing.lg}px` : `${spacing.base}px`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: `${spacing.md}px` }}>
          <Box component="span" id={popularId} sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{labels.popular}</Box>
          <Box component="ul" aria-labelledby={popularId} sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `${spacing.md}px` }}>
            {popular.map((item) => (
              <Box component="li" key={item.href + item.label}>
                <Box component={Link} href={item.href} sx={{ display: 'inline-flex', alignItems: 'center', minHeight: mk ? 32 : 36, px: mk ? '14px' : `${spacing.lg}px`, borderRadius: `${radius.full}px`, bgcolor: colors.surface, border: `1px solid ${colors.border}`, color: colors.textPrimary, fontFamily: heading, fontWeight: 700, fontSize: mk ? 13 : typography.fontSizes.base, textDecoration: 'none', '&:hover': { borderColor: colors.greenDark }, '&:focus-visible': ring }}>{item.label}</Box>
              </Box>
            ))}
          </Box>
        </Box>
      ) : null}
      <Box component="nav" aria-label={labels.categories} sx={{ mt: mk ? { xs: '20px', md: '28px' } : `${spacing.xl}px`, textAlign: 'start' }}>
        <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', gap: mk ? `${spacing.md}px` : `${spacing.base}px`, justifyContent: mk ? 'flex-start' : { md: 'center' }, flexWrap: mk ? { md: 'wrap' } : undefined, overflowX: mk ? { xs: 'auto', md: 'visible' } : 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' }, pb: `${spacing.xs}px` }}>
          {categories.map((item) => (
            <Box component="li" key={item.href + item.label} sx={{ flex: 'none' }}>
              <Box component={Link} href={item.href} sx={{ display: 'inline-flex', alignItems: 'center', gap: `${spacing.md}px`, minHeight: mk ? 44 : 44, pl: item.imageUrl || item.icon ? `${mk ? 6 : spacing.xs}px` : `${spacing.lg}px`, pr: `${mk ? 16 : spacing.lg}px`, borderRadius: `${radius.full}px`, bgcolor: colors.surface, color: colors.textPrimary, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, textDecoration: 'none', whiteSpace: 'nowrap', boxShadow: mk ? 'none' : tokens.shadows.hairline, border: mk ? `1px solid ${colors.border}` : undefined, '&:hover': { bgcolor: colors.background }, '&:focus-visible': ring }}>
                {item.imageUrl ? <Box component="img" src={item.imageUrl} alt="" sx={{ width: mk ? 32 : 36, height: mk ? 32 : 36, borderRadius: '50%', objectFit: 'cover' }} /> : null}
                {!item.imageUrl && item.icon ? <Box component="span" sx={{ width: 36, height: 36, display: 'grid', placeItems: 'center', borderRadius: '50%', bgcolor: colors.greenLight, color: colors.greenDark }}><MaterialSymbol name={item.icon} size={20} /></Box> : null}
                {item.label}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
