import React, { useId, useState } from 'react'
import Box from '@mui/material/Box'
import Popover from '@mui/material/Popover'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { NotificationGroupProps, NotificationQuickTogglesProps } from './NotificationFeed.types'

const { colors, radius, shadows, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/** A group of notification rows with a heading and a count. Renders nothing without children. */
export function NotificationGroup({ title, count, tone = 'plain', children }: NotificationGroupProps) {
  const id = useId()
  if (React.Children.count(children) === 0) return null
  if (tone === 'needs-you') {
    return (
      <Box component="section" aria-labelledby={id} sx={{ bgcolor: colors.warningLight, borderRadius: `${radius.xl}px`, p: '14px 16px 16px' }}>
        <Box id={id} component="h2" sx={{ m: 0, mb: '10px', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.basePlus, color: colors.textPrimary }}><Box component="span" sx={{ color: colors.warningDark, display: 'inline-flex' }}><MaterialSymbol name="bolt" size={22} filled /></Box>{title}{count !== undefined ? ` (${count})` : ''}</Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>{children}</Box>
      </Box>
    )
  }
  if (tone === 'list') {
    return (
      <Box component="section" aria-labelledby={id} sx={{ bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px`, overflow: 'hidden' }}>
        <Box id={id} component="h2" sx={{ m: 0, p: '12px 16px', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.smPlus, letterSpacing: '0.5px', textTransform: 'uppercase', color: colors.textSecondary }}>{title}{count !== undefined ? ` (${count})` : ''}</Box>
        <Box>{children}</Box>
      </Box>
    )
  }
  return (
    <Box component="section" aria-labelledby={id} sx={{ display: 'grid', gap: `${spacing.md}px` }}>
      <Box id={id} component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md, color: colors.textPrimary }}>{title}{count !== undefined ? <Box component="span" sx={{ ml: `${spacing.md}px`, fontWeight: 600, color: colors.textSecondary }}>{count}</Box> : null}</Box>
      <Box sx={{ display: 'grid', gap: `${spacing.md}px` }}>{children}</Box>
    </Box>
  )
}

/** The gear in the notifications page header: a popover of quick switches and a link to every setting. */
export function NotificationQuickToggles({ toggles, onChange, settingsHref, linkComponent, labels }: NotificationQuickTogglesProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const Link = (linkComponent ?? 'a') as React.ElementType
  return (
    <>
      <Box component="button" type="button" aria-label={labels.title} aria-haspopup="dialog" aria-expanded={Boolean(anchor)} onClick={(e: React.MouseEvent<HTMLElement>) => setAnchor(e.currentTarget)} sx={{ width: 44, height: 44, display: 'grid', placeItems: 'center', p: 0, border: 0, borderRadius: '50%', bgcolor: 'transparent', cursor: 'pointer', color: colors.textPrimary, '&:hover': { bgcolor: colors.background }, '&:focus-visible': ring }}><MaterialSymbol name="settings" size={24} /></Box>
      <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }} slotProps={{ paper: { role: 'dialog', 'aria-label': labels.title, sx: { mt: `${spacing.xs}px`, width: 320, maxWidth: 'calc(100vw - 24px)', p: `${spacing.md}px`, borderRadius: `${radius.xl}px`, boxShadow: shadows.deep, border: `1px solid ${colors.divider}` } } }}>
        <Box component="h2" sx={{ m: 0, p: `${spacing.md}px ${spacing.base}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg }}>{labels.title}</Box>
        {toggles.map((t) => (
          <Box key={t.id} component="label" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px`, minHeight: 48, px: `${spacing.base}px`, fontSize: typography.fontSizes.base, cursor: 'pointer' }}>
            {t.label}
            <Box component="input" type="checkbox" role="switch" checked={t.checked} onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(t.id, e.target.checked)} sx={{ width: 20, height: 20, m: 0, accentColor: colors.greenDark, '&:focus-visible': ring }} />
          </Box>
        ))}
        <Box component={Link} href={settingsHref} sx={{ display: 'flex', alignItems: 'center', minHeight: 44, px: `${spacing.base}px`, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, '&:focus-visible': ring }}>{labels.allSettings}</Box>
      </Popover>
    </>
  )
}
