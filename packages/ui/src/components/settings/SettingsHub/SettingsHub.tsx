/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { SettingsHubProps } from './SettingsHub.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/** The settings hub: grouped cards, each one link with an icon, a title, one line of state and a chevron (a list on a phone). Links only. */
export function SettingsHub({ groups, linkComponent, externalLabel }: SettingsHubProps) {
  const Link = (linkComponent ?? 'a') as React.ElementType
  return (
    <Box sx={{ display: 'grid', gap: `${spacing.xxl}px`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      {groups.map((g) => (
        <Box key={g.id} component="section" aria-labelledby={`hub-${g.id}`}>
          <Box id={`hub-${g.id}`} component="h2" sx={{ m: 0, mb: `${spacing.base}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg }}>{g.title}</Box>
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(auto-fill, minmax(280px, 1fr))' }, gap: { xs: `${spacing.xs}px`, md: `${spacing.base}px` } }}>
            {g.cards.map((c) => (
              <Box component="li" key={c.id}>
                <Box component={Link} href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} sx={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, minHeight: 72, p: `${spacing.base}px ${spacing.lg}px`, borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, color: 'inherit', textDecoration: 'none', '&:hover': { borderColor: colors.greenDark }, '&:focus-visible': ring }}>
                  <Box component="span" aria-hidden sx={{ flex: 'none', width: 44, height: 44, display: 'grid', placeItems: 'center', borderRadius: '50%', bgcolor: colors.greenLight, color: colors.greenDark }}><MaterialSymbol name={c.icon} size={24} /></Box>
                  <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
                    <Box component="span" sx={{ display: 'block', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md }}>{c.title}</Box>
                    {c.summary ? <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{c.summary}</Box> : null}
                  </Box>
                  {c.badge ? <Box component="span" sx={{ flex: 'none', px: `${spacing.md}px`, py: `${spacing.xxs}px`, borderRadius: `${radius.full}px`, bgcolor: colors.warningLight, color: colors.warningDark, fontSize: typography.fontSizes.sm, fontWeight: 700 }}>{c.badge}</Box> : null}
                  <MaterialSymbol name={c.external ? 'open_in_new' : 'chevron_right'} size={22} color={colors.textSecondary} />
                  {c.external && externalLabel ? <Box component="span" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{externalLabel}</Box> : null}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  )
}
