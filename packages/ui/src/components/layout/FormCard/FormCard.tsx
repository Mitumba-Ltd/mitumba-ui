import React from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { tokens } from '@mitumba/tokens'
import type { FormCardProps } from './FormCard.types'

/**
 * FormCard — reusable card wrapper for form pages.
 * Icon + title header, error alert, padded content area.
 * Matches CartItem materialness: tokens.radius.lg, shadows.card, hover-lift.
 */
export function FormCard({
  icon,
  title,
  subtitle,
  children,
  error,
  appearance = 'default',
  sx,
}: FormCardProps) {
  if (appearance === 'plain') {
    return (
      <Box sx={[{ width: '100%', bgcolor: tokens.colors.surface, border: `1px solid ${tokens.colors.divider}`, borderRadius: '16px', p: '20px', boxSizing: 'border-box' }, ...(Array.isArray(sx) ? sx : [sx])]}>
        <Typography component="h2" sx={{ fontFamily: tokens.typography.fontFamilies.heading, fontSize: 17, fontWeight: 800, lineHeight: 1.25, color: tokens.colors.textPrimary }}>
          {title}
        </Typography>
        {subtitle && <Typography sx={{ fontSize: 14, lineHeight: 1.5, mt: '2px', color: tokens.colors.textSecondary }}>{subtitle}</Typography>}
        {error && (
          <Box role="alert" sx={{ mt: '12px', p: `${tokens.spacing.base}px`, borderRadius: `${tokens.radius.md}px`, bgcolor: tokens.colors.errorLight, color: tokens.colors.errorDark, fontSize: tokens.typography.fontSizes.sm, fontWeight: 500 }}>
            {error}
          </Box>
        )}
        <Box sx={{ mt: '16px' }}>{children}</Box>
      </Box>
    )
  }
  return (
    <Box
      sx={[
        { width: '100%', maxWidth: 600, mx: 'auto' },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.base}px`, mb: `${tokens.spacing.xl}px` }}>
        {icon && (
          <Box sx={{ color: tokens.colors.green, display: 'flex', fontSize: 28 }}>
            {icon}
          </Box>
        )}
        <Box>
          <Typography
            sx={{
              fontSize: tokens.typography.fontSizes.xl,
              fontWeight: tokens.typography.fontWeights.extrabold,
              color: tokens.colors.textPrimary,
              lineHeight: 1.2,
            }}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography
              sx={{
                fontSize: tokens.typography.fontSizes.sm,
                color: tokens.colors.textSecondary,
                mt: '2px',
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>
      </Box>

      {/* Error */}
      {error && (
        <Box
          sx={{
            mb: `${tokens.spacing.lg}px`,
            p: `${tokens.spacing.base}px`,
            borderRadius: `${tokens.radius.md}px`,
            bgcolor: tokens.colors.errorLight,
            border: `1px solid ${tokens.colors.error}25`,
          }}
        >
          <Typography
            sx={{
              fontSize: tokens.typography.fontSizes.sm,
              color: tokens.colors.error,
              fontWeight: tokens.typography.fontWeights.medium,
            }}
          >
            {error}
          </Typography>
        </Box>
      )}

      {/* Card body */}
      <Box
        sx={{
          bgcolor: tokens.colors.surface,
          borderRadius: `${tokens.radius.lg}px`,
          border: `1px solid ${tokens.colors.divider}`,
          boxShadow: tokens.shadows.card,
          p: `${tokens.spacing.xxl}px`,
          transition: tokens.motion.transitions.interaction,
          '&:hover': {
            boxShadow: tokens.shadows.elevated,
          },
        }}
      >
        {children}
      </Box>
    </Box>
  )
}

export default FormCard
