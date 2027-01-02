/* eslint-disable react/jsx-props-no-spreading -- link props come from the app's link component */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { bodyFont, focusRing, heading, linkAttrs, useWidth } from '../internal/shared'
import type { CategoryTabsHeaderProps } from './CategoryTabsHeader.types'

const { colors, radius, shadows, spacing, typography, zIndex } = tokens

// Plain dimensions from the chosen design (round 1, option B, scrolled): a 56 px bar, a 48 px tab row, 40 px phone chips.
const BAR = 56
const ROW = 48
const CHIP = 40
const SEARCH_MAX = 480
const COMPACT_BELOW = 768
const FADE = 32
const SCROLL_STEP = 240

const SLOT_ORDER = ['market', 'saved', 'messages', 'notifications', 'cart', 'account'] as const

/**
 * The shell once the page is scrolled (round 1, option B): a thin bar with the logo mark, search and the header slots, and a
 * row of category tabs under it. Pure presentation: the app owns the scroll listener and decides which header is mounted.
 */
export function CategoryTabsHeader({
  logo, tabs, activeTabId, search, slots, linkComponent, onTabSelect, trailingLink, compact: compactProp, labels,
}: CategoryTabsHeaderProps) {
  const rootRef = useRef<HTMLElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)
  const width = useWidth(rootRef)
  const compact = compactProp ?? (width !== null && width < COMPACT_BELOW)
  const [edges, setEdges] = useState({ start: false, end: false })

  const measure = useCallback(() => {
    const el = rowRef.current
    if (!el) return
    setEdges({ start: el.scrollLeft > 1, end: el.scrollLeft + el.clientWidth < el.scrollWidth - 1 })
  }, [])
  useEffect(measure, [measure, tabs, compact, width])

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
    if (!keys.includes(event.key)) return
    const items = [...(rowRef.current?.querySelectorAll<HTMLElement>('a[href]') ?? [])]
    const at = items.indexOf(document.activeElement as HTMLElement)
    if (at < 0) return
    event.preventDefault()
    let next = at
    if (event.key === 'ArrowRight') next = Math.min(items.length - 1, at + 1)
    if (event.key === 'ArrowLeft') next = Math.max(0, at - 1)
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = items.length - 1
    items[next]?.focus()
  }

  const tabRow = (
    <Box sx={{ position: 'relative', flex: 1, minWidth: 0 }}>
      <Box
        ref={rowRef}
        component="nav"
        aria-label={labels.tabsLabel}
        onScroll={measure}
        onKeyDown={onKeyDown}
        sx={{
          display: 'flex', alignItems: compact ? 'flex-start' : 'center', gap: compact ? `${spacing.md}px` : 0, overflowX: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' },
          height: compact ? CHIP + spacing.xs + spacing.md : ROW, pt: compact ? `${spacing.xs}px` : 0,
          px: compact ? `${spacing.lg}px` : `${spacing.lgPlus}px`,
          boxSizing: 'border-box',
        }}
      >
        {tabs.map((tab) => {
          const active = tab.id === activeTabId
          const shared = { flex: 'none', display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap', textDecoration: 'none', fontFamily: heading, fontSize: compact ? typography.fontSizes.base : 14.5, '&:focus-visible': focusRing } as const
          return (
            <Box
              key={tab.id}
              {...linkAttrs(tab.href, linkComponent)}
              aria-current={active ? 'page' : undefined}
              onClick={() => onTabSelect?.(tab.id)}
              sx={compact
                ? { ...shared, height: CHIP, px: `${spacing.lg}px`, borderRadius: `${radius.full}px`, fontWeight: 700, bgcolor: active ? colors.greenDark : colors.background, color: active ? colors.white : colors.textPrimary }
                : { ...shared, height: ROW, px: `${spacing.basePlus}px`, fontWeight: active ? 800 : 600, color: active ? colors.greenDark : colors.textPrimary, boxShadow: active ? `inset 0 -3px 0 ${colors.greenDark}` : 'none', '&:hover': { color: colors.greenDark } }}
            >
              {tab.label}
              {tab.hasMenu && !compact ? <MaterialSymbol name="expand_more" size={18} /> : null}
            </Box>
          )
        })}
      </Box>
      {edges.start ? <Box aria-hidden data-fade="start" sx={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: FADE, pointerEvents: 'none', background: `linear-gradient(90deg, ${colors.surface}, transparent)` }} /> : null}
      {edges.end ? (
        <>
          <Box aria-hidden data-fade="end" sx={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: FADE, pointerEvents: 'none', background: `linear-gradient(270deg, ${colors.surface}, transparent)` }} />
          {!compact ? (
            <Box
              component="button"
              type="button"
              aria-label={labels.more}
              onClick={() => rowRef.current?.scrollBy({ left: SCROLL_STEP, behavior: 'smooth' })}
              sx={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', width: 44, height: 44, display: 'grid', placeItems: 'center', border: 0, borderRadius: '50%', bgcolor: colors.surface, color: colors.textPrimary, cursor: 'pointer', '&:focus-visible': focusRing }}
            >
              <MaterialSymbol name="chevron_right" size={24} />
            </Box>
          ) : null}
        </>
      ) : null}
    </Box>
  )

  return (
    <Box
      ref={rootRef}
      component="header"
      sx={{ position: 'relative', zIndex: zIndex.sticky, bgcolor: colors.surface, fontFamily: bodyFont, color: colors.textPrimary, boxShadow: shadows.card }}
    >
      <Box sx={{ height: BAR, display: 'flex', alignItems: 'center', gap: compact ? `${spacing.xs}px` : `${spacing.lg}px`, pl: compact ? `${spacing.lg}px` : `${spacing.xxxl}px`, pr: compact ? `${spacing.xs}px` : `${spacing.xxxl}px`, boxSizing: 'border-box' }}>
        {logo}
        <Box sx={{ flex: 1, minWidth: 0, maxWidth: compact ? 'none' : SEARCH_MAX }}>{search}</Box>
        {compact ? null : <Box sx={{ flex: 1, minWidth: 0 }} />}
        {(compact ? (['notifications', 'cart'] as const) : SLOT_ORDER).map((key) => (slots[key] ? <React.Fragment key={key}>{slots[key]}</React.Fragment> : null))}
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', borderBottom: `1px solid ${colors.divider}`, bgcolor: colors.surface, pr: !compact && trailingLink ? `${spacing.xxxl}px` : 0 }}>
        {tabRow}
        {trailingLink && !compact ? (
          <Box
            {...linkAttrs(trailingLink.href, linkComponent)}
            sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', minHeight: 44, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, textDecoration: 'none', whiteSpace: 'nowrap', '&:focus-visible': focusRing }}
          >
            {trailingLink.label}
          </Box>
        ) : null}
      </Box>
    </Box>
  )
}
