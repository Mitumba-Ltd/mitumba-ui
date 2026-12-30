import React from 'react';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import { tokens } from '@mitumba/tokens';
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton';
import { SemanticTitle } from '../../../internal/SemanticTitle';
import { formatMoney, useMitumbaFormat } from '../../../format';
import type { HeadingLevel } from '../../../types/semantic';
import type { VAZIShowcaseItem, VAZIShowcaseOutfit, VAZIShowcaseProps } from './VAZIShowcase.types';

type Props = Pick<VAZIShowcaseProps, 'activeItemId' | 'onActiveItem' | 'onItemClick' | 'onSwap' | 'onAddItem' | 'onShopAll' | 'addAllLabel' | 'loading'> & {
  outfit?: VAZIShowcaseOutfit;
  titleLevel?: HeadingLevel;
};

const WIDE = { xs: 'none', md: 'inline' } as const;

/** The look page where the photo is the menu: a numbered hotspot per piece, a list with the same pieces, a card for the tapped one. */
export function TapPhotoLook({ outfit, loading, titleLevel, activeItemId, onActiveItem, onItemClick, onSwap, onAddItem, onShopAll, addAllLabel = 'Add complete look to cart' }: Props): React.ReactElement {
  const { money } = useMitumbaFormat();

  if (loading || !outfit) {
    return (
      <Box role="region" aria-label="VAZI look" aria-busy="true" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 400px' }, minHeight: 480 }}>
        <Skeleton variant="rectangular" sx={{ minHeight: 360, height: '100%' }} />
        <Box sx={{ p: `${tokens.spacing.xl}px`, display: 'grid', gap: `${tokens.spacing.base}px`, alignContent: 'start' }}>
          <Skeleton variant="text" width="60%" height={40} />
          {[0, 1, 2].map((n) => <Skeleton key={n} variant="rounded" height={52} />)}
        </Box>
      </Box>
    );
  }

  const active = outfit.items.find((item) => item.id === activeItemId);
  const open = (id: string) => { onActiveItem?.(id === activeItemId ? null : id); };
  const available = outfit.items.filter((item) => item.status !== 'sold');

  return (
    <Box
      role="region"
      aria-label="VAZI look"
      sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 400px' }, backgroundColor: tokens.colors.background, color: tokens.colors.textPrimary, pb: { xs: '88px', md: 0 } }}
    >
      <Box sx={{ position: 'relative', lineHeight: 0, backgroundColor: tokens.colors.surface }}>
        <Box component="img" src={outfit.modelMediaUrl} alt={outfit.modelAlt} sx={{ width: '100%', height: 'auto', display: 'block', maxHeight: { md: '80vh' }, objectFit: 'cover' }} />
        <Box sx={{ position: 'absolute', top: `${tokens.spacing.lg}px`, left: `${tokens.spacing.lg}px`, px: `${tokens.spacing.base}px`, py: `${tokens.spacing.xs}px`, borderRadius: `${tokens.radius.full}px`, backgroundColor: tokens.colors.white, lineHeight: 1.4 }}>
          <Typography component="span" sx={{ fontSize: tokens.typography.fontSizes.xs, fontWeight: 800, letterSpacing: '0.12em', color: tokens.colors.earth }}>VAZI</Typography>
        </Box>
        {outfit.items.map((item, index) => item.hotspot ? (
          <Box
            key={item.id}
            component="button"
            type="button"
            aria-label={`${item.title}, piece ${index + 1}`}
            aria-pressed={item.id === activeItemId}
            onClick={() => open(item.id)}
            sx={{
              all: 'unset', boxSizing: 'border-box', position: 'absolute', left: `${item.hotspot.x}%`, top: `${item.hotspot.y}%`, transform: 'translate(-50%, -50%)',
              display: 'inline-flex', alignItems: 'center', gap: `${tokens.spacing.sm}px`, cursor: 'pointer', lineHeight: 1.2,
              minWidth: 28, minHeight: 28, p: { xs: 0, md: '4px 10px 4px 4px' }, borderRadius: `${tokens.radius.full}px`,
              backgroundColor: { xs: item.id === activeItemId ? tokens.colors.greenDark : tokens.colors.greenDark, md: tokens.colors.white },
              boxShadow: '0 1px 4px rgba(0,0,0,0.2)', opacity: item.status === 'sold' ? 0.6 : 1,
              outline: item.id === activeItemId ? `2px solid ${tokens.colors.green}` : 'none', outlineOffset: 2,
              '&:focus-visible': { outline: `2px solid ${tokens.colors.green}`, outlineOffset: 2 },
            }}
          >
            <Box component="span" sx={{ width: 20, height: 20, mx: { xs: 'auto', md: 0 }, borderRadius: '50%', backgroundColor: tokens.colors.greenDark, color: tokens.colors.white, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: tokens.typography.fontSizes.xs, fontWeight: 800 }}>{index + 1}</Box>
            <Box component="span" sx={{ display: WIDE, fontSize: tokens.typography.fontSizes.xs, fontWeight: 800, color: tokens.colors.textPrimary, whiteSpace: 'nowrap' }}>{item.title}</Box>
          </Box>
        ) : null)}
      </Box>

      <Box sx={{ p: { xs: `${tokens.spacing.lg}px`, md: `${tokens.spacing.xxxl}px ${tokens.spacing.xxxl}px ${tokens.spacing.xxl}px` }, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <SemanticTitle titleLevel={titleLevel} sx={{ m: 0, fontSize: { xs: tokens.typography.fontSizes.xxl, md: tokens.typography.fontSizes.xxxl }, fontWeight: 800 }}>
          {outfit.title ?? 'This look'}
        </SemanticTitle>
        <Typography sx={{ mt: `${tokens.spacing.sm}px`, mb: `${tokens.spacing.base}px`, display: { xs: 'none', md: 'block' }, fontSize: tokens.typography.fontSizes.base, color: tokens.colors.textSecondary }}>
          {outfit.description ?? 'Tap a dot on the photo to see a piece.'}
        </Typography>

        {active ? (
          <Box role="group" aria-label={`${active.title} card`} sx={{ order: { xs: 2, md: 0 }, mb: `${tokens.spacing.base}px`, p: `${tokens.spacing.base}px`, border: `1px solid ${tokens.colors.green}`, borderRadius: `${tokens.radius.lg}px`, backgroundColor: tokens.colors.surface }}>
            <Typography sx={{ fontWeight: 800, fontSize: tokens.typography.fontSizes.md }}>{active.title}</Typography>
            <Typography sx={{ fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.textSecondary }}>
              {[formatMoney(active.price, money), active.shopName].filter(Boolean).join(' · ')}
            </Typography>
            {active.status === 'sold' ? (
              <Typography role="status" sx={{ mt: `${tokens.spacing.sm}px`, fontSize: tokens.typography.fontSizes.sm, fontWeight: 700, color: tokens.colors.error }}>Sold while you were adding. Swap it for another piece.</Typography>
            ) : null}
            <Box sx={{ mt: `${tokens.spacing.md}px`, display: 'flex', gap: `${tokens.spacing.md}px` }}>
              <MitumbaPrimaryButton variant="greenDark" height={44} label="Add" disabled={active.status === 'sold'} onClick={() => onAddItem?.(active.id)} />
              <MitumbaPrimaryButton label="Swap" variant="outline" height={44} onClick={() => onSwap?.(active.id)} />
              <Box component="button" type="button" onClick={() => onActiveItem?.(null)} sx={{ all: 'unset', cursor: 'pointer', ml: 'auto', fontSize: tokens.typography.fontSizes.sm, fontWeight: 700, color: tokens.colors.textSecondary, '&:focus-visible': { outline: `2px solid ${tokens.colors.green}` } }}>Close</Box>
            </Box>
          </Box>
        ) : null}

        <Box component="ul" aria-label="Pieces in this look" sx={{ order: 1, listStyle: 'none', m: 0, p: 0, borderTop: `1px solid ${tokens.colors.divider}` }}>
          {outfit.items.map((item: VAZIShowcaseItem, index) => (
            <Box component="li" key={item.id} sx={{ borderBottom: `1px solid ${tokens.colors.divider}` }}>
              <Box
                component="button"
                type="button"
                onClick={() => { open(item.id); onItemClick?.(item.id); }}
                aria-label={`${item.title}, ${formatMoney(item.price, money)}${item.status === 'sold' ? ', sold' : ''}`}
                sx={{ all: 'unset', boxSizing: 'border-box', width: '100%', display: 'flex', alignItems: 'center', gap: `${tokens.spacing.base}px`, py: `${tokens.spacing.base}px`, minHeight: 52, cursor: 'pointer', '&:focus-visible': { outline: `2px solid ${tokens.colors.green}`, outlineOffset: -2 } }}
              >
                <Box component="img" src={item.imageUrl} alt="" sx={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', flexShrink: 0, backgroundColor: tokens.colors.surface }} />
                <Box sx={{ flex: 1, minWidth: 0, opacity: item.status === 'sold' ? 0.5 : 1 }}>
                  <Typography component="span" sx={{ display: 'block', fontWeight: 800, fontSize: tokens.typography.fontSizes.md, textDecoration: item.status === 'sold' ? 'line-through' : 'none' }}>{item.title}</Typography>
                  {item.detail ? <Typography component="span" sx={{ display: 'block', fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.textSecondary }}>{item.detail}</Typography> : null}
                </Box>
                <Typography component="span" sx={{ fontWeight: 800, fontSize: tokens.typography.fontSizes.base }}>{formatMoney(item.price, money)}</Typography>
                <Box component="span" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{item.hotspot ? `Piece ${index + 1} on the photo` : ''}</Box>
              </Box>
            </Box>
          ))}
        </Box>

        <Box sx={{ mt: { md: 'auto' }, order: 3, position: { xs: 'fixed', md: 'static' }, left: 0, right: 0, bottom: 0, zIndex: 5, display: { xs: 'flex', md: 'block' }, alignItems: 'center', justifyContent: 'space-between', gap: `${tokens.spacing.lg}px`, p: { xs: `${tokens.spacing.base}px ${tokens.spacing.lg}px`, md: `${tokens.spacing.xxl}px 0 0` }, backgroundColor: { xs: tokens.colors.white, md: 'transparent' }, borderTop: { xs: `1px solid ${tokens.colors.divider}`, md: 0 } }}>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'baseline' }, mb: { md: `${tokens.spacing.base}px` } }}>
            <Typography component="span" sx={{ fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.textSecondary }}>Total</Typography>
            <Typography component="span" sx={{ fontSize: { xs: tokens.typography.fontSizes.lg, md: tokens.typography.fontSizes.xxl }, fontWeight: 800 }}>{formatMoney(outfit.totalPrice, money)}</Typography>
          </Box>
          <MitumbaPrimaryButton variant="greenDark" label={addAllLabel} disabled={available.length === 0} onClick={() => onShopAll?.(outfit.id)} sx={{ minWidth: { xs: 180, md: '100%' } }} />
        </Box>
      </Box>
    </Box>
  );
}

export default TapPhotoLook;
