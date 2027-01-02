import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { tokens } from '@mitumba/tokens';
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton';
import { SemanticTitle } from '../../../internal/SemanticTitle';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import type { UnauthenticatedStateProps } from './UnauthenticatedState.types';

/**
 * UnauthenticatedState — shown on pages that require login when the user
 * is not authenticated. Centered on page with icon, title, subtitle, and
 * sign-in CTA. Follows EmptyState visual pattern.
 */
export function UnauthenticatedState({
  title,
  subtitle,
  icon,
  signInLabel = 'Sign In',
  onSignIn,
  secondaryAction,
  titleLevel,
  benefits,
  primary,
  secondary,
  variant = 'page',
}: UnauthenticatedStateProps): React.ReactElement {
  const displayIcon = icon || <LockOutlinedIcon />;
  const first = primary ?? { label: signInLabel, onClick: onSignIn };
  const second: { label: string; onClick?: () => void; href?: string } | undefined = secondary ?? secondaryAction;
  const framed = variant !== 'page';

  if (variant === 'banner') {
    const pill = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 44, px: '20px', borderRadius: `${tokens.radius.full}px`, fontFamily: tokens.typography.fontFamilies.heading, fontWeight: 700, fontSize: tokens.typography.fontSizes.base, textDecoration: 'none', cursor: 'pointer', whiteSpace: 'nowrap' } as const;
    return (
      <Box sx={{ boxSizing: 'border-box', display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'stretch', md: 'center' }, gap: { xs: `${tokens.spacing.lg}px`, md: `${tokens.spacing.xl}px` }, bgcolor: tokens.colors.greenLight, borderRadius: `${tokens.radius.xl}px`, p: { xs: `${tokens.spacing.lg}px`, md: `${tokens.spacing.xl}px` }, textAlign: 'start' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.lg}px`, flex: 1, minWidth: 0 }}>
          <Box aria-hidden sx={{ width: 56, height: 56, flex: 'none', borderRadius: '50%', bgcolor: tokens.colors.surface, color: tokens.colors.greenDark, display: 'grid', placeItems: 'center', '& svg': { fontSize: 28 } }}>
            {icon || <MaterialSymbol name="storefront" size={28} />}
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <SemanticTitle titleLevel={titleLevel} sx={{ fontFamily: tokens.typography.fontFamilies.heading, fontSize: { xs: 18, md: 18 }, fontWeight: 800, color: tokens.colors.textPrimary, lineHeight: 1.25 }}>{title}</SemanticTitle>
            <Typography sx={{ fontSize: tokens.typography.fontSizes.base, color: tokens.colors.textSecondary, mt: '2px' }}>{subtitle}</Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: `${tokens.spacing.md}px`, flex: 'none', flexWrap: 'wrap' }}>
          <ButtonBase component={first.href ? 'a' : 'button'} href={first.href} onClick={first.onClick} sx={{ ...pill, bgcolor: tokens.colors.greenDark, color: tokens.colors.textOnGreen }}>{first.label}</ButtonBase>
          {second ? <ButtonBase component={second.href ? 'a' : 'button'} href={second.href} onClick={second.onClick} sx={{ ...pill, bgcolor: tokens.colors.surface, color: tokens.colors.greenDark, border: `1px solid ${tokens.colors.greenDark}` }}>{second.label}</ButtonBase> : null}
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        minHeight: framed ? undefined : '60vh',
        px: `${tokens.spacing.xl}px`,
        py: framed ? `${tokens.spacing.xxl}px` : `${tokens.spacing.huge}px`,
        ...(framed ? {
          boxSizing: 'border-box',
          maxWidth: variant === 'inline' ? 420 : 560,
          mx: 'auto',
          bgcolor: tokens.colors.surface,
          border: `1px solid ${tokens.colors.divider}`,
          borderRadius: `${tokens.radius.xl}px`,
          boxShadow: variant === 'inline' ? tokens.shadows.deep : undefined,
        } : {}),
      }}
    >
      {/* Icon */}
      <Box
        sx={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          bgcolor: tokens.colors.background,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: tokens.colors.textDisabled,
          mb: `${tokens.spacing.xl}px`,
          '& svg': { fontSize: 32 },
        }}
      >
        {displayIcon}
      </Box>

      {/* Title */}
      <SemanticTitle
        titleLevel={titleLevel}
        sx={{
          fontSize: tokens.typography.fontSizes.lg,
          fontWeight: 800,
          color: tokens.colors.textPrimary,
          lineHeight: tokens.typography.lineHeights.tight,
          mb: `${tokens.spacing.sm}px`,
        }}
      >
        {title}
      </SemanticTitle>

      {/* Subtitle */}
      <Typography
        sx={{
          fontSize: tokens.typography.fontSizes.base,
          color: tokens.colors.textSecondary,
          lineHeight: tokens.typography.lineHeights.normal,
          maxWidth: 400,
          mb: `${tokens.spacing.xxl}px`,
        }}
      >
        {subtitle}
      </Typography>

      {benefits && benefits.length > 0 && (
        <Box
          component="ul"
          sx={{ listStyle: 'none', m: 0, mb: `${tokens.spacing.xxl}px`, p: 0, display: 'flex', flexDirection: 'column', gap: `${tokens.spacing.md}px`, textAlign: 'start' }}
        >
          {benefits.map((benefit) => (
            <Box component="li" key={benefit.text} sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.base}px`, fontSize: tokens.typography.fontSizes.base, color: tokens.colors.textPrimary }}>
              <Box component="span" aria-hidden sx={{ width: 32, height: 32, flex: 'none', display: 'grid', placeItems: 'center', borderRadius: '50%', bgcolor: tokens.colors.greenLight, color: tokens.colors.greenDark }}>
                <MaterialSymbol name={benefit.icon ?? 'check'} size={18} />
              </Box>
              {benefit.text}
            </Box>
          ))}
        </Box>
      )}

      {/* Sign In button */}
      <Box sx={{ width: '100%', maxWidth: 300, mb: second ? `${tokens.spacing.lg}px` : 0 }}>
        <MitumbaPrimaryButton fullWidth label={first.label} href={first.href} onClick={first.onClick} />
      </Box>

      {/* Secondary action */}
      {second && (
        <ButtonBase
          component={second.href ? 'a' : 'button'}
          href={second.href}
          onClick={second.onClick}
          sx={{
            color: tokens.colors.green,
            fontSize: tokens.typography.fontSizes.base,
            fontWeight: 600,
            cursor: 'pointer',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          {second.label}
        </ButtonBase>
      )}
    </Box>
  );
}

export default UnauthenticatedState;
