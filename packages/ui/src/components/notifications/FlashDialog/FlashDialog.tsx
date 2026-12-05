import React, { useEffect, useId, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useTheme } from '@mui/material/styles'
import CloseIcon from '@mui/icons-material/Close'
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined'
import PhonelinkLockOutlinedIcon from '@mui/icons-material/PhonelinkLockOutlined'
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined'
import { tokens } from '@mitumba/tokens'
import type { FlashDialogAction, FlashDialogContent, FlashDialogProps, FlashKind } from './FlashDialog.types'

const KIND: Record<FlashKind, { label: string; colour: string; tint: string; Icon: typeof ShieldOutlinedIcon }> = {
  security: { label: 'Security', colour: tokens.colors.errorDark, tint: tokens.colors.errorLight, Icon: ShieldOutlinedIcon },
  approval: { label: 'Approve sign-in', colour: tokens.colors.infoDark, tint: tokens.colors.infoLight, Icon: PhonelinkLockOutlinedIcon },
  account_action: { label: 'Your account', colour: tokens.colors.greenDark, tint: tokens.colors.greenLight, Icon: ManageAccountsOutlinedIcon },
  service_status: { label: 'Service update', colour: tokens.colors.warningDark, tint: tokens.colors.warningLight, Icon: InfoOutlinedIcon },
  announcement: { label: 'From Mitumba', colour: tokens.colors.earthDark, tint: tokens.colors.earthLight, Icon: CampaignOutlinedIcon },
}

/** Pixels a sheet must be pulled down to close. */
const SWIPE_CLOSE_PX = 80

function secondsLeft(expiresAt: string | undefined, now: number): number | null {
  if (!expiresAt) return null
  const at = Date.parse(expiresAt)
  return Number.isFinite(at) ? Math.max(0, Math.round((at - now) / 1000)) : null
}

function ActionButton({ action, fullWidth, disabled, onClick }: { action: FlashDialogAction; fullWidth: boolean; disabled: boolean; onClick: () => void }) {
  const tone = action.tone ?? 'primary'
  const sx = { borderRadius: `${tokens.radius.full}px`, fontWeight: tokens.typography.fontWeights.bold, textTransform: 'none' as const, minHeight: 44, fontSize: tokens.typography.fontSizes.md }
  if (tone === 'secondary') {
    return <Button variant="outlined" color="inherit" fullWidth={fullWidth} disabled={disabled} onClick={onClick} sx={{ ...sx, borderColor: tokens.colors.border, color: tokens.colors.textPrimary }}>{action.label}</Button>
  }
  if (tone === 'quiet') {
    return <Button variant="text" color="inherit" fullWidth={fullWidth} disabled={disabled} onClick={onClick} sx={{ ...sx, color: tokens.colors.textSecondary }}>{action.label}</Button>
  }
  return <Button variant="contained" color={tone === 'danger' ? 'error' : 'primary'} disableElevation fullWidth={fullWidth} disabled={disabled} onClick={onClick} sx={sx}>{action.label}</Button>
}

interface CardProps extends Omit<FlashDialogProps, 'open' | 'flash' | 'variant'> {
  flash: FlashDialogContent
  layout: 'modal' | 'sheet' | 'console'
  titleId: string
}

