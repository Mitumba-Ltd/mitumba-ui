/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import Box from '@mui/material/Box'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { SavedSearchListProps, SavedSearchRow } from './SavedSearchList.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

type RowProps = { row: SavedSearchRow } & Pick<SavedSearchListProps, 'onToggleAlerts' | 'onDelete' | 'onRename' | 'labels' | 'linkComponent'>

function Row({ row, onToggleAlerts, onDelete, onRename, labels, linkComponent }: RowProps) {
  const Link = (linkComponent ?? 'a') as React.ElementType
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [renaming, setRenaming] = useState(false)
  const [draft, setDraft] = useState(row.title)
  return (
    <Box component="li" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.divider}`, bgcolor: row.newCount ? colors.greenLight : colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        {renaming ? (
          <Box component="form" onSubmit={(e: React.FormEvent) => { e.preventDefault(); onRename?.(row.id, draft.trim() || row.title); setRenaming(false) }} sx={{ display: 'flex', gap: `${spacing.md}px` }}>
            <Box component="input" aria-label={labels.renamePrompt ?? labels.rename} value={draft} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)} sx={{ flex: 1, minWidth: 0, height: 44, boxSizing: 'border-box', px: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.border}`, font: 'inherit', '&:focus-visible': ring }} />
            <Box component="button" type="submit" sx={{ minHeight: 44, px: `${spacing.lg}px`, border: 0, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark, color: colors.surface, cursor: 'pointer', fontWeight: 700, '&:focus-visible': ring }}>{labels.rename}</Box>
          </Box>
        ) : (
          <Box component={Link} href={row.href} sx={{ display: 'block', color: 'inherit', textDecoration: 'none', '&:focus-visible': ring }}>
            <Box component="span" sx={{ display: 'block', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.basePlus }}>{row.title}</Box>
            {row.filtersLabel ? <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{row.filtersLabel}</Box> : null}
            {row.newCount ? <Box component="span" data-testid="new-matches" sx={{ display: 'block', mt: `${spacing.xs}px`, fontSize: typography.fontSizes.base, fontWeight: 700, color: colors.greenDark }}>{labels.newMatches(row.newCount)}</Box> : null}
          </Box>
        )}
      </Box>
      <Box component="button" type="button" role="switch" aria-checked={row.alertsOn} aria-label={`${labels.alerts}: ${row.title}`} onClick={() => onToggleAlerts(row.id, !row.alertsOn)} sx={{ position: 'relative', flex: 'none', width: 44, height: 26, p: 0, border: 0, borderRadius: `${radius.full}px`, bgcolor: row.alertsOn ? colors.greenDark : colors.border, cursor: 'pointer', transition: 'background-color 0.15s', '&::before': { content: '""', position: 'absolute', top: 3, left: row.alertsOn ? 21 : 3, width: 20, height: 20, borderRadius: '50%', bgcolor: colors.surface, transition: 'left 0.15s' }, '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 44, transform: 'translateY(-50%)' }, '&:focus-visible': ring }} />
      <Box component="button" type="button" aria-haspopup="menu" aria-expanded={Boolean(anchor)} aria-label={`${labels.menu}: ${row.title}`} onClick={(e: React.MouseEvent<HTMLElement>) => setAnchor(e.currentTarget)} sx={{ flex: 'none', width: 44, height: 44, display: 'grid', placeItems: 'center', p: 0, border: 0, borderRadius: '50%', bgcolor: 'transparent', cursor: 'pointer', color: colors.textPrimary, '&:hover': { bgcolor: colors.background }, '&:focus-visible': ring }}><MaterialSymbol name="more_vert" size={22} /></Box>
      <Menu open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)}>
        <MenuItem component={Link} href={row.href} onClick={() => setAnchor(null)}>{row.title}</MenuItem>
        {onRename ? <MenuItem onClick={() => { setAnchor(null); setDraft(row.title); setRenaming(true) }}>{labels.rename}</MenuItem> : null}
        <MenuItem onClick={() => { setAnchor(null); onDelete(row.id) }} sx={{ color: colors.error }}>{labels.delete}</MenuItem>
      </Menu>
    </Box>
  )
}

/** Saved searches: the query, its filters as text, new matches since the last visit, an alerts switch and a menu (open, rename, delete). */
export function SavedSearchList(props: SavedSearchListProps) {
  const { rows, emptyState, loading, onToggleAlerts, onDelete, onRename, labels, linkComponent } = props
  if (loading) return <Box aria-hidden data-testid="saved-search-skeleton">{[0, 1, 2].map((i) => <Box key={i} sx={{ height: 72, mb: `${spacing.md}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.backgroundSunken }} />)}</Box>
  if (rows.length === 0) return emptyState ? <Box>{emptyState}</Box> : null
  return <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.md}px` }}>{rows.map((row) => <Row key={row.id} row={row} onToggleAlerts={onToggleAlerts} onDelete={onDelete} onRename={onRename} labels={labels} linkComponent={linkComponent} />)}</Box>
}
