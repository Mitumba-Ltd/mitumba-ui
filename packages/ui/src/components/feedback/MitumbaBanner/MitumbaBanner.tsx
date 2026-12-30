import React, { useMemo } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import WarningIcon from '@mui/icons-material/Warning'
import InfoIcon from '@mui/icons-material/Info'
import HelpIcon from '@mui/icons-material/Help'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import type { MitumbaBannerProps, BannerSeverity } from './MitumbaBanner.types'

// The strip's text is Open Sans 600 14 px at line-height 1.45, and its action 700 14 px at 1.45: the
// design kit's values (`textStyles.label` is 700 at 1.2 and `textStyles.buttonSm` is at 1).
const STRIP_TONES: Record<BannerSeverity, { bg: string; fg: string; icon: string }> = {
  error: { bg: tokens.colors.errorLight, fg: tokens.colors.errorDark, icon: 'error' },
  info: { bg: tokens.colors.infoLight, fg: tokens.colors.infoDark, icon: 'info' },
  success: { bg: tokens.colors.greenLight, fg: tokens.colors.greenDark, icon: 'check_circle' },
  warning: { bg: tokens.colors.warningLight, fg: tokens.colors.warningText, icon: 'schedule' },
  neutral: { bg: tokens.colors.background, fg: tokens.colors.textPrimary, icon: 'info' },
}

const STRIP_BORDERS: Record<BannerSeverity, string> = {
  error: tokens.colors.errorBorder,
  warning: tokens.colors.warningBorder,
  success: tokens.colors.successBorder,
  info: tokens.colors.infoSoft,
  neutral: tokens.colors.divider,
}

