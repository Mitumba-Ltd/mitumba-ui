/* eslint-disable react/jsx-props-no-spreading, @typescript-eslint/no-use-before-define */
import React from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined'
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined'
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined'
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined'
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined'
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined'
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { NotificationItemProps, NotificationLink } from './NotificationItem.types'

const ICONS: Record<string, React.ElementType> = {
  account: ShieldOutlinedIcon,
  orders: ShoppingBagOutlinedIcon,
  payments: PaymentsOutlinedIcon,
  messages: ChatBubbleOutlineIcon,
  store: StorefrontOutlinedIcon,
  deals: LocalOfferOutlinedIcon,
  announcements: CampaignOutlinedIcon,
  operations: AssignmentOutlinedIcon,
}

const MAX_ACTIONS = 2
/** WCAG 2.5.5 target size, so actions stay tappable on phones. */
const MIN_TAP_TARGET = 44

/** "just now", "5 min ago", "3 h ago", "2 d ago", then the date. */
export function relativeTime(iso: string, now: Date): string {
  const at = new Date(iso)
  const seconds = Math.round((now.getTime() - at.getTime()) / 1000)
  if (Number.isNaN(seconds)) return ''
  if (seconds < 60) return 'just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`
  if (seconds < 86_400) return `${Math.floor(seconds / 3600)} h ago`
  if (seconds < 7 * 86_400) return `${Math.floor(seconds / 86_400)} d ago`
  return at.toLocaleDateString('en-KE', { day: 'numeric', month: 'short' })
}

/** One notification in a feed: icon, title, body, time, and up to two actions. */
export function NotificationItem(props: NotificationItemProps): React.ReactElement {
  const { look = 'card' } = props
  if (look === 'feed' || look === 'compact' || look === 'panel') return <FeedRow {...props} />
  return <CardRow {...props} />
}

