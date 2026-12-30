import React from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import IconButton from '@mui/material/IconButton'
import Badge from '@mui/material/Badge'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useTheme } from '@mui/material/styles'
import MinimizeIcon from '@mui/icons-material/Remove'
import OpenInFullIcon from '@mui/icons-material/OpenInFull'
import CloseIcon from '@mui/icons-material/Close'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { FloatingChatDockProps } from './FloatingChatDock.types'

const DOCK_WIDTH = 360
const DOCK_HEIGHT = 520
/** Breathing room kept between the expanded dock and whatever sits above it. */
const TOP_GAP = tokens.spacing.sm

/**
 * FloatingChatDock — persistent bottom-right chat window for desktop.
 * Pure presentation chrome; renders children (ChatThread) in expanded body.
 * Hidden on mobile (<md breakpoint).
 */
export function FloatingChatDock({
  open,
  title,
  subtitle,
  avatarUrl,
  minimized,
  onToggleMinimize,
  onClose,
  unreadCount,
  onBack,
  titleLevel,
  headerStyle = 'thread',
  announcement,
  threadId,
  dialogLabel,
  returnFocusRef,
  focusOnThreadChange = false,
  zIndex,
  topInset = 0,
  children,
}: FloatingChatDockProps) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const titleRef = React.useRef<HTMLElement>(null)
  const previousOpen = React.useRef(open)
  const previousThreadId = React.useRef(threadId)
  const inbox = headerStyle === 'inbox'
  const titleComponent = (titleLevel ? `h${titleLevel}` : 'p') as React.ElementType

  React.useEffect(() => {
    if (previousOpen.current && !open) returnFocusRef?.current?.focus()
    previousOpen.current = open
  }, [open, returnFocusRef])

  React.useEffect(() => {
    if (!focusOnThreadChange) {
      previousThreadId.current = threadId
      return
    }
    if (open && !minimized && previousThreadId.current !== threadId) {
      titleRef.current?.focus()
      previousThreadId.current = threadId
    }
  }, [focusOnThreadChange, minimized, open, threadId])

  if (!open || isMobile) return null

  return (
    <Box
      role="dialog"
      aria-modal="false"
      aria-label={dialogLabel ?? `Chat with ${title}`}
      sx={{
        position: 'fixed',
        bottom: `${tokens.spacing.lg}px`,
        right: `${tokens.spacing.lg}px`,
        width: DOCK_WIDTH,
        height: minimized ? 'auto' : DOCK_HEIGHT,
        // Never taller than the room under the app's top bar (and the notch), so the header of the dock stays visible.
        maxHeight: `calc(100dvh - ${typeof topInset === 'number' ? `${topInset}px` : topInset} - env(safe-area-inset-top, 0px) - ${TOP_GAP}px - ${tokens.spacing.lg}px - env(safe-area-inset-bottom, 0px))`,
        // MUI's scale, not the token scale: apps stack their app bar and drawers with theme.zIndex, so the dock sits
        // just under modals (1300) and above the app bar (1100) and drawer (1200) unless the app says otherwise.
        zIndex: zIndex ?? theme.zIndex.modal - 1,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: `${tokens.radius.xl}px ${tokens.radius.xl}px ${minimized || inbox ? `${tokens.radius.xl}px ${tokens.radius.xl}px` : '0 0'}`,
        overflow: 'hidden',
        boxShadow: tokens.shadows.deep,
        border: `1px solid ${tokens.colors.divider}`,
        bgcolor: tokens.colors.surface,
        transition: 'height 0.25s ease-in-out',
      }}
    >
      {/* Header */}
      <Box
        onClick={minimized ? onToggleMinimize : undefined}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: `${tokens.spacing.sm}px`,
          px: `${inbox ? tokens.spacing.lg : tokens.spacing.base}px`,
          py: `${inbox ? tokens.spacing.base : tokens.spacing.md}px`,
          bgcolor: tokens.colors.green,
          cursor: minimized ? 'pointer' : 'default',
          flexShrink: 0,
        }}
      >
        {onBack && (
          <IconButton
            aria-label="Back"
            onClick={(e) => { e.stopPropagation(); onBack() }}
            size="small"
            sx={{ color: tokens.colors.textOnGreen, mr: '-4px', '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' } }}
          >
            <ChevronLeftIcon sx={{ fontSize: 20 }} />
          </IconButton>
        )}

        {inbox ? (
          <Box component="span" aria-hidden sx={{ width: 32, height: 32, flex: 'none', borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.2)', display: 'grid', placeItems: 'center', color: tokens.colors.textOnGreen }}>
            <MaterialSymbol name="chat_bubble" size={18} filled />
          </Box>
        ) : (
        <Badge
          badgeContent={minimized ? unreadCount : 0}
          color="error"
          sx={{ '& .MuiBadge-badge': { fontSize: 10, minWidth: 16, height: 16 } }}
        >
          <Avatar src={avatarUrl} alt={title} sx={{ width: 32, height: 32 }}>
            {title[0]}
          </Avatar>
        </Badge>
        )}

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            ref={titleRef}
            tabIndex={-1}
            component={titleComponent}
            sx={{
              fontSize: inbox ? tokens.typography.fontSizes.basePlus : tokens.typography.fontSizes.sm,
              fontWeight: inbox ? 800 : tokens.typography.fontWeights.bold,
              ...(inbox ? { fontFamily: tokens.typography.fontFamilies.heading } : {}),
              color: tokens.colors.textOnGreen,
              lineHeight: 1.2,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              '&:focus-visible': { outline: `2px solid ${tokens.colors.textOnGreen}`, outlineOffset: 2 },
            }}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography
              sx={{
                fontSize: tokens.typography.fontSizes.xs,
                color: 'rgba(255,255,255,0.8)',
                lineHeight: 1,
                mt: '1px',
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>

        {inbox && unreadCount ? (
          <Box component="span" sx={{ minWidth: 22, height: 22, px: `${tokens.spacing.sm}px`, boxSizing: 'border-box', borderRadius: '11px', bgcolor: tokens.colors.white, color: tokens.colors.greenDark, fontFamily: tokens.typography.fontFamilies.heading, fontSize: tokens.typography.fontSizes.sm, fontWeight: 800, display: 'grid', placeItems: 'center' }}>
            {unreadCount}
          </Box>
        ) : null}

        <IconButton
          aria-label={minimized ? 'Expand chat' : 'Minimize chat'}
          aria-expanded={!minimized}
          onClick={(e) => { e.stopPropagation(); onToggleMinimize() }}
          size="small"
          sx={{ color: tokens.colors.textOnGreen, '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' } }}
        >
          {minimized ? <OpenInFullIcon sx={{ fontSize: 16 }} /> : <MinimizeIcon sx={{ fontSize: 18 }} />}
        </IconButton>

        <IconButton
          aria-label="Close chat"
          onClick={(e) => { e.stopPropagation(); onClose() }}
          size="small"
          sx={{ color: tokens.colors.textOnGreen, '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' } }}
        >
          <CloseIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>

      {/* Body — expanded only */}
      {!minimized && (
        <Box key={threadId ?? 'legacy-thread'} sx={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          {children}
        </Box>
      )}

      {/* Single non-repeating polite live region for controlled announcements */}
      <Box
        role="status"
        aria-live="polite"
        sx={{ position: 'absolute', width: 1, height: 1, p: 0, m: '-1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 }}
      >
        {announcement ?? ''}
      </Box>
    </Box>
  )
}

export default FloatingChatDock
