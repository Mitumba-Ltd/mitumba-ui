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

function NavRow({ item, isLast, grouped = false, settings = false, data = false }: { item: ProfileNavItem; isLast: boolean; grouped?: boolean; settings?: boolean; data?: boolean }): React.ReactElement {
  const hasAction = settings && Boolean(item.action)
  let dataPad = '6px'
  if (data) dataPad = hasAction ? '8px' : '4px'
  const isInteractive = !hasAction && (Boolean(item.href) || Boolean(item.onClick))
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
    ...(settings
      ? {
        // Settings look: a 56 px row with 6 px above and below, 14 px between the parts (plain dimensions from the design).
        px: 0,
        py: dataPad,
        gap: '14px',
        minHeight: 56,
        borderBottom: 'none',
        '&:hover': isInteractive ? { bgcolor: 'transparent' } : {},
        '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2, borderRadius: `${tokens.radius.md}px` },
      }
      : {}),
  }
  const danger = (grouped || settings) && item.tone === 'danger'
  const titleDanger = danger && !data

  const inner = settings ? (
    <>
      <Box aria-hidden sx={{ width: 44, height: 44, borderRadius: '12px', flex: 'none', display: 'grid', placeItems: 'center', bgcolor: danger ? tokens.colors.errorLight : tokens.colors.greenLight, color: danger ? tokens.colors.errorDark : tokens.colors.greenDark, '& svg': { fontSize: 22 } }}>
        {item.icon}
      </Box>
      <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
        <Typography component="span" sx={{ display: 'block', fontFamily: tokens.typography.fontFamilies.heading, fontSize: 15, fontWeight: 700, color: titleDanger ? tokens.colors.errorDark : tokens.colors.textPrimary }}>
          {item.label}
        </Typography>
        {item.description ? (
          <Typography component="span" sx={{ display: 'block', fontFamily: tokens.typography.fontFamilies.body, fontSize: 13.5, lineHeight: 1.4, color: tokens.colors.textSecondary }}>
            {item.description}
          </Typography>
        ) : null}
      </Box>
      {item.badge != null && item.badge > 0 && !danger && (
        <Box component="span" aria-label={item.badgeLabel ?? `${item.badge}`} sx={{ minWidth: 24, height: 24, px: '6px', boxSizing: 'border-box', borderRadius: '12px', bgcolor: tokens.colors.greenDark, color: tokens.colors.white, fontFamily: tokens.typography.fontFamilies.heading, fontSize: 12, fontWeight: 800, display: 'grid', placeItems: 'center' }}>
          {item.badge}
        </Box>
      )}
      {hasAction && item.action && (
        <Box
          component="button"
          type="button"
          onClick={item.action.onAction}
          aria-label={`${item.action.label}: ${item.label}`}
          sx={{
            flex: 'none', height: 36, px: '14px', boxSizing: 'border-box', borderRadius: `${tokens.radius.full}px`, border: `${data ? 1 : 1.5}px solid ${tokens.colors.greenDark}`,
            bgcolor: tokens.colors.surface, color: tokens.colors.greenDark, fontFamily: tokens.typography.fontFamilies.heading, fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap', cursor: 'pointer',
            '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 },
          }}
        >
          {item.action.label}
        </Box>
      )}
      {isInteractive && <Box aria-hidden component="span" sx={{ display: 'flex', color: tokens.colors.textSecondary }}><MaterialSymbol name="chevron_right" size={22} /></Box>}
    </>
  ) : (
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

  if (item.href && !hasAction) {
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

  if (item.onClick && !hasAction) {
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

function NavGroup({ group, settings = false }: { group: ProfileNavGroup; settings?: boolean }): React.ReactElement {
  const labelId = React.useId()
  const { eyebrow } = tokens.typography.textStyles
  return (
    <Box component="nav" aria-labelledby={labelId}>
      <Box id={labelId} sx={{ mb: settings ? '10px' : `${tokens.spacing.md}px`, fontFamily: eyebrow.fontFamily, fontSize: eyebrow.fontSize, fontWeight: eyebrow.fontWeight, letterSpacing: eyebrow.letterSpacing, textTransform: 'uppercase', lineHeight: 1.2, color: tokens.colors.textSecondary }}>{group.label}</Box>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, bgcolor: tokens.colors.white, borderRadius: `${tokens.radius.card}px`, border: `1px solid ${tokens.colors.divider}`, overflow: 'hidden', ...(settings ? { borderRadius: '16px', px: '16px', py: '4px' } : {}) }}>
        {group.items.map((item, index) => (
          <Box component="li" key={item.label} sx={index > 0 ? { borderTop: `1px solid ${tokens.colors.divider}` } : undefined}>
            <NavRow item={item} isLast={index === group.items.length - 1} grouped settings={settings} />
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
export function ProfileNavList({ items, groups, appearance = 'default', ariaLabel = 'Account', sx }: ProfileNavListProps) {
  const data = appearance === 'data'
  const settings = appearance === 'settings' || data
  if (settings && !(groups && groups.length > 0)) {
    return (
      <Box component="nav" aria-label={ariaLabel} sx={[{ bgcolor: tokens.colors.white, borderRadius: '16px', border: `1px solid ${tokens.colors.divider}`, px: data ? 0 : '16px', py: data ? 0 : '4px', overflow: data ? 'hidden' : undefined }, ...(Array.isArray(sx) ? sx : [sx])]}>
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {items.map((item, index) => (
            <Box component="li" key={item.label} sx={index > 0 ? { borderTop: `1px solid ${tokens.colors.divider}` } : undefined}>
              <NavRow item={item} isLast={index === items.length - 1} grouped settings data={data} />
            </Box>
          ))}
        </Box>
      </Box>
    )
  }
  if (groups && groups.length > 0) {
    return (
      <Box sx={[{ display: 'grid', gap: `${tokens.spacing.basePlus}px` }, ...(Array.isArray(sx) ? sx : [sx])]}>
        {groups.map((group) => <NavGroup key={group.label} group={group} settings={settings} />)}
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
