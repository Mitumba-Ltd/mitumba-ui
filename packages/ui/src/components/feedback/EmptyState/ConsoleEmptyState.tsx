import React from 'react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton';
import { SemanticTitle } from '../../../internal/SemanticTitle';
import type { EmptyStateActionConfig, EmptyStateProps } from './EmptyState.types';

const { colors, radius, shadows, spacing } = tokens;
const { heading, body } = tokens.typography.fontFamilies;

// Plain dimensions the designs draw and no token covers: the 44 x 32 px snug padding, the 21 px title,
// the 84 x 104 and 64 x 80 photos and their 6 degree fan, the 64 px tile, the 34 px icon, the 13 px line,
// the 380 px plain width and the 420 to 440 px line widths.
const PADDING = { regular: '48px 32px', snug: '44px 32px', phone: '28px 20px' } as const;

export function isActionConfig(a: unknown): a is EmptyStateActionConfig {
  return typeof a === 'object' && a !== null && !React.isValidElement(a) && 'label' in a && 'onClick' in a;
}

function Media({ media, phone }: { media: NonNullable<EmptyStateProps['media']>; phone: boolean }) {
  if (media.kind === 'tile') {
    return (
      <Box
        aria-hidden
        data-testid="empty-state-media"
        sx={{
          display: 'inline-flex',
          width: 64,
          height: 64,
          borderRadius: `${radius.cardLg}px`,
          backgroundColor: colors.greenLight,
          color: colors.greenDark,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <MaterialSymbol name={media.icon} size={34} />
      </Box>
    );
  }
  const srcs = media.srcs.slice(0, 3);
  const mid = (srcs.length - 1) / 2;
  const w = phone ? 64 : 84;
  const h = phone ? 80 : 104;
  return (
    <Box aria-hidden data-testid="empty-state-media" sx={{ display: 'flex', justifyContent: 'center', gap: `${spacing.mdPlus}px` }}>
      {srcs.map((src, i) => (
        <Box
          key={src}
          component="img"
          src={src}
          alt=""
          sx={{
            display: 'block',
            width: w,
            height: h,
            objectFit: 'cover',
            borderRadius: `${radius.control}px`,
            backgroundColor: colors.background,
            transform: `rotate(${(i - mid) * 6}deg)`,
            opacity: 0.9,
          }}
        />
      ))}
    </Box>
  );
}

/** The console's empty and all-done panels: a picture, a title, one line and up to two actions. */
export function ConsoleEmptyState({
  title,
  subtitle,
  action,
  secondaryAction,
  media,
  variant = 'card',
  cardPadding = 'regular',
  titleSize = 'md',
  lineMaxWidth = 440,
  titleLevel = 2,
}: Omit<EmptyStateProps, 'illustration' | 'icon'>): React.ReactElement {
  const card = variant === 'card';
  const phone = cardPadding === 'phone';
  const lg = titleSize === 'lg';
  let titleTop = 0;
  if (media) titleTop = lg ? 20 : 16;
  const primary = isActionConfig(action) ? (
    <MitumbaPrimaryButton label={action.label} onClick={action.onClick} variant={action.variant || 'primary'} />
  ) : (
    action
  );

  return (
    <Box
      data-testid="empty-state"
      sx={{
        boxSizing: 'border-box',
        textAlign: 'center',
        ...(card
          ? {
              width: '100%',
              p: PADDING[cardPadding],
              backgroundColor: colors.white,
              borderRadius: `${radius.card}px`,
              border: `1px solid ${colors.divider}`,
              boxShadow: shadows.hairline,
            }
          : { maxWidth: 380, mx: 'auto' }),
      }}
    >
      {media && <Media media={media} phone={phone} />}
      <SemanticTitle
        titleLevel={titleLevel}
        sx={{
          m: 0,
          mt: `${titleTop}px`,
          fontFamily: heading,
          fontWeight: 800,
          fontSize: lg ? 21 : 20,
          lineHeight: card ? 1.2 : 'normal',
          color: colors.textPrimary,
        }}
      >
        {title}
      </SemanticTitle>
      <Box
        component="p"
        sx={{
          m: 0,
          mt: `${spacing.md}px`,
          mx: 'auto',
          maxWidth: card ? lineMaxWidth : undefined,
          fontFamily: body,
          fontWeight: 500,
          fontSize: 13,
          lineHeight: 1.45,
          color: colors.textSecondary,
        }}
      >
        {subtitle}
      </Box>
      {(primary || secondaryAction) && (
        <Box
          data-testid="empty-state-actions"
          sx={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: `${spacing.mdPlus}px`,
            mt: card ? `${spacing.lgPlus}px` : `${spacing.lg}px`,
          }}
        >
          {primary}
          {secondaryAction}
        </Box>
      )}
    </Box>
  );
}
