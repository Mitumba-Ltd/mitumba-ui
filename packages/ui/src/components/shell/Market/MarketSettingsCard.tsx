import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { bodyFont, focusRing, heading } from '../internal/shared'
import { MarketTile } from './MarketPill'
import type { MarketSettingsCardProps } from './Market.types'

const { colors, radius, spacing, typography } = tokens

/** The "Your market" card in settings: the market, why it is the person's market, a Change action and other markets to browse. */
export function MarketSettingsCard({ market, secondary, whyText, onChange, labels }: MarketSettingsCardProps) {
  return (
    <Box component="section" aria-label={labels.title} sx={{ display: 'flex', flexDirection: 'column', gap: `${spacing.base}px`, fontFamily: bodyFont, color: colors.textPrimary }}>
      <Box sx={{ boxSizing: 'border-box', bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px`, p: `${spacing.xl}px` }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px` }}>
          <MarketTile market={market} size={44} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: 17, lineHeight: 1.2 }}>{market.name}</Box>
            {market.servedLabel ? <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{market.servedLabel}</Box> : null}
          </Box>
          <Box component="button" type="button" onClick={onChange} sx={{ m: 0, p: 0, minHeight: 44, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, '&:focus-visible': focusRing }}>
            {labels.change}
          </Box>
        </Box>
        <Box sx={{ mt: `${spacing.basePlus}px`, pt: `${spacing.basePlus}px`, borderTop: `1px solid ${colors.divider}`, fontSize: typography.fontSizes.base, lineHeight: 1.5, color: colors.textSecondary }}>{whyText}</Box>
      </Box>
      {secondary?.map((other) => (
        <Box key={other.code} sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, boxSizing: 'border-box', bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px`, p: `${spacing.lg}px` }}>
          <MarketTile market={other} size={44} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{other.name}</Box>
            {other.servedLabel ? <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{other.servedLabel}</Box> : null}
          </Box>
        </Box>
      ))}
    </Box>
  )
}
