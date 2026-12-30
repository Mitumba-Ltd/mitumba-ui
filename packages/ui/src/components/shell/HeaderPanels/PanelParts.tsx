import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { bodyFont, focusRing, heading } from '../internal/shared'

const { colors, radius, spacing, typography } = tokens

export const rowSx = {
  display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, boxSizing: 'border-box', width: '100%', px: `${spacing.base}px`, py: `${spacing.xs}px`,
  borderRadius: `${radius.lg}px`, color: colors.textPrimary, textDecoration: 'none', '&:hover': { bgcolor: colors.background }, '&:focus-visible': { ...focusRing, outlineOffset: '-2px' },
} as const

/** A panel heading row: the title and an optional trailing node. */
export function PanelHeading({ title, trailing }: { title: React.ReactNode; trailing?: React.ReactNode }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px`, px: `${spacing.base}px`, py: `${spacing.md}px`, fontFamily: bodyFont }}>
      <Box component="h2" sx={{ m: 0, display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg, lineHeight: 1.2 }}>{title}</Box>
      {trailing}
    </Box>
  )
}

export const textButtonSx = {
  m: 0, p: 0, minHeight: 44, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.smPlus,
  color: colors.greenDark, '&:focus-visible': focusRing,
} as const

/** A line of quiet text: empty states and the like. */
export function PanelNote({ children, role }: { children: React.ReactNode; role?: 'status' | 'alert' }) {
  return <Box role={role} sx={{ px: `${spacing.base}px`, py: `${spacing.xl}px`, textAlign: 'center', fontFamily: bodyFont, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{children}</Box>
}

/** Placeholder rows while a panel loads. A soft pulse that stops under reduced motion. */
export function SkeletonRows({ count = 4, round }: { count?: number; round?: boolean }) {
  return (
    <Box aria-hidden data-testid="panel-skeleton" sx={{ '@keyframes shellPulse': { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.55 } }, '@media (prefers-reduced-motion: no-preference)': { '& > div': { animation: 'shellPulse 1.4s ease-in-out infinite' } } }}>
      {Array.from({ length: count }, (_, i) => (
        <Box key={i} sx={{ display: 'flex', gap: `${spacing.base}px`, px: `${spacing.base}px`, py: `${spacing.md}px` }}>
          <Box sx={{ width: round ? 44 : 56, height: round ? 44 : 56, flex: 'none', borderRadius: round ? '50%' : `${radius.thumb}px`, bgcolor: colors.backgroundSunken }} />
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: `${spacing.md}px`, justifyContent: 'center' }}>
            <Box sx={{ height: 12, width: '70%', borderRadius: `${radius.sm}px`, bgcolor: colors.backgroundSunken }} />
            <Box sx={{ height: 12, width: '40%', borderRadius: `${radius.sm}px`, bgcolor: colors.shimmer }} />
          </Box>
        </Box>
      ))}
    </Box>
  )
}

export function Thumb({ src, size = 56, round }: { src?: string; size?: number; round?: boolean }) {
  return <Box component="span" aria-hidden sx={{ width: size, height: size, flex: 'none', borderRadius: round ? '50%' : `${radius.thumb}px`, bgcolor: colors.backgroundSunken, overflow: 'hidden', display: 'inline-block' }}>
    {src ? <Box component="img" src={src} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /> : null}
  </Box>
}
