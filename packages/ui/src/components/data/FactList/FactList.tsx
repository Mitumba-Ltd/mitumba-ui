import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { FactListProps } from './FactList.types'

const { colors, spacing, radius } = tokens
const { fontFamilies, fontWeights } = tokens.typography

/*
 * Values from the chosen design as plain dimensions: the label is 14 px at line height 1.3 (`textStyles.body`
 * is 14.5 px at 1.45) and the value is 14 px at line height 1.3 (`textStyles.label` is at 1.2).
 */
const text = { fontFamily: fontFamilies.body, fontSize: 14, lineHeight: 1.3 } as const

/** Rows of an icon, a label and a value in a grey box: what was matched, what is verified, what is in review. */
export function FactList({ items, 'aria-label': ariaLabel, look = 'rows', title }: FactListProps) {
  if (look === 'icons') {
    const tone = { neutral: colors.textSecondary, error: colors.errorDark, success: colors.greenDark }
    return (
      <Box component="section" aria-label={ariaLabel ?? title} sx={{ boxSizing: 'border-box', p: '20px', bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px` }}>
        {title ? <Box component="h3" sx={{ m: 0, mb: '8px', fontFamily: fontFamilies.heading, fontWeight: fontWeights.bold, fontSize: tokens.typography.fontSizes.xs, letterSpacing: '0.5px', textTransform: 'uppercase', color: colors.textSecondary }}>{title}</Box> : null}
        <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid' }}>
          {items.map((item) => (
            <Box component="li" key={item.label} sx={{ display: 'flex', alignItems: 'flex-start', gap: '10px', py: '6px', fontFamily: fontFamilies.body, fontSize: 15, lineHeight: '20px', color: colors.textPrimary }}>
              <MaterialSymbol name={item.icon} size={20} color={tone[item.tone ?? 'neutral']} />
              <Box component="span" sx={{ flex: 1, minWidth: 0 }}>{item.label}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    )
  }
  if (look === 'tiles') {
    return (
      <Box component="dl" aria-label={ariaLabel ?? title} sx={{ m: 0, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: '14px', rowGap: '16px' }}>
        {items.map((item) => (
          <Box key={`${item.label}-${item.value}`} sx={{ display: 'grid', gridTemplateColumns: '22px minmax(0, 1fr)', gridTemplateAreas: '"icon value" "icon label"', columnGap: '10px', alignItems: 'center', minWidth: 0 }}>
            <Box component="dt" sx={{ display: 'contents' }}>
              <Box component="span" sx={{ gridArea: 'icon', display: 'inline-flex' }}><MaterialSymbol name={item.icon} size={22} color={colors.textSecondary} /></Box>
              <Box component="span" sx={{ gridArea: 'label', fontFamily: fontFamilies.body, fontSize: 12, color: colors.textSecondary }}>{item.label}</Box>
            </Box>
            <Box component="dd" sx={{ gridArea: 'value', m: 0, fontFamily: fontFamilies.body, fontSize: 14, fontWeight: fontWeights.bold, color: colors.textPrimary, overflowWrap: 'anywhere' }}>{item.value}</Box>
          </Box>
        ))}
      </Box>
    )
  }
  return (
    <Box
      component="dl"
      aria-label={ariaLabel}
      sx={{
        display: 'grid',
        gap: `${spacing.base}px`,
        m: 0,
        py: `${spacing.lg}px`,
        px: `${spacing.lgPlus}px`,
        borderRadius: `${radius.card}px`,
        bgcolor: colors.background,
        border: `1px solid ${colors.divider}`,
        boxSizing: 'border-box',
      }}
    >
      {items.map((item) => (
        <Box
          key={`${item.label}-${item.value}`}
          sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: `${spacing.base}px`, rowGap: `${spacing.xs}px` }}
        >
          <MaterialSymbol name={item.icon} size={21} color={colors.textSecondary} />
          <Box component="dt" sx={{ ...text, flex: '1 1 0', minWidth: 'min-content', fontWeight: fontWeights.medium, color: colors.textSecondary }}>
            {item.label}
          </Box>
          <Box
            component="dd"
            sx={{ ...text, m: 0, flex: '0 1 auto', maxWidth: '100%', minWidth: 0, fontWeight: fontWeights.bold, color: colors.textPrimary, textAlign: 'right', overflowWrap: 'anywhere' }}
          >
            {item.value}
          </Box>
        </Box>
      ))}
    </Box>
  )
}

export default FactList
