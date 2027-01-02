/* eslint-disable react/jsx-props-no-spreading -- link props come from the app's link component */
import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { ShellPanel } from '../internal/ShellPanel'
import { bodyFont, heading, linkAttrs } from '../internal/shared'
import { PanelHeading, PanelNote, SkeletonRows, textButtonSx } from './PanelParts'
import type { NotificationsPanelProps } from './HeaderPanels.types'

const { colors, radius, spacing, typography } = tokens

/**
 * The notifications panel: a title with the unread count as text, Mark all as read, the rows the app passes, and See all.
 * Loading shows skeleton rows, an error shows its message and Retry, and an empty list says what comes next.
 */
export function NotificationsPanel({
  open, onClose, anchorEl, items, unread, showUnreadCount = false, seeAllHref, onMarkAllRead, loading, error, linkComponent, labels,
}: NotificationsPanelProps) {
  const hasItems = React.Children.count(items) > 0
  let body: React.ReactNode
  if (error) {
    body = (
      <Box role="alert" sx={{ px: `${spacing.base}px`, py: `${spacing.xl}px`, textAlign: 'center', fontSize: typography.fontSizes.base, color: colors.textPrimary }}>
        <Box sx={{ mb: `${spacing.md}px` }}>{error.message}</Box>
        <Box component="button" type="button" onClick={error.onRetry} sx={textButtonSx}>{labels.retry ?? 'Retry'}</Box>
      </Box>
    )
  } else if (loading) {
    body = <SkeletonRows round />
  } else if (!hasItems) {
    body = <PanelNote role="status">{labels.empty}</PanelNote>
  } else {
    body = <Box sx={{ display: 'flex', flexDirection: 'column', gap: `${spacing.xxs}px` }}>{items}</Box>
  }
  return (
    <ShellPanel open={open} onClose={onClose} anchorEl={anchorEl} label={labels.title} title={null} closeLabel={labels.close} width={400}>
      <Box sx={{ fontFamily: bodyFont, color: colors.textPrimary }}>
        <PanelHeading
          title={(
            <>
              {labels.title}
              {showUnreadCount && unread > 0 ? <Box component="span" sx={{ minWidth: 22, height: 22, px: `${spacing.sm}px`, boxSizing: 'border-box', borderRadius: '11px', bgcolor: colors.greenDark, color: colors.white, fontSize: typography.fontSizes.sm, display: 'inline-grid', placeItems: 'center' }}>{unread}</Box> : null}
            </>
          )}
          trailing={onMarkAllRead && unread > 0 ? <Box component="button" type="button" onClick={onMarkAllRead} sx={textButtonSx}>{labels.markAll}</Box> : null}
        />
        {body}
        <Box sx={{ height: 1, bgcolor: colors.divider, mx: `${spacing.base}px`, mt: `${spacing.sm}px` }} />
        <Box sx={{ textAlign: 'center', p: `${spacing.xs}px` }}>
          <Box {...linkAttrs(seeAllHref, linkComponent)} sx={{ ...textButtonSx, display: 'inline-flex', alignItems: 'center', px: `${spacing.base}px`, fontSize: typography.fontSizes.base, textDecoration: 'none', borderRadius: `${radius.lg}px`, fontFamily: heading }}>{labels.seeAll}</Box>
        </Box>
      </Box>
    </ShellPanel>
  )
}
