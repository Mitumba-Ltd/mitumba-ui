import React, { useId, useMemo, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { ShellPanel } from '../internal/ShellPanel'
import { PHONE_QUERY, bodyFont, focusRing, heading } from '../internal/shared'
import { MarketTile } from './MarketPill'
import type { MarketChooserProps } from './Market.types'

const { colors, radius, sizes, spacing, typography } = tokens
/** The title's line box in px (18 px at a 1.2 line height), so the 44 px close control does not make the title row taller. */
const TITLE_LINE = Math.round(typography.fontSizes.lg * 1.2)

/**
 * The market chooser: a popover under the pill on a laptop, a bottom sheet on a phone. A `listbox` with arrow-key movement,
 * an optional search field for a long list, and a row marked "not orderable" for a browse-only market.
 */
export function MarketChooser({ open, onClose, anchorEl, markets, currentCode, onSelect, searchable, note, notePlacement = 'footer', labels }: MarketChooserProps) {
  const noteId = useId()
  const sheet = useMediaQuery(PHONE_QUERY) || !anchorEl
  const noteInHeader = notePlacement === 'header'
  const noteAtTop = noteInHeader && Boolean(note)
  const [query, setQuery] = useState('')
  const listRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? markets.filter((m) => m.name.toLowerCase().includes(q) || m.code.toLowerCase().includes(q)) : markets
  }, [markets, query])

  const options = () => [...(listRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [])]
  const move = (event: React.KeyboardEvent) => {
    const keys: Record<string, (at: number, n: number) => number> = {
      ArrowDown: (at, n) => Math.min(n - 1, at + 1),
      ArrowUp: (at) => Math.max(0, at - 1),
      Home: () => 0,
      End: (_, n) => n - 1,
    }
    const step = keys[event.key]
    if (!step) return
    const list = options()
    if (!list.length) return
    event.preventDefault()
    list[step(list.indexOf(document.activeElement as HTMLElement), list.length)]?.focus()
  }

  return (
    <ShellPanel open={open} onClose={onClose} anchorEl={anchorEl} label={labels.title} width={400} title={null} closeLabel={labels.close} describedBy={note ? noteId : undefined} contentOwnsHeader={noteInHeader && sheet}>
      <Box sx={{ fontFamily: bodyFont, color: colors.textPrimary }}>
        <Box sx={{ p: noteInHeader ? `${spacing.md}px ${spacing.base}px 0` : `${spacing.md}px ${spacing.base}px ${spacing.xs}px` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px` }}>
            <Box component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg, lineHeight: 1.2 }}>{labels.title}</Box>
            {noteInHeader && sheet ? (
              <Box
                component="button"
                type="button"
                aria-label={labels.close ?? 'Close'}
                onClick={onClose}
                sx={{ flex: 'none', width: sizes.tapTarget, height: sizes.tapTarget, my: `-${(sizes.tapTarget - TITLE_LINE) / 2}px`, display: 'grid', placeItems: 'center', border: 0, bgcolor: 'transparent', borderRadius: '50%', cursor: 'pointer', color: colors.textPrimary, '&:focus-visible': focusRing }}
              >
                <MaterialSymbol name="close" size={24} />
              </Box>
            ) : null}
          </Box>
          {noteAtTop ? <Box id={noteId} sx={{ mt: `${spacing.xs}px`, mb: `${searchable ? spacing.xs : spacing.base}px`, fontSize: typography.fontSizes.base, lineHeight: 1.4, color: colors.textSecondary }}>{note}</Box> : null}
        </Box>
        {searchable ? (
          <Box sx={{ p: `${spacing.md}px ${spacing.base}px` }}>
            <Box
              component="input"
              type="search"
              aria-label={labels.search}
              aria-controls={listId}
              placeholder={labels.search}
              value={query}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)}
              onKeyDown={(event: React.KeyboardEvent) => { if (event.key === 'ArrowDown') move(event) }}
              sx={{ boxSizing: 'border-box', width: '100%', height: 44, px: `${spacing.base}px`, border: `1px solid ${colors.border}`, borderRadius: `${radius.full}px`, bgcolor: colors.background, font: 'inherit', fontSize: typography.fontSizes.basePlus, color: colors.textPrimary, '&:focus-visible': focusRing }}
            />
          </Box>
        ) : null}
        <Box ref={listRef} id={listId} role="listbox" aria-label={labels.title} onKeyDown={move}>
          {shown.map((market) => {
            const current = market.code === currentCode
            return (
              <Box
                key={market.code}
                role="option"
                aria-selected={current}
                tabIndex={current || (!currentCode && market === shown[0]) ? 0 : -1}
                onClick={() => onSelect(market.code)}
                onKeyDown={(event: React.KeyboardEvent) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(market.code) } }}
                sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, minHeight: 64, px: `${spacing.base}px`, py: `${spacing.xs}px`, borderRadius: `${radius.lg}px`, boxSizing: 'border-box', cursor: 'pointer', bgcolor: current ? colors.greenLight : 'transparent', '&:hover': { bgcolor: current ? colors.greenLight : colors.background }, '&:focus-visible': { ...focusRing, outlineOffset: '-2px' } }}
              >
                <Box component="span" aria-hidden sx={{ width: 22, height: 22, flex: 'none', boxSizing: 'border-box', display: 'grid', placeItems: 'center', borderRadius: '50%', border: `2px solid ${current ? colors.greenDark : colors.border}` }}>
                  {current ? <Box component="span" sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: colors.greenDark }} /> : null}
                </Box>
                <MarketTile market={market} size={36} />
                <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
                  <Box component="span" sx={{ display: 'block', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.basePlus }}>{market.name}</Box>
                  {market.servedLabel || !market.orderable ? (
                    <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>
                      {market.servedLabel}{market.servedLabel && !market.orderable ? ' · ' : ''}{market.orderable ? '' : labels.notOrderable}
                    </Box>
                  ) : null}
                </Box>
                {current ? (
                  <>
                    <MaterialSymbol name="check" size={22} color={colors.greenDark} />
                    <Box component="span" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{labels.current}</Box>
                  </>
                ) : null}
                {market.orderable ? null : <MaterialSymbol name="schedule" size={20} color={colors.textSecondary} />}
              </Box>
            )
          })}
        </Box>
        {shown.length === 0 ? <Box role="status" sx={{ p: `${spacing.lg}px ${spacing.base}px`, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{labels.none}</Box> : null}
        {note && !noteInHeader ? <Box id={noteId} sx={{ p: `${spacing.md}px ${spacing.base}px ${spacing.xs}px`, fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{note}</Box> : null}
      </Box>
    </ShellPanel>
  )
}
