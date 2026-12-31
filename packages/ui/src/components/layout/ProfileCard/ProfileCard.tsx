import React from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import { tokens } from '@mitumba/tokens'
import { MitumbaChip } from '../../foundation/MitumbaChip'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import type { ProfileCardProps } from './ProfileCard.types'

/**
 * ProfileCard — user identity card with avatar, name, role chips, and action button.
 * Matches CartItem design language: tokens.radius.lg, shadows.card, hover-lift.
 */
export function ProfileCard({
  name,
  avatarUrl,
  roles = [],
  actionLabel,
  onAction,
  subtitle,
  appearance = 'default',
  sx,
  titleLevel,
}: ProfileCardProps) {
  if (appearance === 'identity') {
    const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('')
    return (
      <Box
        sx={[
          { bgcolor: tokens.colors.surface, border: `1px solid ${tokens.colors.divider}`, borderRadius: '16px', p: '20px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: '14px' },
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
      >
        <Avatar
          src={avatarUrl}
          alt={name}
          aria-label={name}
          sx={{ width: 56, height: 56, flex: 'none', bgcolor: tokens.colors.greenLight, color: tokens.colors.greenDark, fontFamily: tokens.typography.fontFamilies.heading, fontSize: 20, fontWeight: 800 }}
        >
          {initials}
        </Avatar>
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <SemanticTitle titleLevel={titleLevel} sx={{ fontFamily: tokens.typography.fontFamilies.heading, fontSize: 20, fontWeight: 800, lineHeight: 1.25, color: tokens.colors.textPrimary }}>
            {name}
          </SemanticTitle>
          {subtitle ? <Typography sx={{ fontSize: 14, mt: '2px', color: tokens.colors.textSecondary }}>{subtitle}</Typography> : null}
          {roles.length > 0 ? (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '6px', mt: '8px' }}>
              {roles.map((role) => (
                <Box
                  key={role.label}
                  component="span"
                  sx={{
                    display: 'inline-flex', alignItems: 'center', gap: '4px', height: 24, px: '9px', borderRadius: '12px', whiteSpace: 'nowrap',
                    fontFamily: tokens.typography.fontFamilies.heading, fontSize: 12, fontWeight: 700,
                    bgcolor: role.color === 'secondary' ? tokens.colors.divider : tokens.colors.greenLight,
                    color: role.color === 'secondary' ? tokens.colors.textSecondary : tokens.colors.greenDark,
                    '& svg': { fontSize: 14 },
                  }}
                >
                  {role.icon}
                  {role.label}
                </Box>
              ))}
            </Box>
          ) : null}
        </Box>
        {actionLabel && onAction ? (
          <Box
            component="button"
            type="button"
            onClick={onAction}
            sx={{
              display: { xs: 'none', sm: 'inline-flex' }, alignItems: 'center', justifyContent: 'center', flex: 'none', height: 40, px: '16px', boxSizing: 'border-box', cursor: 'pointer',
              borderRadius: `${tokens.radius.full}px`, border: `1.5px solid ${tokens.colors.greenDark}`, bgcolor: tokens.colors.surface, color: tokens.colors.greenDark,
              fontFamily: tokens.typography.fontFamilies.heading, fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap',
              '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 },
            }}
          >
            {actionLabel}
          </Box>
        ) : null}
      </Box>
    )
  }
  return (
    <Box
      sx={[
        {
          bgcolor: tokens.colors.surface,
          borderRadius: `${tokens.radius.lg}px`,
          border: `1px solid ${tokens.colors.divider}`,
          boxShadow: tokens.shadows.card,
          p: `${tokens.spacing.xxl}px`,
          textAlign: 'center',
          transition: tokens.motion.transitions.interaction,
          '&:hover': {
            boxShadow: tokens.shadows.elevated,
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {/* Avatar — the initials fallback carries an accessible name for the image role */}
      <Avatar
        src={avatarUrl}
        alt={name}
        aria-label={name}
        sx={{
          width: 96,
          height: 96,
          mx: 'auto',
          mb: `${tokens.spacing.lg}px`,
          bgcolor: tokens.colors.green,
          fontSize: 36,
          fontWeight: tokens.typography.fontWeights.extrabold,
        }}
      >
        {name[0]?.toUpperCase()}
      </Avatar>

      {/* Name */}
      <SemanticTitle
        titleLevel={titleLevel}
        sx={{
          fontSize: tokens.typography.fontSizes.xl,
          fontWeight: tokens.typography.fontWeights.extrabold,
          color: tokens.colors.textPrimary,
          lineHeight: 1.2,
        }}
      >
        {name}
      </SemanticTitle>

      {/* Subtitle */}
      {subtitle && (
        <Typography
          sx={{
            fontSize: tokens.typography.fontSizes.sm,
            color: tokens.colors.textSecondary,
            mt: '4px',
          }}
        >
          {subtitle}
        </Typography>
      )}

      {/* Role chips */}
      {roles.length > 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: `${tokens.spacing.sm}px`, mt: `${tokens.spacing.base}px`, flexWrap: 'wrap' }}>
          {roles.map((role) => (
            <MitumbaChip
              key={role.label}
              label={role.label}
              icon={role.icon as React.ReactElement | undefined}
              size="small"
              variant="solid"
              rounding="pill"
              status={role.color === 'secondary' ? 'special' : 'active'}
            />
          ))}
        </Box>
      )}

      {/* Action */}
      {actionLabel && onAction && (
        <Box sx={{ mt: `${tokens.spacing.xl}px` }}>
          <MitumbaPrimaryButton
            label={actionLabel}
            variant="outline"
            onClick={onAction}
            fullWidth
          />
        </Box>
      )}
    </Box>
  )
}

export default ProfileCard