function CardRow({ title, body, createdAt, unread, category, actions = [], link, count = 1, onNavigate, now, menu, onMenuSelect, menuLabel = 'More', emphasis = 'normal', needsYouLabel, timeLabel }: NotificationItemProps): React.ReactElement {
  const Icon = (category && ICONS[category]) || NotificationsNoneIcon
  const shown = actions.slice(0, MAX_ACTIONS)
  const clickable = Boolean(link)
  const go = (target: NotificationLink) => onNavigate?.(target)
  const [menuAnchor, setMenuAnchor] = React.useState<HTMLElement | null>(null)
  const needsYou = emphasis === 'needs-you'
  let borderColour: string = tokens.colors.divider
  if (needsYou) borderColour = tokens.colors.warningDark
  else if (unread) borderColour = tokens.colors.green

  return (
    <Box
      // A link row is a div: role="link" is not allowed on <article>.
      component={clickable ? 'div' : 'article'}
      role={clickable ? 'link' : undefined}
      tabIndex={clickable ? 0 : undefined}
      aria-label={clickable ? title : undefined}
      data-unread={unread ? 'true' : 'false'}
      onClick={clickable ? () => go(link!) : undefined}
      onKeyDown={clickable ? (event: React.KeyboardEvent) => { if (event.key === 'Enter' && event.target === event.currentTarget) go(link!) } : undefined}
      sx={{
        display: 'flex',
        gap: `${tokens.spacing.base}px`,
        p: `${tokens.spacing.lg}px`,
        borderRadius: `${tokens.radius.lg}px`,
        border: `${needsYou ? 2 : 1}px solid ${borderColour}`,
        bgcolor: unread ? tokens.colors.greenLight : tokens.colors.surface,
        cursor: clickable ? 'pointer' : 'default',
        outline: 'none',
        '&:focus-visible': { boxShadow: `0 0 0 ${tokens.spacing.xxs}px ${tokens.colors.green}` },
        '&:hover': clickable ? { borderColor: tokens.colors.border } : undefined,
      }}
    >
      <Box aria-hidden sx={{ color: unread ? tokens.colors.greenDark : tokens.colors.textSecondary, pt: `px`, flexShrink: 0, display: 'flex' }}>
        <Icon fontSize="small" />
      </Box>
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.sm}px`, minWidth: 0 }}>
          <Typography variant="body2" noWrap sx={{ fontWeight: tokens.typography.fontWeights.semibold, color: tokens.colors.textPrimary, minWidth: 0 }}>
            {title}
          </Typography>
          {count > 1 && (
            <Typography variant="caption" sx={{ color: tokens.colors.textSecondary, flexShrink: 0 }}>{`×${count}`}</Typography>
          )}
          {needsYou && needsYouLabel && (
            <Box component="span" data-testid="needs-you" sx={{ flexShrink: 0, px: `${tokens.spacing.md}px`, borderRadius: `${tokens.radius.full}px`, bgcolor: tokens.colors.warningLight, color: tokens.colors.warningDark, fontSize: tokens.typography.fontSizes.sm, fontWeight: 700 }}>{needsYouLabel}</Box>
          )}
          {unread && (
            <Box component="span" role="status" aria-label="Unread" sx={{ width: tokens.spacing.md, height: tokens.spacing.md, borderRadius: `${tokens.radius.full}px`, bgcolor: tokens.colors.green, flexShrink: 0 }} />
          )}
        </Box>
        <Typography variant="body2" sx={{ color: tokens.colors.textSecondary, mt: `${tokens.spacing.xxs}px`, lineHeight: tokens.typography.lineHeights.normal, overflowWrap: 'anywhere' }}>
          {body}
        </Typography>
        <Typography component="time" dateTime={createdAt} title={new Date(createdAt).toLocaleString('en-KE')} variant="caption" sx={{ display: 'block', color: tokens.colors.textDisabled, mt: `${tokens.spacing.xs}px` }}>
          {timeLabel ?? relativeTime(createdAt, now ?? new Date())}
        </Typography>
        {shown.length > 0 && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: `${tokens.spacing.md}px`, mt: `${tokens.spacing.md}px` }}>
            {shown.map((action) => (
              <Button
                key={action.label}
                size="small"
                variant="text"
                onClick={(event) => { event.stopPropagation(); go(action.link) }}
                onKeyDown={(event) => event.stopPropagation()}
                sx={{ minHeight: MIN_TAP_TARGET, px: `${tokens.spacing.md}px`, textTransform: 'none', fontWeight: tokens.typography.fontWeights.semibold, color: tokens.colors.greenDark }}
              >
                {action.label}
              </Button>
            ))}
          </Box>
        )}
      </Box>
      {menu && menu.length > 0 && (
        <>
          <Box component="button" type="button" aria-label={`${menuLabel}: ${title}`} aria-haspopup="menu" aria-expanded={Boolean(menuAnchor)} onClick={(e: React.MouseEvent<HTMLElement>) => { e.stopPropagation(); setMenuAnchor(e.currentTarget) }} onKeyDown={(e: React.KeyboardEvent) => e.stopPropagation()} sx={{ flex: 'none', alignSelf: 'flex-start', width: MIN_TAP_TARGET, height: MIN_TAP_TARGET, m: '-8px -8px 0 0', display: 'grid', placeItems: 'center', p: 0, border: 0, borderRadius: '50%', bgcolor: 'transparent', color: tokens.colors.textSecondary, cursor: 'pointer', '&:hover': { bgcolor: tokens.colors.background }, '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}` } }}>
            <MaterialSymbol name="more_vert" size={22} />
          </Box>
          <Menu open={Boolean(menuAnchor)} anchorEl={menuAnchor} onClose={() => setMenuAnchor(null)} onClick={(e) => e.stopPropagation()}>
            {menu.map((item) => <MenuItem key={item.id} onClick={() => { setMenuAnchor(null); onMenuSelect?.(item.id) }} sx={{ minHeight: MIN_TAP_TARGET }}>{item.label}</MenuItem>)}
          </Menu>
        </>
      )}
    </Box>
  )
}

