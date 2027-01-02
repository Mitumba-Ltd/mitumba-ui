import React, { useCallback, useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ShelfProps } from './Shelf.types'

const { colors, radius, spacing, typography } = tokens
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const {heading} = typography.fontFamilies

function Arrow({ direction, disabled, label, onClick }: { direction: 'previous' | 'next'; disabled: boolean; label: string; onClick: () => void }) {
  return (
    <Box
      component="button"
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      sx={{ width: 36, height: 36, display: 'grid', placeItems: 'center', p: 0, borderRadius: '50%', border: `1px solid ${colors.border}`, bgcolor: colors.surface, color: colors.textPrimary, cursor: 'pointer', '&:disabled': { opacity: 0.4, cursor: 'default' }, '&:focus-visible': ring }}
    >
      <MaterialSymbol name={direction === 'previous' ? 'chevron_left' : 'chevron_right'} size={22} />
    </Box>
  )
}

/**
 * A titled row of cards that scrolls sideways: "See all" and arrow buttons on a laptop, a swipe row with a peek of the next card on a phone.
 * The row is a focusable scroll region (arrow keys scroll it); the cards stay in the tab order.
 */
export function Shelf({ title, subtitle, seeAll, children, cardWidth, header, loading, skeletonCount = 5, showArrows = true, linkComponent, labels }: ShelfProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const items = React.Children.toArray(children)
  const measure = useCallback(() => {
    const el = scroller.current
    if (!el) return
    setEdges({ start: el.scrollLeft <= 1, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 })
  }, [])
  useEffect(() => { measure() }, [measure, items.length, loading])
  const headingId = React.useId()

  if (!loading && items.length === 0) return null
  const by = (sign: 1 | -1) => {
    const el = scroller.current
    if (el) el.scrollBy({ left: sign * el.clientWidth, behavior: 'smooth' })
  }
  const slot = { flex: 'none', width: cardWidth ?? { xs: 150, md: 190 }, scrollSnapAlign: 'start' } as const
  const Link = (linkComponent ?? 'a') as React.ElementType

  return (
    <Box component="section" aria-labelledby={headingId} sx={{ minWidth: 0 }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: `${spacing.lg}px`, mb: `${spacing.base}px` }}>
        <Box sx={{ minWidth: 0 }}>
          <Box id={headingId} component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl, lineHeight: 1.25 }}>{title}</Box>
          {subtitle ? <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{subtitle}</Box> : null}
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, flex: 'none' }}>
          {seeAll ? (
            <Box component={Link} href={seeAll.href} sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, textDecoration: 'none', '&:hover': { textDecoration: 'underline' }, '&:focus-visible': ring }}>{seeAll.label}</Box>
          ) : null}
          {showArrows && items.length > 0 ? (
            <Box data-testid="shelf-arrows" sx={{ display: 'flex', gap: `${spacing.md}px`, '@media (hover: none)': { display: 'none' } }}>
              <Arrow direction="previous" label={labels.previous} disabled={edges.start} onClick={() => by(-1)} />
              <Arrow direction="next" label={labels.next} disabled={edges.end} onClick={() => by(1)} />
            </Box>
          ) : null}
        </Box>
      </Box>
      {header ? <Box sx={{ mb: `${spacing.base}px` }}>{header}</Box> : null}
      <Box
        ref={scroller}
        tabIndex={0}
        role="group"
        aria-label={title}
        onScroll={measure}
        onKeyDown={(event: React.KeyboardEvent<HTMLDivElement>) => {
          if (event.target !== event.currentTarget) return
          if (event.key === 'ArrowRight') { event.preventDefault(); scroller.current?.scrollBy({ left: 120 }) }
          if (event.key === 'ArrowLeft') { event.preventDefault(); scroller.current?.scrollBy({ left: -120 }) }
        }}
        sx={{ display: 'flex', gap: `${spacing.base}px`, overflowX: 'auto', scrollSnapType: { xs: 'x mandatory', md: 'none' }, scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' }, pb: `${spacing.xs}px`, '&:focus-visible': ring }}
      >
        {loading
          ? Array.from({ length: skeletonCount }, (_, i) => (
            <Box key={i} data-testid="shelf-skeleton" aria-hidden sx={{ ...slot, aspectRatio: '4 / 5', borderRadius: `${radius.lg}px`, bgcolor: colors.backgroundSunken }} />
          ))
          : items.map((child, i) => <Box key={(React.isValidElement(child) && child.key) || i} sx={slot}>{child}</Box>)}
      </Box>
    </Box>
  )
}
