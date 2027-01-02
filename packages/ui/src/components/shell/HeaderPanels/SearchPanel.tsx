/* eslint-disable react/jsx-props-no-spreading -- link props come from the app's link component */
import React, { useEffect, useId } from 'react'
import Box from '@mui/material/Box'
import Popper from '@mui/material/Popper'
import ClickAwayListener from '@mui/material/ClickAwayListener'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { bodyFont, focusRing, heading, linkAttrs } from '../internal/shared'
import { SkeletonRows, Thumb, rowSx, textButtonSx } from './PanelParts'
import type { SearchPanelItem, SearchPanelProps, SearchPanelSection } from './HeaderPanels.types'

const { colors, radius, shadows, sizes, spacing, typography, zIndex } = tokens

/** The DOM id of an item of a `SearchPanel`, for the field's `aria-activedescendant`. */
export const searchPanelOptionId = (panelId: string, itemId: string) => `${panelId}-${itemId}`

const WIDTH = 600

/** The typed part of a suggestion in bold. */
function Highlight({ label, query }: { label: string; query: string }) {
  const q = query.trim()
  const at = q ? label.toLowerCase().indexOf(q.toLowerCase()) : -1
  if (at < 0) return <span>{label}</span>
  return (
    <>
      {label.slice(0, at)}
      <b>{label.slice(at, at + q.length)}</b>
      {label.slice(at + q.length)}
    </>
  )
}

/**
 * The search panel under the header field: typed (queries, categories, shops) or empty (recent, popular). It is a `listbox`
 * the field points at with `aria-controls` and `aria-activedescendant`; focus stays in the field, so the panel is not modal.
 */
