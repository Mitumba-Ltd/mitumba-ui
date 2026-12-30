import React from 'react'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { CountBadge } from '../../data/StatusChip'
import type { NotificationBellProps } from './NotificationBell.types'

/** "99+" above 99, else the number. */
export function badgeText(count: number): string {
  return count > 99 ? '99+' : String(count)
}

/** The notifications bell with its unread badge. */
export function NotificationBell({ count, href, onClick, label = 'Notifications', size = 'medium', linkComponent, appearance = 'default' }: NotificationBellProps): React.ReactElement {
  const unread = Math.max(0, Math.floor(count))
  const accessible = unread > 0 ? `${label}, ${unread} unread` : label
  const shell = appearance === 'shell'
  const shellSx = {
    position: 'relative', width: 44, height: 44, flex: 'none', display: 'grid', placeItems: 'center', m: 0, p: 0, border: 0, borderRadius: '50%', bgcolor: 'transparent', color: tokens.colors.textPrimary, cursor: 'pointer', textDecoration: 'none',
    '&:hover': { bgcolor: tokens.colors.background }, '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: '2px' },
  } as const
  const shellIcon = (
    <>
      <MaterialSymbol name="notifications_none" size={24} />
      {unread > 0 ? <Box component="span" sx={{ position: 'absolute', top: 2, right: 0 }}><CountBadge count={unread} tone="unread" onIcon max={99} /></Box> : null}
    </>
  )
  const icon = (
    <Badge
      badgeContent={badgeText(unread)}
      invisible={unread === 0}
      sx={{ '& .MuiBadge-badge': { bgcolor: tokens.colors.error, color: tokens.colors.white, fontWeight: tokens.typography.fontWeights.semibold } }}
    >
      <NotificationsNoneIcon fontSize={size === 'small' ? 'small' : 'medium'} />
    </Badge>
  )

  const control = () => {
    if (shell) {
      return href !== undefined
        ? <Box component={linkComponent ?? 'a'} href={href} aria-label={accessible} sx={shellSx}>{shellIcon}</Box>
        : <Box component="button" type="button" aria-label={accessible} onClick={onClick} sx={shellSx}>{shellIcon}</Box>
    }
    return href !== undefined
      ? <IconButton color="inherit" size={size} aria-label={accessible} component={linkComponent ?? 'a'} href={href}>{icon}</IconButton>
      : <IconButton color="inherit" size={size} aria-label={accessible} onClick={onClick}>{icon}</IconButton>
  }

  return (
    <>
      {control()}
      {/* Announces count changes without moving focus. */}
      <Box component="span" aria-live="polite" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}>
        {unread > 0 ? `${unread} unread notifications` : ''}
      </Box>
    </>
  )
}

export default NotificationBell
