import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { KeyValueGridProps, KeyValueItem } from './KeyValueGrid.types'

const { colors, spacing, radius, typography } = tokens
const { fontFamilies } = typography

/*
 * Values from the chosen designs as plain dimensions: the column labels are 11.5 px (the request sets this size,
 * below the usual 12 px floor) at weight 600 and line height 1.2, the values 14 px / 800 / 1.2, the tile label
 * 12 px at line height 1, the tile value 13.5 px / 700 / 1.35, and the code is 22 px in the heading font with
 * .08em letter spacing. The gaps between a label and its value are 4 px (columns) and 6 px (tiles).
 */

const spaced = (value: string) => value.replace(/[^A-Za-z0-9]/g, '').split('').join(' ')

function Value({ item, tile }: { item: KeyValueItem; tile: boolean }) {
  const code = item.emphasis === 'code'
  if (code && typeof item.value === 'string') {
    return (
      <Box
        component="dd"
        sx={{ m: 0, mt: tile ? '6px' : 0, fontFamily: fontFamilies.heading, fontSize: 22, fontWeight: 800, lineHeight: 1.2, letterSpacing: '.08em', color: colors.textPrimary, overflowWrap: 'anywhere' }}
      >
        <span role="img" aria-label={spaced(item.value)}>{item.value}</span>
      </Box>
    )
  }
  if (tile) {
    return (
      <Box component="dd" sx={{ m: 0, mt: '6px', fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 700, lineHeight: 1.35, color: colors.textPrimary, overflowWrap: 'anywhere' }}>
        {item.value}
        {item.detail && (
          <Box component="span" sx={{ display: 'block', fontWeight: 500, color: colors.textSecondary }}>
            {item.detail}
          </Box>
        )}
      </Box>
    )
  }
  return (
    <Box component="dd" sx={{ m: 0, fontFamily: fontFamilies.body, fontSize: 14, fontWeight: 800, lineHeight: 1.2, color: colors.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
      {item.value}
    </Box>
  )
}

/** Facts shown as a label above its value, in equal columns or in tinted tiles (a collection code, a place). Display only. */
export function KeyValueGrid({ items, look = 'columns', columns, stackOnPhone = true }: KeyValueGridProps) {
  const tile = look === 'tiles'
  const iconTile = look === 'icon-tiles'
  const count = columns ?? (tile || iconTile ? 2 : Math.max(items.length, 1))
  const template = `repeat(${count}, minmax(0, 1fr))`
  return (
    <Box
      component="dl"
      sx={{
        display: 'grid',
        gridTemplateColumns: stackOnPhone ? { xs: '1fr', sm: template } : template,
        gap: iconTile ? '10px' : `${spacing.mdPlus}px`,
        m: 0,
      }}
    >
      {items.map((item) => (iconTile ? (
        <Box key={`${item.label}-${typeof item.value === 'string' ? item.value : ''}`} sx={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0, boxSizing: 'border-box', border: `1px solid ${colors.divider}`, borderRadius: '12px', px: '12px', py: '10px', bgcolor: colors.surface }}>
          {item.icon ? <Box aria-hidden sx={{ display: 'flex', flex: 'none', color: colors.textSecondary, '& svg': { fontSize: 22 } }}>{item.icon}</Box> : null}
          <Box sx={{ minWidth: 0 }}>
            <Box component="dt" sx={{ fontFamily: fontFamilies.body, fontSize: 12, lineHeight: 1.3, color: colors.textSecondary }}>{item.label}</Box>
            <Box component="dd" sx={{ m: 0, fontFamily: fontFamilies.heading, fontSize: 15, fontWeight: 800, lineHeight: 1.3, color: colors.textPrimary, overflowWrap: 'anywhere' }}>{item.value}</Box>
          </Box>
        </Box>
      ) : (
        <Box
          key={`${item.label}-${typeof item.value === 'string' ? item.value : ''}`}
          sx={
            tile
              ? { p: `${spacing.base}px ${spacing.basePlus}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.background, minWidth: 0 }
              : { display: 'grid', gap: `${spacing.xs}px`, minWidth: 0 }
          }
        >
          <Box
            component="dt"
            sx={{ fontFamily: fontFamilies.body, fontSize: tile ? 12 : 11.5, fontWeight: 600, lineHeight: tile ? 1 : 1.2, color: colors.textSecondary }}
          >
            {item.label}
          </Box>
          <Value item={item} tile={tile} />
        </Box>
      )))}
    </Box>
  )
}

export default KeyValueGrid
