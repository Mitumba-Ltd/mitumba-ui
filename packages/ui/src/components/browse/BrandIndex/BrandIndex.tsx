/* eslint-disable react/jsx-props-no-spreading */
import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { BrandIndexProps } from './BrandIndex.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/** The brand page header and an A to Z index of brands: a jump bar of letters, then a heading and links for each letter. */
export function BrandIndex({ current, letters, activeLetter, onLetter, loading, labels, linkComponent }: BrandIndexProps) {
  const base = useId()
  const Link = (linkComponent ?? 'a') as React.ElementType
  const anchor = (letter: string) => `${base}-${letter}`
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
          <Box component="nav" aria-label={labels.jump} sx={{ position: 'sticky', top: 0, zIndex: tokens.zIndex.sticky, bgcolor: colors.surface, py: `${spacing.md}px`, display: 'flex', gap: `${spacing.xs}px`, overflowX: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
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
          {letters.filter((l) => l.brands.length > 0).map(({ letter, brands }) => (
            <Box key={letter} component="section" id={anchor(letter)} aria-labelledby={`${anchor(letter)}-h`} sx={{ scrollMarginTop: 72, mt: `${spacing.lg}px` }}>
              <Box id={`${anchor(letter)}-h`} component="h2" sx={{ m: 0, mb: `${spacing.md}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl }}>{letter}</Box>
              <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: `0 ${spacing.xl}px` }}>
                {brands.map((b) => (
                  <Box component="li" key={b.href}>
                    <Box component={Link} href={b.href} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: `${spacing.md}px`, minHeight: 44, color: 'inherit', textDecoration: 'none', fontSize: typography.fontSizes.base, '&:hover': { color: colors.greenDark }, '&:focus-visible': ring }}>
                      <span>{b.name}</span>
                      {b.countLabel ? <Box component="span" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{b.countLabel}</Box> : null}
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </>
      )}
    </Box>
  )
}