function BannerStrip({
  severity = 'info',
  icon,
  children,
  actionLabel,
  onAction,
  action,
  sx,
  media,
  lead,
  bordered = false,
  actionVariant,
}: Pick<MitumbaBannerProps, 'severity' | 'icon' | 'children' | 'actionLabel' | 'onAction' | 'action' | 'sx' | 'media' | 'lead' | 'bordered' | 'actionVariant'>) {
  const tone = STRIP_TONES[severity]
  // A photo, a lead-in or a solid action make the urgent strip: single line, centred, tighter padding.
  const urgent = media != null || lead != null || actionVariant === 'solid'
  const text = { fontFamily: tokens.typography.fontFamilies.body, fontSize: 14, lineHeight: 1.45 }
  let mark: React.ReactNode = <MaterialSymbol name={tone.icon} size={20} filled={!urgent} />
  if (typeof icon === 'string') mark = <MaterialSymbol name={icon} size={20} filled={!urgent} />
  else if (icon) mark = icon
  const solid = actionVariant === 'solid' && actionLabel
  return (
    <Box
      role={severity === 'error' ? 'alert' : 'status'}
      sx={[
        {
          display: 'flex',
          alignItems: urgent ? 'center' : 'flex-start',
          gap: urgent ? `${tokens.spacing.base}px` : `${tokens.spacing.mdPlus}px`,
          py: urgent ? '9px' : `${tokens.spacing.base}px`,
          pl: `${tokens.spacing.basePlus}px`,
          pr: urgent ? `${tokens.spacing.mdPlus}px` : `${tokens.spacing.basePlus}px`,
          borderRadius: `${tokens.radius.control}px`,
          bgcolor: tone.bg,
          color: urgent ? tokens.colors.textPrimary : tone.fg,
          border: bordered ? `1px solid ${STRIP_BORDERS[severity]}` : undefined,
          boxSizing: 'border-box',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box component="span" aria-hidden sx={{ display: 'inline-flex', flex: 'none', mt: urgent ? 0 : '1px', color: tone.fg }}>
        {mark}
      </Box>
      {media && (
        <Box
          component="img"
          src={media.src}
          alt={media.alt ?? ''}
          sx={{ flex: 'none', display: 'block', width: 32, height: 32, borderRadius: `${tokens.radius.md}px`, objectFit: 'cover' }}
        />
      )}
      <Box
        component="span"
        sx={{
          flex: 1,
          minWidth: 0,
          ...text,
          fontWeight: urgent ? 500 : 600,
          ...(urgent ? { fontSize: 13.5, lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } : null),
        }}
      >
        {lead && (
          <>
            <Box component="b" sx={{ fontWeight: 700, color: tone.fg }}>{lead}</Box>
            {children ? ' \u00b7 ' : ''}
          </>
        )}
        {children}
      </Box>
      {actionLabel && !solid && (
        <Box
          component="button"
          type="button"
          onClick={onAction}
          sx={{
            position: 'relative',
            flex: 'none',
            m: 0,
            p: 0,
            border: 'none',
            bgcolor: 'transparent',
            color: 'inherit',
            cursor: 'pointer',
            ...text,
            fontWeight: 700,
            whiteSpace: 'nowrap',
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
            borderRadius: `${tokens.radius.xs}px`,
            '&::before': { content: '""', position: 'absolute', left: '50%', top: '50%', width: 'max(100%, 48px)', height: 48, transform: 'translate(-50%, -50%)' },
            '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: '2px' },
          }}
        >
          {actionLabel}
        </Box>
      )}
      {solid && (
        <Box component="span" sx={{ flex: 'none', display: 'inline-flex', position: 'relative', '&::after': { content: '""', position: 'absolute', top: -7, bottom: -7, left: 0, right: 0, pointerEvents: 'none' } }}>
          <MitumbaPrimaryButton variant="greenDark" height={34} label={actionLabel} onClick={onAction} />
        </Box>
      )}
      {action}
    </Box>
  )
}

const NOTICE_TONES: Record<BannerSeverity, { bg: string; fg: string; edge: string; icon: string }> = {
  warning: { bg: tokens.colors.warningLight, fg: tokens.colors.warningText, edge: tokens.colors.warning, icon: 'pause_circle' },
  info: { bg: tokens.colors.infoLight, fg: tokens.colors.infoDark, edge: tokens.colors.info, icon: 'info' },
  error: { bg: tokens.colors.errorLight, fg: tokens.colors.errorDark, edge: tokens.colors.error, icon: 'error' },
  success: { bg: tokens.colors.greenLight, fg: tokens.colors.greenDark, edge: tokens.colors.green, icon: 'check_circle' },
  neutral: { bg: tokens.colors.background, fg: tokens.colors.textPrimary, edge: tokens.colors.border, icon: 'info' },
}
/** A white icon tile, a title, a line and an action at the right (a text link under the body on a phone). */
const INLINE_TONES: Record<BannerSeverity, { bg: string; fg: string; icon: string }> = {
  error: { bg: tokens.colors.errorLight, fg: tokens.colors.errorDark, icon: 'error_outline' },
  info: { bg: tokens.colors.infoLight, fg: tokens.colors.infoDark, icon: 'info' },
  success: { bg: tokens.colors.successLight, fg: tokens.colors.successDark, icon: 'check_circle' },
  warning: { bg: tokens.colors.warningLight, fg: tokens.colors.warningDark, icon: 'warning_amber' },
  neutral: { bg: tokens.colors.background, fg: tokens.colors.textSecondary, icon: 'info' },
}

function BannerInline({
  severity = 'info', icon, children, actionLabel, onAction, action, sx, actionVariant,
}: Pick<MitumbaBannerProps, 'severity' | 'icon' | 'children' | 'actionLabel' | 'onAction' | 'action' | 'sx' | 'actionVariant'>) {
  const tone = INLINE_TONES[severity]
  let mark: React.ReactNode = <MaterialSymbol name={tone.icon} size={22} />
  if (typeof icon === 'string') mark = <MaterialSymbol name={icon} size={22} />
  else if (icon) mark = icon
  return (
    <Box
      role={severity === 'error' ? 'alert' : 'status'}
      sx={[
        { display: 'flex', alignItems: 'flex-start', gap: `${tokens.spacing.base}px`, p: `${tokens.spacing.base}px ${tokens.spacing.lg}px`, borderRadius: `${tokens.radius.lg - 4}px`, bgcolor: tone.bg, fontFamily: tokens.typography.fontFamilies.body, fontSize: 14, lineHeight: 1.5, color: tokens.colors.textPrimary, boxSizing: 'border-box' },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box component="span" aria-hidden sx={{ display: 'inline-flex', flex: 'none', mt: '1px', color: tone.fg }}>{mark}</Box>
      <Box sx={{ flex: 1, minWidth: 0, alignSelf: 'center' }}>{children}</Box>
      {(actionLabel || action) && (
        <Box sx={{ flex: 'none', alignSelf: 'center' }}>
          {actionLabel ? (
            <Box
              component="button"
              type="button"
              onClick={onAction}
              sx={{ all: 'unset', boxSizing: 'border-box', cursor: 'pointer', height: 36, px: actionVariant === 'link' ? 0 : `${tokens.spacing.lgPlus}px`, display: 'inline-flex', alignItems: 'center', borderRadius: `${tokens.radius.full}px`, border: actionVariant === 'link' ? 0 : `1px solid ${tokens.colors.greenDark}`, textDecoration: actionVariant === 'link' ? 'underline' : 'none', textUnderlineOffset: '3px', color: tokens.colors.greenDark, fontFamily: tokens.typography.fontFamilies.heading, fontSize: 14, fontWeight: 700, '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 } }}
            >
              {actionLabel}
            </Box>
          ) : action}
        </Box>
      )}
    </Box>
  )
}

function BannerNotice({
  severity = 'info',
  icon,
  title,
  children,
  actionLabel,
  onAction,
  action,
  sx,
  titleLevel = 2,
}: Pick<MitumbaBannerProps, 'severity' | 'icon' | 'title' | 'children' | 'actionLabel' | 'onAction' | 'action' | 'sx' | 'titleLevel'>) {
  const tone = NOTICE_TONES[severity]
  const { fontFamilies } = tokens.typography
  let mark: React.ReactNode = <MaterialSymbol name={tone.icon} size={22} filled />
  if (typeof icon === 'string') mark = <MaterialSymbol name={icon} size={22} filled />
  else if (icon) mark = icon
  return (
    <Box
      role="status"
      sx={[
        {
          display: 'grid',
          gridTemplateColumns: { xs: '36px minmax(0, 1fr)', sm: '36px minmax(0, 1fr) auto' },
          columnGap: `${tokens.spacing.basePlus}px`,
          alignItems: 'start',
          p: { xs: `${tokens.spacing.basePlus}px`, sm: `${tokens.spacing.lg}px ${tokens.spacing.xl}px` },
          borderRadius: `${tokens.radius.xl}px`,
          bgcolor: tone.bg,
          border: `1px solid ${tone.edge}`,
          color: tone.fg,
          boxSizing: 'border-box',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box
        component="span"
        aria-hidden
        sx={{ display: 'inline-flex', width: 36, height: 36, borderRadius: '11px', bgcolor: tokens.colors.white, alignItems: 'center', justifyContent: 'center', gridRow: '1 / span 2' }}
      >
        {mark}
      </Box>
      <Box sx={{ minWidth: 0, gridColumn: 2 }}>
        {title && (
          <SemanticTitle
            titleLevel={titleLevel}
            sx={{ m: 0, fontFamily: fontFamilies.heading, fontSize: { xs: 15, sm: 16 }, fontWeight: 800, lineHeight: 1.3, color: tokens.colors.textPrimary }}
          >
            {title}
          </SemanticTitle>
        )}
        {children && (
          <Box sx={{ mt: `${tokens.spacing.xs}px`, fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 500, lineHeight: 1.5, color: tokens.colors.textPrimary }}>
            {children}
          </Box>
        )}
      </Box>
      {(actionLabel || action) && (
        <Box sx={{ gridColumn: { xs: 2, sm: 3 }, gridRow: { xs: 2, sm: 1 }, alignSelf: { xs: 'start', sm: 'center' }, mt: { xs: `${tokens.spacing.mdPlus}px`, sm: 0 }, display: 'flex', alignItems: 'center' }}>
          {actionLabel && (
            <Box
              component="button"
              type="button"
              onClick={onAction}
              sx={{
                position: 'relative',
                m: 0,
                cursor: 'pointer',
                fontFamily: fontFamilies.body,
                fontSize: 13,
                fontWeight: 700,
                whiteSpace: 'nowrap',
                '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: -6, bottom: -6 },
                '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: '2px' },
                // Laptop: an outline pill 36 px high. Phone: a text link.
                height: { xs: 'auto', sm: 36 },
                px: { xs: 0, sm: `${tokens.spacing.lg}px` },
                py: 0,
                border: { xs: 'none', sm: `1px solid ${tokens.colors.border}` },
                borderRadius: `${tokens.radius.full}px`,
                bgcolor: { xs: 'transparent', sm: tokens.colors.white },
                color: { xs: tone.fg, sm: tokens.colors.textPrimary },
                textDecoration: { xs: 'underline', sm: 'none' },
                textUnderlineOffset: '3px',
              }}
            >
              {actionLabel}
            </Box>
          )}
          {action}
        </Box>
      )}
    </Box>
  )
}

/** The existing banner look. */
function ClassicBanner({
  title,
  children,
  severity = 'info',
  icon: propIcon,
  onClose,
  action,
  sx,
  titleLevel,
}: MitumbaBannerProps) {
  // Urgent severities announce immediately (assertive); the rest are polite status.
  const isUrgent = severity === 'error' || severity === 'warning'
  const role = isUrgent ? 'alert' : 'status'
  const config = useMemo(() => {
    const map: Record<BannerSeverity, { color: string; bgColor: string; icon: React.ReactNode }> = {
      success: { color: tokens.colors.green, bgColor: `${tokens.colors.green}12`, icon: <CheckCircleIcon /> },
      error: { color: tokens.colors.error, bgColor: `${tokens.colors.error}12`, icon: <ErrorIcon /> },
      warning: { color: tokens.colors.warning, bgColor: `${tokens.colors.warning}12`, icon: <WarningIcon /> },
      info: { color: tokens.colors.info, bgColor: `${tokens.colors.info}12`, icon: <InfoIcon /> },
      neutral: { color: tokens.colors.textSecondary, bgColor: tokens.colors.background, icon: <HelpIcon /> },
    }
    return map[severity]
  }, [severity])

  return (
    <Box
      role={role}
      sx={[
        {
          width: '100%',
          display: 'flex',
          gap: 2,
          p: { xs: 2, sm: 2.5 },
          borderRadius: `${tokens.radius.md}px`,
          backgroundColor: config.bgColor,
          // High-fidelity top-border accent from benchmark
          borderTop: `4px solid ${config.color}`,
          borderLeft: `1px solid ${tokens.colors.divider}`,
          borderRight: `1px solid ${tokens.colors.divider}`,
          borderBottom: `1px solid ${tokens.colors.divider}`,
          boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
          position: 'relative',
          boxSizing: 'border-box',
          transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {/* Leading Icon */}
      <Box sx={{ color: config.color, mt: 0.2, flexShrink: 0 }}>
        {propIcon || config.icon}
      </Box>

      {/* Text Content */}
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <SemanticTitle
          titleLevel={titleLevel}
          sx={{
            fontSize: tokens.typography.fontSizes.base,
            fontWeight: 800,
            color: tokens.colors.textPrimary,
            lineHeight: 1.2,
            mb: 0.5,
          }}
        >
          {title}
        </SemanticTitle>
        {children && (
          <Typography
            sx={{
              fontSize: tokens.typography.fontSizes.sm,
              color: tokens.colors.textSecondary,
              lineHeight: 1.5,
            }}
          >
            {children}
          </Typography>
        )}
      </Box>

      {/* Action Row / Close */}
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
        {action}
        {onClose && (
          <IconButton
            aria-label={title ? `Dismiss ${title}` : 'Dismiss'}
            onClick={onClose}
            size="small"
            sx={{
              color: tokens.colors.textDisabled,
              p: 0.5,
              '&:hover': { color: tokens.colors.textPrimary, backgroundColor: 'rgba(0,0,0,0.05)' }
            }}
          >
            <CloseIcon sx={{ fontSize: 18 }} />
          </IconButton>
        )}
      </Box>
    </Box>
  )
}

/**
 * Premium "Passive Alert" Banner primitive.
 * Engineered for high-fidelity notifications with systematic status colors and precision geometry.
 */
export function MitumbaBanner({
  title,
  children,
  severity = 'info',
  icon: propIcon,
  onClose,
  action,
  sx,
  titleLevel,
  appearance = 'banner',
  actionLabel,
  onAction,
  media,
  lead,
  bordered,
  actionVariant,
}: MitumbaBannerProps) {
  if (appearance === 'strip') {
    return (
      <BannerStrip
        severity={severity}
        icon={propIcon}
        actionLabel={actionLabel}
        onAction={onAction}
        action={action}
        sx={sx}
        media={media}
        lead={lead}
        bordered={bordered}
        actionVariant={actionVariant}
      >
        {children}
      </BannerStrip>
    )
  }
  if (appearance === 'inline') {
    return <BannerInline severity={severity} icon={propIcon} actionLabel={actionLabel} onAction={onAction} action={action} sx={sx} actionVariant={actionVariant}>{children}</BannerInline>
  }
  if (appearance === 'notice') {
    return (
      <BannerNotice severity={severity} icon={propIcon} title={title} actionLabel={actionLabel} onAction={onAction} action={action} sx={sx} titleLevel={titleLevel}>
        {children}
      </BannerNotice>
    )
  }
  return (
    <ClassicBanner title={title} severity={severity} icon={propIcon} onClose={onClose} action={action} sx={sx} titleLevel={titleLevel}>
      {children}
    </ClassicBanner>
  )
}

export default MitumbaBanner