function FlashCard({ flash, layout, titleId, queue, onAction, onPickNumber, onDismiss, busy = false, titleLevel = 2, kindLabels }: CardProps) {
  const kind = KIND[flash.kind]
  const label = kindLabels?.[flash.kind] ?? kind.label
  const sheet = layout === 'sheet'
  const consoleStyle = layout === 'console'
  const actions = (flash.actions ?? []).slice(0, 2)
  let topPadding = 3
  if (flash.image) topPadding = 2.5
  else if (sheet) topPadding = 2
  const [now, setNow] = useState(() => Date.now())
  const left = secondsLeft(flash.expiresAt, now)

  useEffect(() => {
    if (!flash.expiresAt) return undefined
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [flash.expiresAt])

  const Heading = `h${titleLevel}` as 'h2'

  return (
    <Box sx={{ bgcolor: tokens.colors.surface, color: tokens.colors.textPrimary, overflow: 'hidden' }}>
      {sheet && <Box aria-hidden sx={{ width: 40, height: 4, borderRadius: `${tokens.radius.xxs}px`, bgcolor: tokens.colors.border, mx: 'auto', mt: 1.25 }} />}
      {flash.image && (
        <Box component="img" src={flash.image} alt="" sx={{ display: 'block', width: '100%', height: sheet ? 150 : 180, objectFit: 'cover', mt: sheet ? 1.25 : 0 }} />
      )}
      <Box sx={{ px: sheet ? 2.5 : 3, pt: topPadding, pb: sheet ? 3.5 : 3 }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 1.5 }}>
          {!flash.image && (
            <Box aria-hidden sx={{ width: consoleStyle ? 36 : 44, height: consoleStyle ? 36 : 44, borderRadius: '50%', bgcolor: kind.tint, color: kind.colour, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
              <kind.Icon sx={{ fontSize: consoleStyle ? 20 : 24 }} />
            </Box>
          )}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            {/* The kind is in words too, so colour is never the only signal. */}
            <Typography variant="overline" sx={{ color: kind.colour, fontWeight: tokens.typography.fontWeights.extrabold, letterSpacing: tokens.typography.letterSpacings.wider, lineHeight: tokens.typography.lineHeights.snug, display: 'block' }}>
              {label}
            </Typography>
            {queue && queue.total > 1 && (
              <Typography variant="caption" sx={{ color: tokens.colors.textSecondary }}>{queue.position} of {queue.total}</Typography>
            )}
          </Box>
          {flash.dismissible && (
            <IconButton aria-label="Dismiss" onClick={onDismiss} disabled={busy} sx={{ color: tokens.colors.textSecondary, alignSelf: 'flex-start', width: 44, height: 44 }}>
              <CloseIcon fontSize="small" />
            </IconButton>
          )}
        </Stack>

        <Typography id={titleId} component={Heading}
          sx={{ fontWeight: tokens.typography.fontWeights.extrabold, fontSize: consoleStyle ? tokens.typography.fontSizes.lg : tokens.typography.fontSizes.xxl, lineHeight: tokens.typography.lineHeights.tight, letterSpacing: tokens.typography.letterSpacings.tight, mb: 1 }}>
          {flash.title}
        </Typography>
        <Typography sx={{ color: tokens.colors.textSecondary, fontSize: consoleStyle ? tokens.typography.fontSizes.base : tokens.typography.fontSizes.md, lineHeight: tokens.typography.lineHeights.normal, display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {flash.body}
        </Typography>
        {flash.meta && (
          <Box sx={{ mt: 1.5, px: 1.5, py: 1, borderRadius: `${tokens.radius.md}px`, bgcolor: tokens.colors.background, fontSize: tokens.typography.fontSizes.base, fontWeight: tokens.typography.fontWeights.semibold }}>
            {flash.meta}
          </Box>
        )}

        {flash.numbers && flash.numbers.length > 0 && (
          <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'center', my: 2 }} role="group" aria-label="Pick the number shown on the sign-in screen">
            {flash.numbers.map((value) => (
              <Button key={value} variant="outlined" color="inherit" aria-label={`Number ${value}`} disabled={busy || left === 0} onClick={() => onPickNumber?.(value)}
                sx={{ width: sheet ? 84 : 72, height: sheet ? 84 : 72, borderRadius: `${tokens.radius.lg}px`, fontSize: sheet ? tokens.typography.fontSizes.display : tokens.typography.fontSizes.xxxl, fontWeight: tokens.typography.fontWeights.extrabold, borderColor: tokens.colors.border, color: tokens.colors.textPrimary }}>
                {value}
              </Button>
            ))}
          </Stack>
        )}
        {left !== null && (
          <Box sx={{ mt: 1 }}>
            <LinearProgress variant="determinate" value={Math.min(100, (left / 120) * 100)} aria-label="Time left" sx={{ height: 4, borderRadius: `${tokens.radius.xxs}px`, bgcolor: tokens.colors.divider }} />
            <Typography variant="caption" role="timer" sx={{ display: 'block', textAlign: 'center', mt: 0.75, color: tokens.colors.textSecondary }}>
              {left === 0 ? 'This request has expired.' : `Expires in ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}.`}
            </Typography>
          </Box>
        )}

        {actions.length > 0 && (
          <Stack direction={sheet ? 'column' : 'row-reverse'} spacing={1.25} sx={{ mt: 2.5 }}>
            {actions.map((action) => (
              <ActionButton key={action.id} action={action} fullWidth={sheet} disabled={busy} onClick={() => onAction?.(action.id)} />
            ))}
          </Stack>
        )}
      </Box>
    </Box>
  )
}

/**
 * A pop-up alert over the page: one at a time, over a dimmed background, with focus moved in and
 * returned after. A centred card up to 480px wide; a bottom sheet under 600px (`default`); or the
 * console dialog style (`console`). Alerts that are not `dismissible` close only through an action
 * or a number: no close button, and Esc and backdrop clicks are ignored.
 */
export function FlashDialog({
  open, flash, variant = 'default', queue, onAction, onPickNumber, onDismiss, busy, titleLevel, kindLabels,
}: FlashDialogProps) {
  const theme = useTheme()
  const narrow = useMediaQuery(theme.breakpoints.down('sm'))
  const titleId = useId()
  const pull = useRef<number | null>(null)
  const [offset, setOffset] = useState(0)
  const dismissible = Boolean(flash?.dismissible)
  const close = (_event: unknown, reason?: string) => {
    if (!dismissible) return
    if (reason === 'backdropClick' || reason === 'escapeKeyDown' || reason === undefined) onDismiss?.()
  }

  if (!flash) return null

  if (variant === 'default' && narrow) {
    return (
      <Drawer
        anchor="bottom"
        open={open}
        onClose={close}
        PaperProps={{
          role: 'alertdialog',
          'aria-modal': true,
          'aria-labelledby': titleId,
          sx: { borderRadius: `${tokens.radius.xl}px ${tokens.radius.xl}px 0 0`, boxShadow: tokens.shadows.bottomSheet, transform: offset ? `translateY(${offset}px)` : undefined },
          onTouchStart: (event: React.TouchEvent) => { pull.current = event.touches[0]?.clientY ?? null },
          onTouchMove: (event: React.TouchEvent) => {
            if (!dismissible || pull.current === null) return
            setOffset(Math.max(0, (event.touches[0]?.clientY ?? pull.current) - pull.current))
          },
          onTouchEnd: () => {
            if (dismissible && offset > SWIPE_CLOSE_PX) onDismiss?.()
            pull.current = null
            setOffset(0)
          },
        } as never}
      >
        <FlashCard flash={flash} layout="sheet" titleId={titleId} queue={queue} onAction={onAction} onPickNumber={onPickNumber} onDismiss={onDismiss} busy={busy} titleLevel={titleLevel} kindLabels={kindLabels} />
      </Drawer>
    )
  }

  return (
    <Dialog
      open={open}
      onClose={close}
      aria-labelledby={titleId}
      PaperProps={{
        role: 'alertdialog',
        sx: {
          width: '100%', maxWidth: variant === 'console' ? 440 : 480, m: 2, borderRadius: `${tokens.radius.lg}px`, boxShadow: tokens.shadows.deep,
          ...(variant === 'console' ? { border: `1px solid ${tokens.colors.divider}` } : {}),
        },
      }}
    >
      <FlashCard flash={flash} layout={variant === 'console' ? 'console' : 'modal'} titleId={titleId} queue={queue} onAction={onAction} onPickNumber={onPickNumber} onDismiss={onDismiss} busy={busy} titleLevel={titleLevel} kindLabels={kindLabels} />
    </Dialog>
  )
}