const SYMBOLS: Record<string, string> = { account: 'shield', orders: 'receipt_long', payments: 'payments', messages: 'chat_bubble', store: 'storefront', deals: 'sell', announcements: 'campaign', operations: 'assignment' }
const { colors, typography } = tokens
const { heading, body: bodyFont } = typography.fontFamilies
const focus = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

function Lead({ lead, category, size, panel }: { lead?: NotificationItemProps['lead']; category?: string; size: number; panel?: boolean }) {
  const round = { width: size, height: size, flex: 'none', borderRadius: '50%', display: 'grid', placeItems: 'center', overflow: 'hidden' } as const
  if (lead?.imageUrl) return <Box component="img" src={lead.imageUrl} alt="" sx={{ ...round, objectFit: 'cover', bgcolor: colors.greenLight }} />
  if (lead?.initials) return <Box aria-hidden sx={{ ...round, bgcolor: colors.greenLight, color: colors.greenDark, fontFamily: heading, fontWeight: panel ? 700 : 800, fontSize: (() => { if (panel) return typography.fontSizes.base; return size >= 44 ? typography.fontSizes.md : typography.fontSizes.smPlus })() }}>{lead.initials}</Box>
  return <Box aria-hidden sx={{ ...round, bgcolor: colors.greenLight, color: colors.greenDark }}><MaterialSymbol name={lead?.icon ?? (category && SYMBOLS[category]) ?? 'notifications'} size={size >= 44 ? 22 : 20} /></Box>
}

