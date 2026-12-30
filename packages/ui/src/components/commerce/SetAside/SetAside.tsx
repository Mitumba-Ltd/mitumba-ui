import React, { useId, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { FoldedRowProps, SetAsideListProps } from './SetAside.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/** The "Saved for later" row at the top of the cart: a one-line summary that unfolds to the saved lines. A disclosure. */
export function FoldedRow({ title, summary, count, defaultOpen = false, children }: FoldedRowProps) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  return (
    <Box sx={{ border: `1px solid ${colors.divider}`, borderRadius: `${radius.lg}px`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box component="h3" sx={{ m: 0 }}>
        <Box component="button" type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} sx={{ boxSizing: 'border-box', width: '100%', minHeight: 56, display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, px: `${spacing.lg}px`, border: 0, bgcolor: 'transparent', cursor: 'pointer', textAlign: 'start', color: 'inherit', '&:focus-visible': { ...ring, outlineOffset: '-2px' } }}>
          <Box component="span" sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base }}>{title}{count !== undefined ? ` (${count})` : ''}</Box>
          {summary && !open ? <Box component="span" sx={{ flex: 1, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{summary}</Box> : <Box component="span" sx={{ flex: 1 }} />}
          <MaterialSymbol name={open ? 'expand_less' : 'expand_more'} size={24} />
        </Box>
      </Box>
      <Box id={id} hidden={!open} sx={{ p: open ? `0 ${spacing.base}px ${spacing.base}px` : 0, display: open ? 'grid' : 'none', gap: `${spacing.md}px` }}>{open ? children : null}</Box>
    </Box>
  )
}

/** The block at the bottom of the cart for pieces that cannot be ordered: each with its reason in text and a way on. Renders nothing when empty. */
export function SetAsideList({ title, items }: SetAsideListProps) {
  const id = useId()
  if (items.length === 0) return null
  return (
    <Box component="section" aria-labelledby={id} sx={{ fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box id={id} component="h3" sx={{ m: 0, mb: `${spacing.md}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{title}</Box>
      <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.md}px` }}>
        {items.map((item) => (
          <Box component="li" key={item.id} data-tone={item.tone} sx={{ display: 'grid', gap: `${spacing.md}px`, p: `${spacing.md}px`, borderRadius: `${radius.lg}px`, bgcolor: item.tone === 'error' ? colors.errorLight : colors.warningLight }}>
            {item.node}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px`, px: `${spacing.xs}px` }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, fontSize: typography.fontSizes.base, fontWeight: 700, color: item.tone === 'error' ? colors.errorDark : colors.warningDark }}>
                <MaterialSymbol name={item.tone === 'error' ? 'error' : 'warning'} size={18} filled />{item.reason}
              </Box>
              {item.action ? <Box component="button" type="button" onClick={item.action.onClick} sx={{ minHeight: 44, px: `${spacing.base}px`, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, '&:focus-visible': ring }}>{item.action.label}</Box> : null}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
