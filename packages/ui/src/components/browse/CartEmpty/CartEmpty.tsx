/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import { focusRing, linkAttrs } from '../../shell/internal/shared'
import { PillChip } from '../internal/PillChip'
import type { CartEmptyProps } from './CartEmpty.types'

const { colors, radius, sizes, spacing, typography } = tokens
const { heading, body } = typography.fontFamilies

/**
 * The chosen empty cart (`cart-empty` B): a centred heading and line, the buyer's recent searches as chips, and the categories as
 * photo tiles (four across on a laptop, two on a phone). It replaces the cart page body; the header stays the shell's.
 */
export function CartEmpty({ title, titleLevel = 1, subtitle, recent = [], recentLabel, categories, categoriesLabel, linkComponent }: CartEmptyProps) {
  return (
    <Box sx={{ maxWidth: 640, mx: 'auto', textAlign: 'center', py: { xs: `${spacing.lg}px`, md: `${spacing.xxxl}px` }, fontFamily: body, color: colors.textPrimary }}>
      <SemanticTitle titleLevel={titleLevel} fallbackComponent="h1" sx={{ fontFamily: heading, fontWeight: 800, fontSize: { xs: typography.fontSizes.xxl, md: 28 }, letterSpacing: '-0.2px', lineHeight: 1.25, m: 0 }}>{title}</SemanticTitle>
      <Box component="p" sx={{ m: `${spacing.md}px 0 ${spacing.xl}px`, fontSize: typography.fontSizes.basePlus, lineHeight: 1.5, color: colors.textSecondary }}>{subtitle}</Box>
      {recent.length > 0 ? (
        <Box component="ul" aria-label={recentLabel} sx={{ m: `0 0 ${spacing.xxl}px`, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `${spacing.md}px` }}>
          {recent.map((item) => <li key={item.id}><PillChip large icon="history" label={item.label} href={item.href} linkComponent={linkComponent} onClick={item.onSelect} /></li>)}
        </Box>
      ) : null}
      <Box component="ul" aria-label={categoriesLabel} sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: `${spacing.base}px`, textAlign: 'start' }}>
        {categories.slice(0, 8).map((category, index) => (
          <Box component="li" key={category.id} sx={{ display: index >= 6 ? { xs: 'none', md: 'list-item' } : 'list-item', listStyle: 'none' }}>
            <Box
              {...linkAttrs(category.href, linkComponent)}
              sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, boxSizing: 'border-box', minHeight: sizes.categoryTileMin, p: `${spacing.md}px ${spacing.base}px ${spacing.md}px ${spacing.md}px`, bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.control}px`, color: 'inherit', textDecoration: 'none', '&:focus-visible': focusRing, '&:hover': { borderColor: colors.border } }}
            >
              <Box component="span" aria-hidden sx={{ width: sizes.avatarMd, height: sizes.avatarMd, flex: 'none', borderRadius: '50%', overflow: 'hidden', bgcolor: colors.backgroundSunken }}>
                {category.imageUrl ? <Box component="img" src={category.imageUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /> : null}
              </Box>
              <Box component="span" sx={{ fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, whiteSpace: 'nowrap' }}>{category.label}</Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default CartEmpty
