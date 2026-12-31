import React, { useId, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { FoldedRowProps, SetAsideListProps } from './SetAside.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/** The "Saved for later" row at the top of the cart: a one-line summary that unfolds to the saved lines. A disclosure. */
export function FoldedRow({ title, summary, count, defaultOpen = false, children, look = 'default', icon = 'bookmark', photos }: FoldedRowProps) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  if (look === 'marketplace') {
    return (
      <Box sx={{ border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary, px: `${spacing.lg}px`, pt: open ? '4px' : '8px', pb: '8px' }}>
        <Box component="h3" sx={{ m: 0 }}>
          <Box component="button" type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} sx={{ boxSizing: 'border-box', width: '100%', minHeight: open ? 56 : 48, display: 'flex', alignItems: 'center', gap: '12px', p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', textAlign: 'start', color: 'inherit', '&:focus-visible': { ...ring, outlineOffset: '2px' } }}>
            <Box component="span" sx={{ display: 'inline-flex', color: colors.greenDark }}><MaterialSymbol name={icon} size={22} filled /></Box>
            <Box component="span" sx={{ flex: 1, minWidth: 0, fontFamily: heading, fontWeight: 800, fontSize: 15 }}>{title}{count !== undefined ? ` (${count})` : ''}</Box>
            {!open && photos && photos.length > 0 ? (
              <Box component="span" aria-hidden sx={{ display: 'flex', pl: '8px' }}>
                {photos.slice(0, 4).map((ph) => <Box key={ph.url} component="img" src={ph.url} alt="" sx={{ width: 32, height: 32, ml: '-8px', borderRadius: '50%', border: `2px solid ${colors.surface}`, boxSizing: 'border-box', objectFit: 'cover', bgcolor: colors.background }} />)}
              </Box>
            ) : null}
            {!open && summary ? <Box component="span" sx={{ fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{summary}</Box> : null}
            <MaterialSymbol name={open ? 'expand_less' : 'expand_more'} size={24} />
          </Box>
        </Box>
        <Box id={id} hidden={!open} sx={{ display: open ? 'block' : 'none' }}>{open ? children : null}</Box>
      </Box>
    )
  }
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
export function SetAsideList({ title, items, look = 'default', onSaveAll, saveAllLabel = 'Save all for later' }: SetAsideListProps) {
  const id = useId()
  if (items.length === 0) return null
  if (look === 'marketplace') {
    return (
      <Box component="section" aria-labelledby={id} sx={{ px: { xs: '14px', sm: '24px' }, py: '4px', borderRadius: `${radius.xl}px`, border: `1px dashed ${colors.border}`, bgcolor: colors.background, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px', minHeight: 52 }}>
          <Box component="span" sx={{ display: 'inline-flex', color: colors.textSecondary }}><MaterialSymbol name="block" size={20} /></Box>
          <Box id={id} component="h3" sx={{ m: 0, flex: 1, fontFamily: heading, fontWeight: 800, fontSize: 14 }}>{title} ({items.length})</Box>
          {onSaveAll ? <Box component="button" type="button" onClick={onSaveAll} sx={{ minHeight: 44, p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: 14, color: colors.greenDark, whiteSpace: 'nowrap', '&:focus-visible': ring }}>{saveAllLabel}</Box> : null}
        </Box>
        <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none' }}>
          {items.map((item) => {
            const bad = item.tone === 'error'
            return (
              <Box component="li" key={item.id} data-tone={item.tone} sx={{ borderTop: `1px solid ${colors.divider}` }}>
                {item.node ?? (item.line ? (
                  <Box sx={{ display: 'flex', gap: { xs: '12px', sm: '16px' }, py: '16px' }}>
                    <Box component="img" src={item.line.imageUrl} alt="" sx={{ width: { xs: 80, sm: 96 }, height: { xs: 80, sm: 96 }, flex: 'none', borderRadius: '12px', objectFit: 'cover', bgcolor: colors.background, filter: bad ? 'grayscale(1)' : 'none', opacity: bad ? 0.6 : 1 }} />
                    <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <Box component="span" sx={{ fontSize: 15, fontWeight: 600, color: bad ? colors.textSecondary : colors.textPrimary, textDecoration: bad ? 'line-through' : 'none' }}>{item.line.title}</Box>
                        <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: '4px', height: 24, px: '10px', borderRadius: '12px', bgcolor: bad ? colors.errorLight : colors.warningLight, color: bad ? colors.errorDark : colors.warningText, fontFamily: heading, fontWeight: 700, fontSize: 12, whiteSpace: 'nowrap' }}><MaterialSymbol name={bad ? 'error' : 'schedule'} size={14} />{item.reason}</Box>
                      </Box>
                      {item.line.message ? <Box component="span" sx={{ fontSize: typography.fontSizes.sm, lineHeight: 1.45, color: colors.textSecondary }}>{item.line.message}</Box> : null}
                      {item.action ? <Box component="button" type="button" onClick={item.action.onClick} sx={{ alignSelf: 'flex-start', minHeight: 44, mt: '2px', px: '14px', borderRadius: `${radius.full}px`, border: `1.5px solid ${bad ? colors.errorDark : colors.greenDark}`, bgcolor: colors.surface, color: bad ? colors.errorDark : colors.greenDark, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.sm, cursor: 'pointer', whiteSpace: 'nowrap', '&:focus-visible': ring }}>{item.action.label}</Box> : null}
                    </Box>
                    <Box component="span" sx={{ fontFamily: heading, fontWeight: 700, fontSize: 15, whiteSpace: 'nowrap', color: colors.textDisabled, textDecoration: bad ? 'line-through' : 'none' }}>{item.line.priceLabel}</Box>
                  </Box>
                ) : null)}
              </Box>
            )
          })}
        </Box>
      </Box>
    )
  }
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
