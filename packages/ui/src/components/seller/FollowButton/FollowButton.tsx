import React, { useEffect, useId, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Popover from '@mui/material/Popover'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { FollowButtonProps } from './FollowButton.types'

const { colors, radius, shadows, sizes, spacing, typography } = tokens
const { heading } = { heading: typography.fontFamilies.heading }
const look = (following: boolean, compact: boolean) => {
  if (!following) return { bgcolor: colors.greenDark, color: colors.surface, border: compact ? 0 : `1px solid ${colors.greenDark}`, '&:hover': { bgcolor: colors.green } }
  if (compact) return { bgcolor: colors.surface, color: colors.textPrimary, border: `1.5px solid ${colors.border}` }
  return { bgcolor: colors.greenLight, color: colors.greenDark, border: `1px solid ${colors.greenDark}` }
}
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/**
 * Follow / Following. A toggle (`aria-pressed`) that only reports intent: the app owns the optimistic state.
 * With a `menu`, Following opens a menu of choices (the alert level, Unfollow) that closes on Escape.
 * Visible height 36 px (`sm`, `compact`) or 44 px (`md`); the hit area of `sm` grows to 44 px.
 */
export function FollowButton({ following, onFollow, onUnfollow, menu, onMenuSelect, signedOutPrompt, pending, size = 'md', shopName, labels }: FollowButtonProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const menuId = useId()
  const firstItem = useRef<HTMLElement | null>(null)
  const hasMenu = following && Boolean(menu && menu.length > 0)
  const compact = size === 'compact'
  const heights = { compact: sizes.followCompactHeight, sm: 36, md: 44 }
  const height = heights[size]
  const text = following ? labels.following : labels.follow
  const name = shopName ? `${text} ${shopName}` : text

  useEffect(() => { if (anchor) firstItem.current?.focus() }, [anchor])

  const click = (event: React.MouseEvent<HTMLElement>) => {
    if (pending) return
    if (!following) { (signedOutPrompt ?? onFollow)(); return }
    if (hasMenu) setAnchor(event.currentTarget)
    else onUnfollow()
  }
  const items = [...(menu ?? []), { id: '__unfollow', label: labels.unfollow, selected: false }]

  return (
    <>
      <Box
        component="button"
        type="button"
        aria-pressed={following}
        aria-haspopup={hasMenu ? 'menu' : undefined}
        aria-expanded={hasMenu ? Boolean(anchor) : undefined}
        aria-controls={hasMenu && anchor ? menuId : undefined}
        aria-busy={pending || undefined}
        aria-label={name}
        onClick={click}
        sx={{
          position: 'relative', boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: `${spacing.sm}px`, height, minWidth: compact ? sizes.followCompactMinWidth : 96, px: compact ? `${spacing.lg}px` : `${spacing.xl}px`, m: 0,
          borderRadius: `${radius.full}px`, cursor: pending ? 'progress' : 'pointer', opacity: pending ? 0.6 : 1, fontFamily: heading, fontWeight: 700, fontSize: compact ? typography.fontSizes.smPlus : typography.fontSizes.base, whiteSpace: 'nowrap',
          ...look(following, compact),
          '&:focus-visible': ring,
          '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 44, transform: 'translateY(-50%)' },
        }}
      >
        {following && !compact ? <MaterialSymbol name="check" size={18} /> : null}
        {text}
        {hasMenu ? <MaterialSymbol name="expand_more" size={18} /> : null}
      </Box>
      {hasMenu ? (
        <Popover
          open={Boolean(anchor)}
          anchorEl={anchor}
          onClose={() => setAnchor(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          slotProps={{ paper: { sx: { mt: `${spacing.xs}px`, minWidth: 220, borderRadius: `${radius.lg}px`, boxShadow: shadows.deep, border: `1px solid ${colors.divider}`, p: `${spacing.xs}px` } } }}
        >
          <Box id={menuId} role="menu" aria-label={name}>
            {items.map((item, index) => {
              const unfollow = item.id === '__unfollow'
              const radio = !unfollow
              return (
                <Box
                  key={item.id}
                  ref={index === 0 ? firstItem : undefined}
                  role={radio ? 'menuitemradio' : 'menuitem'}
                  aria-checked={radio ? Boolean(item.selected) : undefined}
                  tabIndex={0}
                  onClick={() => { setAnchor(null); if (unfollow) onUnfollow(); else onMenuSelect?.(item.id) }}
                  onKeyDown={(event: React.KeyboardEvent<HTMLElement>) => {
                    const list = [...(event.currentTarget.parentElement?.children ?? [])] as HTMLElement[]
                    const at = list.indexOf(event.currentTarget)
                    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.currentTarget.click() }
                    if (event.key === 'ArrowDown') { event.preventDefault(); list[(at + 1) % list.length]?.focus() }
                    if (event.key === 'ArrowUp') { event.preventDefault(); list[(at - 1 + list.length) % list.length]?.focus() }
                  }}
                  sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, minHeight: 44, px: `${spacing.base}px`, borderRadius: `${radius.md}px`, cursor: 'pointer', fontSize: typography.fontSizes.base, color: unfollow ? colors.textPrimary : colors.textPrimary, borderTop: unfollow ? `1px solid ${colors.divider}` : undefined, '&:hover': { bgcolor: colors.background }, '&:focus-visible': { ...ring, outlineOffset: '-2px' } }}
                >
                  <Box component="span" sx={{ width: 20, display: 'inline-grid', placeItems: 'center' }}>{item.selected ? <MaterialSymbol name="check" size={18} color={colors.greenDark} /> : null}</Box>
                  {item.label}
                </Box>
              )
            })}
          </Box>
        </Popover>
      ) : null}
    </>
  )
}
