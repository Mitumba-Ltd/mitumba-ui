import React from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Badge from '@mui/material/Badge'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import type { BoxProps } from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { CountBadge } from '../../data/StatusChip'
import type { ProfileNavListProps, ProfileNavItem, ProfileNavGroup } from './ProfileNavList.types'

function NavRow({ item, isLast, grouped = false }: { item: ProfileNavItem; isLast: boolean; grouped?: boolean }): React.ReactElement {
  const isInteractive = Boolean(item.href) || Boolean(item.onClick)
  const current: 'page' | undefined = item.active ? 'page' : undefined

  const rowSx: BoxProps['sx'] = {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    gap: `${tokens.spacing.base}px`,
    px: `${tokens.spacing.lg}px`,
    py: `${tokens.spacing.base}px`,
    textAlign: 'left',
    appearance: 'none',
    border: 'none',
    background: 'transparent',
    color: 'inherit',
    textDecoration: 'none',
    cursor: isInteractive ? 'pointer' : 'default',
    boxSizing: 'border-box',
    borderBottom: !isLast ? `1px solid ${tokens.colors.divider}` : 'none',
    transition: tokens.motion.transitions.interaction,
    '&:hover': isInteractive ? { bgcolor: tokens.colors.background } : {},
    ...(grouped
      ? {
        // Grouped look (the phone settings list): 13 px vertical padding is a plain dimension, no token has it.
        px: `${tokens.spacing.basePlus}px`,
        py: '13px',
        minHeight: 48,
        borderBottom: 'none',
        '&:active': { bgcolor: tokens.colors.background },
        '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: -2 },
      }
      : {}),
  }
  const danger = grouped && item.tone === 'danger'

  const inner = (
    <>
      {/* Icon */}
      <Box aria-hidden sx={{ color: danger ? tokens.colors.error : tokens.colors.textSecondary, display: 'flex', fontSize: grouped ? 21 : 22 }}>
        {item.icon}
      </Box>

      {/* Label */}
      <Typography
        component="span"
        sx={{
          flex: 1,
          fontSize: grouped ? 14.5 : tokens.typography.fontSizes.base,
          fontWeight: tokens.typography.fontWeights.semibold,
          color: danger ? tokens.colors.error : tokens.colors.textPrimary,
        }}
      >
        {item.label}
      </Typography>

      {/* Badge */}
      {grouped && !danger && item.badge != null && item.badge > 0 && (
        <CountBadge count={item.badge} tone="warn" size={20} label={item.badgeLabel ?? `${item.badge}`} />
      )}
      {!grouped && item.badge != null && item.badge > 0 && (
        <Badge
          badgeContent={item.badge}
          color="primary"
          aria-label={`${item.badge} unread`}
          sx={{ '& .MuiBadge-badge': { fontSize: 10, minWidth: 18, height: 18 } }}
        />
      )}

      {/* Chevron */}
      {isInteractive && !grouped && (
        <ChevronRightIcon aria-hidden sx={{ fontSize: 18, color: tokens.colors.textDisabled }} />
      )}
      {isInteractive && grouped && <Box aria-hidden component="span" sx={{ display: 'flex', color: tokens.colors.textTertiary }}><MaterialSymbol name="chevron_right" size={20} /></Box>}
    </>
  )

  if (item.href) {
    const LinkComponent = item.linkComponent
    if (LinkComponent) {
      return (
        <LinkComponent href={item.href}>
          <Box component="span" onClick={item.onClick} sx={rowSx} aria-current={current}>
            {inner}
          </Box>
        </LinkComponent>
      )
    }
    return (
      <Box component="a" href={item.href} onClick={item.onClick} sx={rowSx} aria-current={current}>
        {inner}
      </Box>
    )
  }

  if (item.onClick) {
    return (
      <Box component="button" type="button" onClick={item.onClick} sx={rowSx} aria-current={current}>
        {inner}
      </Box>
    )
  }

  return (
    <Box sx={rowSx}>
      {inner}
    </Box>
  )
}

function NavGroup({ group }: { group: ProfileNavGroup }): React.ReactElement {
  const labelId = React.useId()
  const { eyebrow } = tokens.typography.textStyles
  return (
    <Box component="nav" aria-labelledby={labelId}>
      <Box id={labelId} sx={{ mb: `${tokens.spacing.md}px`, fontFamily: eyebrow.fontFamily, fontSize: eyebrow.fontSize, fontWeight: eyebrow.fontWeight, letterSpacing: eyebrow.letterSpacing, textTransform: 'uppercase', lineHeight: 1.2, color: tokens.colors.textSecondary }}>{group.label}</Box>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, bgcolor: tokens.colors.white, borderRadius: `${tokens.radius.card}px`, border: `1px solid ${tokens.colors.divider}`, overflow: 'hidden' }}>
        {group.items.map((item, index) => (
          <Box component="li" key={item.label} sx={index > 0 ? { borderTop: `1px solid ${tokens.colors.divider}` } : undefined}>
            <NavRow item={item} isLast={index === group.items.length - 1} grouped />
          </Box>
        ))}
      </Box>
    </Box>
  )
}

/**
 * ProfileNavList — navigation list with icons, labels, and optional badges.
 * Matches CartItem card design: tokens.radius.lg, border, shadow.
 * Rendered as a labelled <nav> landmark wrapping a <ul>; each row is an
 * <li> containing a native anchor (href) or button (callback) so keyboard
 * support and `aria-current` come from the platform.
 */
export function ProfileNavList({ items, groups, ariaLabel = 'Account', sx }: ProfileNavListProps) {
  if (groups && groups.length > 0) {
    return (
      <Box sx={[{ display: 'grid', gap: `${tokens.spacing.basePlus}px` }, ...(Array.isArray(sx) ? sx : [sx])]}>
        {groups.map((group) => <NavGroup key={group.label} group={group} />)}
      </Box>
    )
  }
  return (
    <Box
      component="nav"
      aria-label={ariaLabel}
      sx={[
        {
          bgcolor: tokens.colors.surface,
          borderRadius: `${tokens.radius.lg}px`,
          border: `1px solid ${tokens.colors.divider}`,
          boxShadow: tokens.shadows.card,
          overflow: 'hidden',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {items.map((item, index) => (
          <Box component="li" key={item.label}>
            <NavRow item={item} isLast={index === items.length - 1} />
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default ProfileNavList
