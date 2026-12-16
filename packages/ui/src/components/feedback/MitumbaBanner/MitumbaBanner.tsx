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

function BannerStrip({
  severity = 'info',
  icon,
  children,
  actionLabel,
  onAction,
  action,
  sx,
}: Pick<MitumbaBannerProps, 'severity' | 'icon' | 'children' | 'actionLabel' | 'onAction' | 'action' | 'sx'>) {
  const tone = STRIP_TONES[severity]
  const text = { fontFamily: tokens.typography.fontFamilies.body, fontSize: 14, lineHeight: 1.45 }
  let mark: React.ReactNode = <MaterialSymbol name={tone.icon} size={20} filled />
  if (typeof icon === 'string') mark = <MaterialSymbol name={icon} size={20} filled />
  else if (icon) mark = icon
  return (
    <Box
      role={severity === 'error' ? 'alert' : 'status'}
      sx={[
        {
          display: 'flex',
          alignItems: 'flex-start',
          gap: `${tokens.spacing.mdPlus}px`,
          py: `${tokens.spacing.base}px`,
          px: `${tokens.spacing.basePlus}px`,
          borderRadius: `${tokens.radius.control}px`,
          bgcolor: tone.bg,
          color: tone.fg,
          boxSizing: 'border-box',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box component="span" aria-hidden sx={{ display: 'inline-flex', flex: 'none', mt: '1px' }}>
        {mark}
      </Box>
      <Box component="span" sx={{ flex: 1, minWidth: 0, ...text, fontWeight: 600 }}>
        {children}
      </Box>
      {actionLabel && (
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
      {action}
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
}: MitumbaBannerProps) {
  if (appearance === 'strip') {
    return (
      <BannerStrip severity={severity} icon={propIcon} actionLabel={actionLabel} onAction={onAction} action={action} sx={sx}>
        {children}
      </BannerStrip>
    )
  }
  return (
    <ClassicBanner title={title} severity={severity} icon={propIcon} onClose={onClose} action={action} sx={sx} titleLevel={titleLevel}>
      {children}
    </ClassicBanner>
  )
}

export default MitumbaBanner
