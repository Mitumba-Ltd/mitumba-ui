import React from 'react'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { InvitationCardProps } from './InvitationCard.types'

const { colors, spacing, radius, shadows } = tokens
const { fontFamilies } = tokens.typography

/* The role strip has 10 px corners in the design; no token has that radius. */
const STRIP_RADIUS = '10px'

interface PillProps {
  label: string
  ariaLabel?: string
  look: 'solid' | 'ghost' | 'outline' | 'info'
  height: number
  onClick: () => void
  disabled?: boolean
  working?: boolean
  grow?: boolean
  buttonRef?: React.Ref<HTMLButtonElement>
}

function Pill({ label, ariaLabel, look, height, onClick, disabled, working, grow, buttonRef }: PillProps) {
  const looks = {
    solid: { bg: colors.greenDark, fg: colors.white, border: colors.greenDark },
    info: { bg: colors.infoDark, fg: colors.white, border: colors.infoDark },
    outline: { bg: colors.white, fg: colors.textPrimary, border: colors.border },
    ghost: { bg: 'transparent', fg: colors.textPrimary, border: 'transparent' },
  }[look]
  return (
    <Box
      ref={buttonRef}
      component="button"
      type="button"
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      aria-busy={working || undefined}
      onClick={() => { if (!disabled) onClick() }}
      sx={{ position: 'relative', flex: grow ? 1 : 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: `${spacing.md}px`, height, p: `0 ${spacing.lgPlus}px`, m: 0, boxSizing: 'border-box', borderRadius: `${radius.full}px`, border: `1px solid ${looks.border}`, bgcolor: looks.bg, color: looks.fg, fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 700, lineHeight: 1, whiteSpace: 'nowrap', cursor: disabled ? 'default' : 'pointer', opacity: disabled && !working ? 0.5 : 1, '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' }, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}
    >
      {working && <CircularProgress size={16} color="inherit" aria-hidden />}
      {label}
    </Box>
  )
}

/** An invitation to join a team: who it is from, what the role allows, Decline and Accept, and a step-up when needed. */
export function InvitationCard({ mark, name, tag, line, allows, onAccept, onDecline, busy, stepUp, error, density = 'regular', labels, acceptAriaLabel, declineAriaLabel }: InvitationCardProps) {
  const compact = density === 'compact'
  const stepRef = React.useRef<HTMLButtonElement>(null)
  const titleId = React.useId()
  const hasStep = Boolean(stepUp)
  React.useEffect(() => {
    if (hasStep) stepRef.current?.focus()
  }, [hasStep])
  const fillName = (t: string) => t.replace('{name}', name)
  const accept = (
    <Pill label={labels?.accept ?? 'Accept'} ariaLabel={fillName(acceptAriaLabel ?? 'Accept the invitation to {name}')} look="solid" height={compact ? 40 : 38} grow={compact} working={busy === 'accept'} disabled={Boolean(busy) || hasStep} onClick={onAccept} />
  )
  const decline = (
    <Pill label={labels?.decline ?? 'Decline'} ariaLabel={fillName(declineAriaLabel ?? 'Decline the invitation to {name}')} look={compact ? 'outline' : 'ghost'} height={compact ? 40 : 38} grow={compact} working={busy === 'decline'} disabled={Boolean(busy)} onClick={onDecline} />
  )
  return (
    <Box component="article" aria-labelledby={titleId} sx={{ display: 'grid', gap: `${spacing.base}px`, p: compact ? `${spacing.basePlus}px` : `${spacing.lg}px ${spacing.lgPlus}px`, borderRadius: `${radius.card}px`, bgcolor: colors.white, border: `1px solid ${colors.green}`, boxShadow: shadows.raised }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px` }}>
        <Box aria-hidden component="span" sx={{ flex: 'none', display: 'inline-flex' }}>{mark}</Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
            <Box id={titleId} component="h3" sx={{ m: 0, fontFamily: fontFamilies.heading, fontSize: 15, fontWeight: 800, lineHeight: 1.25, color: colors.textPrimary }}>{name}</Box>
            {tag}
          </Box>
          <Box sx={{ mt: '2px', fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 500, lineHeight: 1.4, color: colors.textSecondary }}>{line}</Box>
        </Box>
        {!compact && <Box sx={{ flex: 'none', display: 'flex', alignItems: 'center', gap: `${spacing.md}px` }}>{decline}{accept}</Box>}
      </Box>
      {compact && <Box sx={{ display: 'flex', gap: `${spacing.mdPlus}px` }}>{decline}{accept}</Box>}
      {allows && (
        <Box sx={{ p: `9px ${spacing.base}px`, borderRadius: STRIP_RADIUS, bgcolor: colors.background, fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 500, lineHeight: 1.4, color: colors.textPrimary, '& b, & strong': { fontWeight: 700 } }}>{allows}</Box>
      )}
      {stepUp && (
        <Box role="status" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.base}px ${spacing.basePlus}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.infoLight, flexWrap: compact ? 'wrap' : 'nowrap' }}>
          <Box aria-hidden component="span" sx={{ display: 'inline-flex', color: colors.infoDark }}><MaterialSymbol name="shield" size={20} /></Box>
          <Box component="span" sx={{ flex: 1, minWidth: 0, fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 500, lineHeight: 1.45, color: colors.infoDark }}>{stepUp.text}</Box>
          <Pill buttonRef={stepRef} label={stepUp.actionLabel} look="info" height={36} onClick={stepUp.onAction} />
        </Box>
      )}
      {error && (
        <Box role="alert" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 600, lineHeight: 1.4, color: colors.errorDark }}>
          <MaterialSymbol name="error" size={16} filled />
          {error}
        </Box>
      )}
    </Box>
  )
}

export default InvitationCard