export function SearchPanel({
  open, onClose, anchorEl, query, sections, typedLook = 'chips', activeItemId, id, onClearRecent, loading, linkComponent, labels,
}: SearchPanelProps) {
  const generated = useId()
  const listId = id ?? generated

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const optionProps = (item: SearchPanelItem) => ({
    ...linkAttrs(item.href, linkComponent),
    id: searchPanelOptionId(listId, item.id),
    role: 'option',
    tabIndex: -1,
    'aria-selected': item.id === activeItemId,
  })
  const active = (item: SearchPanelItem) => (item.id === activeItemId ? { bgcolor: colors.greenLight } : {})

  const rows = typedLook === 'rows' && query.trim() !== ''
  const renderSuggestRows = (section: SearchPanelSection) => section.items.map((item) => {
    let lead: React.ReactNode = <MaterialSymbol name="search" size={22} color={colors.textSecondary} />
    if (section.id !== 'queries') {
      const round = { width: sizes.suggestionThumb, height: sizes.suggestionThumb, flex: 'none', borderRadius: '50%' } as const
      if (item.imageUrl || !item.initials) {
        lead = (
          <Box component="span" aria-hidden sx={{ ...round, bgcolor: colors.backgroundSunken, overflow: 'hidden', display: 'inline-block' }}>
            {item.imageUrl ? <Box component="img" src={item.imageUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /> : null}
          </Box>
        )
      } else {
        lead = <Box component="span" aria-hidden sx={{ ...round, bgcolor: colors.greenLight, color: colors.greenDark, display: 'grid', placeItems: 'center', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.smPlus }}>{item.initials}</Box>
      }
    }
    return (
      <Box key={item.id} {...optionProps(item)} sx={{ ...rowSx, minHeight: sizes.searchField, ...active(item) }}>
        {lead}
        <Box component="span" sx={{ flex: 1, minWidth: 0, fontSize: typography.fontSizes.basePlus }}>
          {section.id === 'queries' ? <Highlight label={item.label} query={query} /> : item.label}
          {item.meta || item.rating ? <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{[item.meta, item.rating].filter(Boolean).join(' · ')}</Box> : null}
        </Box>
      </Box>
    )
  })

  const renderItems = (section: SearchPanelSection) => {
    if (rows && (section.id === 'queries' || section.id === 'categories' || section.id === 'shops')) return renderSuggestRows(section)
    if (section.id === 'categories') {
      return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: `${spacing.md}px`, px: `${spacing.base}px`, pt: `${spacing.xs}px`, pb: `${spacing.md}px` }}>
          {section.items.map((item) => (
            <Box
              key={item.id}
              {...optionProps(item)}
              sx={{ display: 'inline-flex', alignItems: 'center', gap: `${spacing.md}px`, minHeight: 44, boxSizing: 'border-box', pl: `${spacing.sm}px`, pr: `${spacing.basePlus}px`, border: `1px solid ${colors.border}`, borderRadius: `${radius.full}px`, color: colors.textPrimary, textDecoration: 'none', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, whiteSpace: 'nowrap', '&:focus-visible': focusRing, ...active(item) }}
            >
              <Thumb src={item.imageUrl} size={32} round />
              {item.label}
            </Box>
          ))}
        </Box>
      )
    }
    return section.items.map((item) => {
      let lead: React.ReactNode = <MaterialSymbol name="search" size={22} color={colors.textSecondary} />
      if (section.id === 'recent') lead = <MaterialSymbol name="history" size={22} color={colors.textSecondary} />
      if (section.id === 'popular') lead = <MaterialSymbol name="trending_up" size={22} color={colors.textSecondary} />
      if (section.id === 'shops') lead = !item.imageUrl && item.initials ? <Box component="span" aria-hidden sx={{ width: 36, height: 36, flex: 'none', borderRadius: '50%', bgcolor: colors.greenLight, color: colors.greenDark, display: 'grid', placeItems: 'center', fontFamily: heading, fontWeight: 800, fontSize: 13 }}>{item.initials}</Box> : <Thumb src={item.imageUrl} size={36} round />
      const shop = section.id === 'shops'
      return (
        <Box key={item.id} {...optionProps(item)} sx={{ ...rowSx, minHeight: shop ? 56 : 48, ...active(item) }}>
          {lead}
          <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
            <Box component="span" sx={{ display: 'block', fontFamily: shop ? heading : bodyFont, fontWeight: shop ? 700 : 400, fontSize: typography.fontSizes.basePlus }}>
              {section.id === 'queries' ? <Highlight label={item.label} query={query} /> : item.label}
            </Box>
            {item.meta || item.rating ? <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{item.meta}{item.rating ? <>{item.meta ? ' · ' : ''}<MaterialSymbol name="star" size={14} filled color={colors.earth} />{item.rating}</> : null}</Box> : null}
          </Box>
          {section.id === 'recent' ? <MaterialSymbol name="north_west" size={18} color={colors.textSecondary} /> : null}
          {shop ? <MaterialSymbol name="chevron_right" size={20} color={colors.textSecondary} /> : null}
        </Box>
      )
    })
  }

  const nonEmpty = sections.filter((s) => s.items.length > 0)
  return (
    <Popper
      open={open && Boolean(anchorEl)}
      anchorEl={anchorEl}
      placement="bottom-start"
      style={{ zIndex: zIndex.tooltip }}
      modifiers={[{ name: 'offset', options: { offset: [0, 8] } }]}
    >
      <ClickAwayListener onClickAway={(event) => { if (!anchorEl?.contains(event.target as Node)) onClose() }}>
        <Box
          sx={{ width: WIDTH, maxWidth: 'calc(100vw - 16px)', maxHeight: 'calc(100vh - 140px)', overflowY: 'auto', boxSizing: 'border-box', p: `${spacing.md}px`, bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px`, boxShadow: shadows.deep, fontFamily: bodyFont, color: colors.textPrimary }}
        >
          {loading ? <SkeletonRows count={3} round /> : null}
          {!loading && nonEmpty.length === 0 ? <Box role="status" sx={{ px: `${spacing.base}px`, py: `${spacing.xl}px`, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{labels.empty}</Box> : null}
          <Box id={listId} role="listbox" aria-label={labels.list ?? 'Suggestions'} hidden={loading || nonEmpty.length === 0}>
            {nonEmpty.map((section) => (
              <Box key={section.id} role="group" aria-label={section.title || section.id}>
                {section.title ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: `${spacing.base}px`, pt: `${rows ? spacing.mdPlus : spacing.base}px`, pb: `${spacing.xs}px` }}>
                    <Box component="span" sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.sm, letterSpacing: '0.6px', textTransform: 'uppercase', color: colors.textSecondary }}>{section.title}</Box>
                    {section.id === 'recent' && onClearRecent ? <Box component="button" type="button" onClick={onClearRecent} sx={textButtonSx}>{labels.clear}</Box> : null}
                  </Box>
                ) : null}
                {renderItems(section)}
              </Box>
            ))}
          </Box>
        </Box>
      </ClickAwayListener>
    </Popper>
  )
}
