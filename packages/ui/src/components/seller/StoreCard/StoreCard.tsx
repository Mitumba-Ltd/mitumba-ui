import React from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { SemanticSurface } from '../../../internal/SemanticSurface'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import type { StoreCardProps } from './StoreCard.types'
import { StoreCardPhotos } from './StoreCardPhotos'

/**
 * StoreCard — clickable store selector card for the seller dashboard.
 * Shows avatar (initials fallback), name, subtitle, and trailing chevron.
 * Matches CartItem materialness: tokens.radius.lg, shadows.card, hover-lift.
 */
export function StoreCard({
  name,
  avatarUrl,
  subtitle,
  onClick,
  sx,
  titleLevel,
  href,
  linkComponent,
  coverImages,
  cityLabel,
  ratingLabel,
  followerCountLabel,
  verified,
  verifiedLabel,
  followSlot,
  look,
  footerLabel,
  badge,
  menuSlot,
}: StoreCardProps) {
  if (look === 'inset' || look === 'latest') {
    return <StoreCardPhotos look={look} {...{ name, avatarUrl, subtitle, cityLabel, ratingLabel, followerCountLabel, coverImages, followSlot, footerLabel, badge, menuSlot, href, linkComponent, onClick, titleLevel, sx }} />
  }
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const isInteractive = Boolean(href) || Boolean(onClick)
  // Unique accessible name so multiple StoreCards are distinguishable.
  const accessibleName = subtitle ? `${name}, ${subtitle}` : name
  const mk = look === 'marketplace'
  const rich = mk || Boolean(coverImages?.length || cityLabel || ratingLabel || followerCountLabel || verified || followSlot)
  if (rich) {
    const facts = [cityLabel, ratingLabel, followerCountLabel].filter(Boolean).join(' · ')
    return (
      <Box
        component="article"
        sx={[{ boxSizing: 'border-box', width: '100%', overflow: 'hidden', bgcolor: tokens.colors.surface, border: `1px solid ${tokens.colors.divider}`, borderRadius: `${tokens.radius.xl}px`, boxShadow: mk ? 'none' : tokens.shadows.card }, ...(Array.isArray(sx) ? sx : [sx])]}
      >
        {coverImages && coverImages.length > 0 && (
          <Box data-testid="store-card-strip" sx={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(3, coverImages.length)}, 1fr)`, gridTemplateRows: '100%', overflow: 'hidden', gap: mk ? 0 : `${tokens.spacing.xxs}px`, height: mk ? { xs: 96, md: 120 } : 104, bgcolor: tokens.colors.background }}>
            {coverImages.slice(0, 3).map((src) => <Box key={src} component="img" src={src} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />)}
          </Box>
        )}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.base}px`, p: `${tokens.spacing.base}px ${tokens.spacing.lg}px` }}>
          <SemanticSurface
            href={href}
            linkComponent={linkComponent}
            onClick={onClick}
            aria-label={isInteractive ? accessibleName : undefined}
            sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.base}px`, flex: 1, minWidth: 0, p: 0, border: 0, bgcolor: 'transparent', textAlign: 'start', color: 'inherit', textDecoration: 'none', appearance: 'none', cursor: isInteractive ? 'pointer' : 'default', '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: '2px', borderRadius: `${tokens.radius.lg}px` } }}
          >
            <Avatar src={avatarUrl} alt="" sx={{ width: 44, height: 44, bgcolor: mk ? tokens.colors.greenLight : tokens.colors.green, color: mk ? tokens.colors.greenDark : undefined, fontWeight: tokens.typography.fontWeights.bold, fontSize: tokens.typography.fontSizes.base }}>{initials}</Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <SemanticTitle titleLevel={titleLevel} sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.xs}px`, fontSize: mk ? 16 : tokens.typography.fontSizes.basePlus, fontWeight: mk ? 800 : tokens.typography.fontWeights.bold, fontFamily: mk ? tokens.typography.fontFamilies.heading : undefined, color: tokens.colors.textPrimary, lineHeight: 1.2 }}>
                <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</Box>
                {verified && (
                  <Box component="span" role={verifiedLabel ? 'img' : undefined} aria-label={verifiedLabel} aria-hidden={verifiedLabel ? undefined : true} sx={{ display: 'inline-flex', color: tokens.colors.greenDark }}>
                    <MaterialSymbol name="verified" size={16} filled />
                  </Box>
                )}
              </SemanticTitle>
              {(facts || subtitle) && <Typography sx={{ fontSize: mk ? 13 : tokens.typography.fontSizes.sm, color: tokens.colors.textSecondary, mt: '2px' }}>{facts || subtitle}</Typography>}
            </Box>
          </SemanticSurface>
          {followSlot}
        </Box>
        {mk && footerLabel ? <Typography data-testid="store-card-footer" sx={{ px: `${tokens.spacing.lg}px`, pb: `${tokens.spacing.base}px`, fontSize: 13, color: tokens.colors.textSecondary }}>{footerLabel}</Typography> : null}
      </Box>
    )
  }

  return (
    <SemanticSurface
      href={href}
      linkComponent={linkComponent}
      onClick={onClick}
      aria-label={isInteractive ? accessibleName : undefined}
      sx={[
        {
          display: 'flex',
          alignItems: 'center',
          gap: `${tokens.spacing.base}px`,
          p: `${tokens.spacing.lg}px`,
          width: '100%',
          textAlign: 'left',
          boxSizing: 'border-box',
          bgcolor: tokens.colors.surface,
          borderRadius: `${tokens.radius.lg}px`,
          border: `1px solid ${tokens.colors.divider}`,
          boxShadow: tokens.shadows.card,
          color: 'inherit',
          textDecoration: 'none',
          appearance: 'none',
          cursor: isInteractive ? 'pointer' : 'default',
          transition: tokens.motion.transitions.interaction,
          '&:hover': isInteractive ? {
            transform: 'translateY(-2px)',
            boxShadow: tokens.shadows.elevated,
            borderColor: tokens.colors.green,
          } : {},
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {/* Avatar */}
      <Avatar
        src={avatarUrl}
        alt={name}
        sx={{
          width: 48,
          height: 48,
          bgcolor: tokens.colors.green,
          fontWeight: tokens.typography.fontWeights.bold,
          fontSize: tokens.typography.fontSizes.base,
        }}
      >
        {initials}
      </Avatar>

      {/* Info */}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <SemanticTitle
          titleLevel={titleLevel}
          sx={{
            fontSize: tokens.typography.fontSizes.base,
            fontWeight: tokens.typography.fontWeights.bold,
            color: tokens.colors.textPrimary,
            lineHeight: 1.2,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {name}
        </SemanticTitle>
        {subtitle && (
          <Typography
            sx={{
              fontSize: tokens.typography.fontSizes.xs,
              color: tokens.colors.textSecondary,
              mt: '2px',
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>

      {/* Chevron */}
      {isInteractive && (
        <ChevronRightIcon sx={{ fontSize: 20, color: tokens.colors.textDisabled }} />
      )}
    </SemanticSurface>
  )
}

export default StoreCard
