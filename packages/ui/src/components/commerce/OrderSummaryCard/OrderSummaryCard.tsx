import React from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined'
import { tokens } from '@mitumba/tokens'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import type { OrderSummaryCardProps } from './OrderSummaryCard.types'
import { formatMoney, useMitumbaFormat } from '../../../format'

/**
 * OrderSummaryCard — sticky sidebar card for cart/checkout.
 * Matches CartItem design language: tokens.radius.lg, tokens.shadows.card, hover-lift.
 */
export function OrderSummaryCard({
  items,
  total,
  totalKes,
  actionLabel = 'Checkout',
  onAction,
  loading = false,
  disabled = false,
  trustLine,
  sx,
  titleLevel,
  look = 'default',
}: OrderSummaryCardProps) {
  const mp = look === 'marketplace'
  const { money } = useMitumbaFormat()
  const titleId = React.useId()
  return (
    <Box
      component="section"
      aria-labelledby={titleId}
      sx={[
        {
          bgcolor: tokens.colors.surface,
          borderRadius: `${mp ? tokens.radius.xl : tokens.radius.lg}px`,
          border: `1px solid ${tokens.colors.divider}`,
          boxShadow: mp ? 'none' : tokens.shadows.card,
          p: mp ? `${tokens.spacing.xl}px` : `${tokens.spacing.xxl}px`,
          transition: tokens.motion.transitions.interaction,
          '&:hover': mp ? undefined : {
            boxShadow: tokens.shadows.elevated,
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {/* Title */}
      <SemanticTitle
        titleLevel={titleLevel}
        id={titleId}
        sx={{
          fontSize: mp ? tokens.typography.fontSizes.md : tokens.typography.fontSizes.lg,
          fontWeight: mp ? tokens.typography.fontWeights.extrabold : tokens.typography.fontWeights.bold,
          fontFamily: mp ? tokens.typography.fontFamilies.heading : undefined,
          color: tokens.colors.textPrimary,
          mb: mp ? `${tokens.spacing.base}px` : `${tokens.spacing.xl}px`,
        }}
      >
        Order Summary
      </SemanticTitle>

      {/* Line items as a description list of monetary label/value pairs */}
      <Box
        component="dl"
        sx={{ display: 'flex', flexDirection: 'column', gap: `${tokens.spacing.base}px`, m: 0, mb: `${tokens.spacing.xl}px` }}
      >
        {items.map((item) => (
          <Box key={item.label} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography
              component="dt"
              sx={{
                fontSize: mp ? tokens.typography.fontSizes.base : tokens.typography.fontSizes.sm,
                color: mp ? tokens.colors.textPrimary : tokens.colors.textSecondary,
                fontWeight: tokens.typography.fontWeights.medium,
              }}
            >
              {item.label}
            </Typography>
            <Typography
              component="dd"
              sx={{
                m: 0,
                fontSize: mp ? tokens.typography.fontSizes.base : tokens.typography.fontSizes.sm,
                fontWeight: tokens.typography.fontWeights.bold,
                color: item.isDiscount ? tokens.colors.green : tokens.colors.textPrimary,
              }}
            >
              {item.isDiscount ? '−' : ''}{formatMoney(item.amount ?? item.amountKes ?? 0, money)}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Divider */}
      <Box sx={{ height: '1px', bgcolor: tokens.colors.divider, mb: `${tokens.spacing.xl}px` }} />

      {/* Total as its own label/value pair */}
      <Box
        component="dl"
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', m: 0, mb: `${tokens.spacing.xxl}px` }}
      >
        <Typography
          component="dt"
          sx={{
            fontSize: tokens.typography.fontSizes.lg,
            fontWeight: tokens.typography.fontWeights.extrabold,
            fontFamily: mp ? tokens.typography.fontFamilies.heading : undefined,
            color: tokens.colors.textPrimary,
          }}
        >
          Total
        </Typography>
        <Typography
          component="dd"
          sx={{
            m: 0,
            fontSize: mp ? tokens.typography.fontSizes.lg : tokens.typography.fontSizes.xl,
            fontWeight: tokens.typography.fontWeights.extrabold,
            fontFamily: mp ? tokens.typography.fontFamilies.heading : undefined,
            color: mp ? tokens.colors.textPrimary : tokens.colors.green,
          }}
        >
          {formatMoney(total ?? totalKes ?? 0, money)}
        </Typography>
      </Box>

      {/* Action button */}
      {onAction && (
        <MitumbaPrimaryButton
          label={loading ? 'Processing...' : actionLabel}
          onClick={onAction}
          loading={loading}
          disabled={disabled || loading}
          fullWidth
          size="large"
          sx={mp ? { bgcolor: tokens.colors.greenDark, '&:hover': { bgcolor: tokens.colors.green } } : undefined}
        />
      )}

      {/* Trust line */}
      {trustLine && (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: `${tokens.spacing.xs}px`, mt: `${tokens.spacing.base}px` }}>
          {!mp && <ShieldOutlinedIcon sx={{ fontSize: 14, color: tokens.colors.textSecondary }} />}
          <Typography
            sx={{
              fontSize: tokens.typography.fontSizes.xs,
              color: tokens.colors.textSecondary,
              fontWeight: mp ? tokens.typography.fontWeights.regular : tokens.typography.fontWeights.semibold,
              textAlign: mp ? 'center' : undefined,
            }}
          >
            {trustLine}
          </Typography>
        </Box>
      )}
    </Box>
  )
}

export default OrderSummaryCard
