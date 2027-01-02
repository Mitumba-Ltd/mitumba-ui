import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import type { NoMatchStateProps } from './NoMatchState.types'

const { colors, radius, sizes, spacing, typography } = tokens
const { heading, body } = typography.fontFamilies

/**
 * The chosen "no match" page (`wb-st-a`): the page heading with its icon, the filters in force as solid chips, and under them an empty
 * block (round icon, title, line, two actions) in place of the grid. The actions are the caller's buttons.
 */
export function NoMatchState({ title, titleLevel = 1, titleIcon, filters, filtersLabel, emptyTitle, emptyText, emptyIcon = 'search_off', secondaryAction, primaryAction }: NoMatchStateProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: `${spacing.lg}px`, fontFamily: body, color: colors.textPrimary }}>
      <SemanticTitle titleLevel={titleLevel} fallbackComponent="h1" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, fontFamily: heading, fontWeight: 800, fontSize: { xs: typography.fontSizes.xxl, md: typography.fontSizes.xxxl }, letterSpacing: '-0.2px', lineHeight: 1.25, m: 0 }}>
        {titleIcon ? <Box component="span" aria-hidden sx={{ display: 'inline-flex', color: colors.greenDark }}><MaterialSymbol name={titleIcon} size={32} /></Box> : null}
        {title}
      </SemanticTitle>
      {filters.length > 0 ? (
        <Box component="ul" aria-label={filtersLabel} sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: `${spacing.md}px` }}>
          {filters.map((label) => (
            <Box component="li" key={label} sx={{ display: 'inline-flex', alignItems: 'center', height: sizes.chipHeight, px: `${spacing.basePlus}px`, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark, color: colors.textOnActionPrimary, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.smPlus }}>{label}</Box>
          ))}
        </Box>
      ) : null}
      <Box role="status" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: `${spacing.mdPlus}px`, py: { xs: `${spacing.xxxl}px`, md: `${spacing.huge}px` } }}>
        <Box aria-hidden sx={{ display: 'grid', placeItems: 'center', width: sizes.emptyIconHolder, height: sizes.emptyIconHolder, borderRadius: '50%', bgcolor: colors.greenLight, color: colors.greenDark }}><MaterialSymbol name={emptyIcon} size={34} /></Box>
        <SemanticTitle titleLevel={2} sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xxl, letterSpacing: '-0.2px', lineHeight: 1.25, m: 0 }}>{emptyTitle}</SemanticTitle>
        <Box component="p" sx={{ m: 0, maxWidth: sizes.emptyBodyMax, fontSize: typography.fontSizes.basePlus, lineHeight: 1.5, color: colors.textSecondary }}>{emptyText}</Box>
        {secondaryAction || primaryAction ? <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `${spacing.mdPlus}px`, mt: `${spacing.md}px` }}>{secondaryAction}{primaryAction}</Box> : null}
      </Box>
    </Box>
  )
}

export default NoMatchState
