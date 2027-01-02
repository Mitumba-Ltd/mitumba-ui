/* eslint-disable react/jsx-props-no-spreading */
import React, { useEffect, useId, useState } from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { SegmentedTabs } from '../../navigation/SegmentedTabs'
import type { BrandIndexProps } from './BrandIndex.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const KEY = 'mitumba:brand-index-layout'
type Layout = 'letters' | 'grid'

function readSaved(key: string): Layout | null {
  try {
    const v = typeof window === 'undefined' ? null : window.localStorage.getItem(key)
    return v === 'letters' || v === 'grid' ? v : null
  } catch { return null }
}

/**
 * The brand page header and an index of brands as tiles. The reader picks A to Z sections or one grid with the small toggle; the choice is
 * kept on the device. Both views have the sticky letter bar and the same tile.
 */
export function BrandIndex({ current, letters, activeLetter, onLetter, loading, labels, linkComponent, layout, onLayoutChange, showViewToggle = true, layoutStorageKey = KEY }: BrandIndexProps) {
  const base = useId()
  const Link = (linkComponent ?? 'a') as React.ElementType
  const laptop = useMediaQuery(`(min-width:${tokens.breakpoints.md}px)`)
  const [saved, setSaved] = useState<Layout | null>(null)
  useEffect(() => { setSaved(readSaved(layoutStorageKey)) }, [layoutStorageKey])
  const view: Layout = layout ?? saved ?? (laptop ? 'letters' : 'grid')
  const choose = (next: string) => {
    const v = next as Layout
    setSaved(v)
    try { window.localStorage.setItem(layoutStorageKey, v) } catch { /* private mode: the choice lasts until reload */ }
    onLayoutChange?.(v)
  }
  const anchor = (letter: string) => `${base}-${letter}`
  const navRef = React.useRef<HTMLElement>(null)
  const onBarKey = (e: React.KeyboardEvent<HTMLElement>) => {
    const links = Array.from(navRef.current?.querySelectorAll<HTMLElement>('a[href]') ?? [])
    const at = links.indexOf(e.target as HTMLElement)
    if (at < 0) return
    let to = -1
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = (at + 1) % links.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = (at - 1 + links.length) % links.length
    else if (e.key === 'Home') to = 0
    else if (e.key === 'End') to = links.length - 1
    if (to < 0) return
    e.preventDefault()
    links[to].focus()
  }
  const tile = (b: { name: string; href: string; countLabel?: string }) => (
    <Box component="li" key={b.href}>
      <Box component={Link} href={b.href} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: `${spacing.md}px`, minHeight: 46, px: '14px', boxSizing: 'border-box', bgcolor: colors.white, border: `1px solid ${colors.divider}`, borderRadius: '12px', color: 'inherit', textDecoration: 'none', '&:hover': { borderColor: colors.greenDark }, '&:focus-visible': ring }}>
        <Box component="span" sx={{ fontFamily: heading, fontWeight: 700, fontSize: 15 }}>{b.name}</Box>
        {b.countLabel ? <Box component="span" sx={{ fontSize: 13, color: colors.textSecondary }}>{b.countLabel}</Box> : null}
      </Box>
    </Box>
  )
  const gridSx = { m: 0, p: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' }, gap: '8px' } as const
  const shown = letters.filter((l) => l.brands.length > 0)
  return (
    <Box component="section" aria-label={labels.title} sx={{ fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      {current ? (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, mb: `${spacing.lg}px` }}>
          {current.logoUrl ? <Box component="img" src={current.logoUrl} alt="" sx={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover' }} /> : null}
          <Box>
            <Box component="h1" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xxxl }}>{current.name}</Box>
            {current.countLabel ? <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{current.countLabel}</Box> : null}
          </Box>
        </Box>
      ) : null}
      {loading ? (
        <Box aria-hidden data-testid="brand-skeleton">{[0, 1, 2, 3].map((i) => <Box key={i} sx={{ height: 20, mb: `${spacing.base}px`, width: `${80 - i * 12}%`, borderRadius: `${radius.sm}px`, bgcolor: colors.backgroundSunken }} />)}</Box>
      ) : (
        <>
          <Box sx={{ position: 'sticky', top: 0, zIndex: tokens.zIndex.sticky, bgcolor: colors.background, py: `${spacing.md}px`, display: 'flex', alignItems: 'center', gap: `${spacing.base}px` }}>
            <Box component="nav" ref={navRef} aria-label={labels.jump} onKeyDown={onBarKey} sx={{ flex: 1, minWidth: 0, display: 'flex', gap: `${spacing.xs}px`, overflowX: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
              {letters.map(({ letter, brands }) => {
                const empty = brands.length === 0
                const on = letter === activeLetter
                return (
                  <Box
                    key={letter}
                    component={empty ? 'span' : 'a'}
                    href={empty ? undefined : `#${anchor(letter)}`}
                    aria-disabled={empty || undefined}
                    aria-current={on ? 'true' : undefined}
                    onClick={empty ? undefined : () => onLetter?.(letter)}
                    sx={{ flex: 'none', minWidth: 44, height: 44, boxSizing: 'border-box', display: 'inline-grid', placeItems: 'center', borderRadius: `${radius.full}px`, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, textDecoration: 'none', cursor: empty ? 'default' : 'pointer', opacity: empty ? 0.35 : 1, bgcolor: on ? colors.greenDark : colors.greenLight, color: on ? colors.surface : colors.greenDark, '&:focus-visible': ring }}
                  >
                    {letter}
                  </Box>
                )
              })}
            </Box>
            {showViewToggle ? (
              <SegmentedTabs label={labels.view ?? 'View'} appearance="pill" value={view} onChange={choose} tabs={[{ value: 'letters', label: labels.viewLetters ?? 'A to Z' }, { value: 'grid', label: labels.viewGrid ?? 'Grid' }]} />
            ) : null}
          </Box>
          {view === 'letters' ? shown.map(({ letter, brands }) => (
            <Box key={letter} component="section" id={anchor(letter)} aria-labelledby={`${anchor(letter)}-h`} sx={{ scrollMarginTop: 72, mt: `${spacing.lg}px` }}>
              <Box id={`${anchor(letter)}-h`} component="h2" sx={{ m: 0, mb: `${spacing.md}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl }}>{letter}</Box>
              <Box component="ul" sx={gridSx}>{brands.map(tile)}</Box>
            </Box>
          )) : (
            <Box component="ul" data-testid="brand-grid" sx={{ ...gridSx, mt: `${spacing.md}px` }}>
              {shown.map(({ letter, brands }) => (
                <React.Fragment key={letter}>
                  <Box component="li" id={anchor(letter)} aria-labelledby={`${anchor(letter)}-h`} sx={{ gridColumn: '1 / -1', scrollMarginTop: 72, display: 'flex', alignItems: 'center', gap: '10px', mt: '8px' }}>
                    <Box id={`${anchor(letter)}-h`} component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: 13, color: colors.textSecondary }}>{letter}</Box>
                    <Box aria-hidden sx={{ flex: 1, height: 1, bgcolor: colors.divider }} />
                  </Box>
                  {brands.map(tile)}
                </React.Fragment>
              ))}
            </Box>
          )}
        </>
      )}
    </Box>
  )
}