function FeedRow({ title, body, createdAt, unread, category, actions = [], link, count = 1, onNavigate, now, lead, timeLabel, look }: NotificationItemProps): React.ReactElement {
  const shown = actions.slice(0, MAX_ACTIONS)
  const clickable = Boolean(link)
  const go = (target: NotificationLink) => onNavigate?.(target)
  const when = <Box component="time" dateTime={createdAt} title={new Date(createdAt).toLocaleString('en-KE')}>{timeLabel ?? relativeTime(createdAt, now ?? new Date())}</Box>
  const dot = unread ? <Box component="span" role="img" aria-label="Unread" sx={{ width: 10, height: 10, flex: 'none', mt: '6px', borderRadius: '50%', bgcolor: colors.greenDark }} /> : null
  const headingText = `${title}${count > 1 ? ` ×${count}` : ''}`
  const rowProps = {
    role: clickable ? 'link' : undefined,
    tabIndex: clickable ? 0 : undefined,
    'aria-label': clickable ? title : undefined,
    'data-unread': unread ? 'true' : 'false',
    onClick: clickable ? () => go(link!) : undefined,
    onKeyDown: clickable ? (event: React.KeyboardEvent) => { if (event.key === 'Enter' && event.target === event.currentTarget) go(link!) } : undefined,
  }
  if (look === 'panel') {
    return (
      <Box component={clickable ? 'div' : 'article'} {...rowProps} sx={{ display: 'flex', gap: '12px', alignItems: 'flex-start', p: '12px', boxSizing: 'border-box', borderRadius: '12px', bgcolor: unread ? colors.greenLight : 'transparent', fontFamily: bodyFont, cursor: clickable ? 'pointer' : 'default', '&:focus-visible': focus }}>
        <Lead lead={lead} category={category} size={44} panel />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box component="span" sx={{ display: 'block', fontFamily: heading, fontWeight: 800, fontSize: 15, lineHeight: 1.3, color: colors.textPrimary, overflowWrap: 'anywhere' }}>{headingText}</Box>
          <Box sx={{ mt: '2px', fontSize: 13, lineHeight: 1.4, color: colors.textSecondary, overflowWrap: 'anywhere' }}>{body}</Box>
          <Box sx={{ mt: '2px', fontSize: 12.5, color: colors.textSecondary }}>{when}</Box>
        </Box>
        {dot}
      </Box>
    )
  }
  if (look === 'compact') {
    const first = shown[0]
    return (
      <Box component={clickable ? 'div' : 'article'} {...rowProps} sx={{ display: 'flex', gap: '12px', alignItems: 'center', p: '12px 16px', borderTop: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: bodyFont, cursor: clickable ? 'pointer' : 'default', '&:focus-visible': focus }}>
        <Lead lead={lead} category={category} size={36} />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box component="b" sx={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontFamily: heading, fontSize: typography.fontSizes.base, color: colors.textPrimary }}>{headingText}</Box>
          <Box sx={{ fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{when}</Box>
        </Box>
        {first ? <Box component="button" type="button" onClick={(e: React.MouseEvent) => { e.stopPropagation(); go(first.link) }} onKeyDown={(e: React.KeyboardEvent) => e.stopPropagation()} sx={{ display: { xs: 'none', sm: 'inline-flex' }, alignItems: 'center', minHeight: MIN_TAP_TARGET, p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.smPlus, color: colors.greenDark, '&:focus-visible': focus }}>{first.label}</Box> : null}
        <Box aria-hidden sx={{ display: { xs: clickable || first ? 'inline-flex' : 'none', sm: 'none' }, color: colors.textSecondary }}><MaterialSymbol name="chevron_right" size={22} /></Box>
      </Box>
    )
  }
  return (
    <Box component={clickable ? 'div' : 'article'} {...rowProps} sx={{ position: 'relative', display: 'flex', gap: '12px', p: '14px 16px', bgcolor: unread ? colors.greenLight : colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${tokens.radius.xl}px`, fontFamily: bodyFont, cursor: clickable ? 'pointer' : 'default', '&:focus-visible': focus }}>
      <Lead lead={lead} category={category} size={44} />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: 'flex', gap: '8px', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Box component="span" sx={{ fontFamily: heading, fontWeight: unread ? 800 : 700, fontSize: typography.fontSizes.basePlus, lineHeight: 1.3, color: colors.textPrimary, overflowWrap: 'anywhere' }}>{headingText}</Box>
          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' }, fontSize: typography.fontSizes.sm, color: colors.textSecondary, whiteSpace: 'nowrap' }}>{when}</Box>
          <Box sx={{ display: { xs: 'flex', sm: 'none' } }}>{dot}</Box>
        </Box>
        <Box sx={{ mt: '2px', fontSize: typography.fontSizes.base, lineHeight: 1.45, color: colors.textSecondary, overflowWrap: 'anywhere' }}>{body}</Box>
        {shown.length ? (
          <Box sx={{ display: 'flex', gap: '8px', mt: '10px', flexWrap: 'wrap' }}>
            {shown.map((a, i) => {
              const filled = i === 0 && unread
              return <Box key={a.label} component="button" type="button" onClick={(e: React.MouseEvent) => { e.stopPropagation(); go(a.link) }} onKeyDown={(e: React.KeyboardEvent) => e.stopPropagation()} sx={{ display: 'inline-flex', alignItems: 'center', height: 40, px: '16px', boxSizing: 'border-box', borderRadius: '22px', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, whiteSpace: 'nowrap', '&:focus-visible': focus, ...(filled ? { bgcolor: colors.greenDark, color: colors.surface, border: 0 } : { bgcolor: colors.surface, color: colors.greenDark, border: `1.5px solid ${colors.greenDark}` }) }}>{a.label}</Box>
            })}
          </Box>
        ) : null}
        <Box sx={{ display: { xs: 'block', sm: 'none' }, mt: '6px', fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{when}</Box>
      </Box>
      <Box sx={{ display: { xs: 'none', sm: 'flex' } }}>{dot}</Box>
    </Box>
  )
}

export default NotificationItem
