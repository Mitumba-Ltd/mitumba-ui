/* eslint-disable react/jsx-props-no-spreading */
import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { NotInMarketCardProps, SoldCardProps } from './ProductStatusCards.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const action = (filled: boolean) => ({ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', minHeight: 48, px: `${spacing.xl}px`, borderRadius: `${radius.full}px`, cursor: 'pointer', textDecoration: 'none', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, ...(filled ? { border: 0, bgcolor: colors.greenDark, color: colors.surface } : { border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark }), '&:focus-visible': ring }) as const
const card = (tone: string) => ({ boxSizing: 'border-box', display: 'grid', gap: `${spacing.base}px`, p: `${spacing.lg}px`, borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: tone, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }) as const

/** "Not in your market yet": the piece is browse-only here; offers Notify me and a change of market. */
export function NotInMarketCard({ title, text, marketLabel, primary, secondary }: NotInMarketCardProps) {
  const id = useId()
  return (
    <Box component="section" aria-labelledby={id} sx={card(colors.warningLight)}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px` }}>
        <MaterialSymbol name="public_off" size={22} color={colors.warningDark} />
        <Box id={id} component="h3" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg }}>{title}</Box>
      </Box>
      <Box sx={{ fontSize: typography.fontSizes.base, lineHeight: 1.5 }}>{text}</Box>
      <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{marketLabel}</Box>
      {primary || secondary ? (
        <Box sx={{ display: 'flex', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
          {primary ? <Box component="button" type="button" onClick={primary.onClick} sx={action(true)}>{primary.label}</Box> : null}
          {secondary ? <Box component="button" type="button" onClick={secondary.onClick} sx={action(false)}>{secondary.label}</Box> : null}
        </Box>
      ) : null}
    </Box>
  )
}

/** "Sold": says it sold and when, and leads to similar pieces and the shop. */
export function SoldCard({ title, soldAtLabel, text, primary, secondary, linkComponent }: SoldCardProps) {
  const id = useId()
  const Link = (linkComponent ?? 'a') as React.ElementType
  return (
    <Box component="section" aria-labelledby={id} sx={card(colors.background)}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
        <Box component="span" sx={{ px: `${spacing.base}px`, py: `${spacing.xxs}px`, borderRadius: `${radius.full}px`, bgcolor: colors.textPrimary, color: colors.surface, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.sm }}>{soldAtLabel ?? title}</Box>
        <Box id={id} component="h3" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg }}>{title}</Box>
      </Box>
      {text ? <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{text}</Box> : null}
      {primary || secondary ? (
        <Box sx={{ display: 'flex', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
          {primary ? <Box component={Link} href={primary.href} sx={action(true)}>{primary.label}</Box> : null}
          {secondary ? <Box component={Link} href={secondary.href} sx={action(false)}>{secondary.label}</Box> : null}
        </Box>
      ) : null}
    </Box>
  )
}
