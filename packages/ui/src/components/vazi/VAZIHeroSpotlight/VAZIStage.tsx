/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { tokens } from '@mitumba/tokens';
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton';
import { formatMoney, useMitumbaFormat } from '../../../format';
import type { VAZIHeroOutfit, VAZIHeroSpotlightProps } from './VAZIHeroSpotlight.types';
import type { VAZIShowcaseItem } from '../VAZIShowcase/VAZIShowcase.types';

type Labels = NonNullable<VAZIHeroSpotlightProps['labels']>;
const DEFAULT_LABELS: Required<Labels> = {
  flag: 'VAZI',
  look: (n, count, name) => `Look ${n} of ${count} · ${name}`,
  thisLook: (count) => `This look · ${count} items`,
  total: 'Total',
  shop: 'Shop this look',
  pieces: (count) => `${count} pieces`,
  swipe: '↑ swipe for next',
};

const STAGE_BG = 'linear-gradient(180deg,#F7F5F0,#ECE8E0)';
const PHOTO_BG = '#F0EDE8';
/** Offset from the middle photo, width/height scale and opacity of the five stage slots (chosen mockup, 1280). */
const SLOTS = [
  { dx: -440, scale: 0.82, opacity: 0.55 },
  { dx: -220, scale: 0.92, opacity: 0.8 },
  { dx: 0, scale: 1, opacity: 1 },
  { dx: 240, scale: 0.92, opacity: 0.8 },
  { dx: 420, scale: 0.82, opacity: 0.55 },
];

function Flag({ label }: { label: string }): React.ReactElement {
  return (
    <Box component="span" sx={{ height: 24, px: '10px', borderRadius: '12px', bgcolor: tokens.colors.white, boxShadow: tokens.shadows.card, fontWeight: 800, fontSize: 12, letterSpacing: '1.5px', color: tokens.colors.earth, display: 'inline-flex', alignItems: 'center' }}>
      {label}
    </Box>
  );
}

function Thumb({ item, size }: { item: VAZIShowcaseItem; size: number }): React.ReactElement {
  return <Box component="img" src={item.imageUrl} alt="" sx={{ width: size, height: size, borderRadius: '10px', objectFit: 'cover', flexShrink: 0, display: 'block' }} />;
}

/** The chosen feed: one look at a time on a stage (laptop) or a full-bleed photo with a bottom sheet (phone). */
export function VAZIStage({
  outfits, activeIndex, defaultIndex = 0, onIndexChange, lookCount, labels, onShopLook, onItemClick,
}: Pick<VAZIHeroSpotlightProps, 'outfits' | 'activeIndex' | 'defaultIndex' | 'onIndexChange' | 'lookCount' | 'labels' | 'onShopLook' | 'onItemClick'>): React.ReactElement | null {
  const L = { ...DEFAULT_LABELS, ...labels };
  const { money } = useMitumbaFormat();
  const laptop = useMediaQuery('(min-width:900px)');
  const [own, setOwn] = React.useState(defaultIndex);
  const index = Math.min(Math.max(activeIndex ?? own, 0), Math.max(outfits.length - 1, 0));
  const touchY = React.useRef<number | null>(null);
  const outfit: VAZIHeroOutfit | undefined = outfits[index];
  if (!outfit) return null;
  const count = lookCount ?? outfits.length;
  const go = (next: number) => {
    if (next < 0 || next > outfits.length - 1 || next === index) return;
    setOwn(next);
    onIndexChange?.(next);
  };
  const photos = outfit.photos && outfit.photos.length ? outfit.photos : [{ url: outfit.modelMediaUrl, alt: outfit.modelAlt }];
  const mid = Math.floor(photos.length / 2);
  const pad = (n: number) => String(n).padStart(2, '0');
  const label = L.look(pad(index + 1), String(count), outfit.name);

  const onKey = (e: React.KeyboardEvent) => {
    const down = e.key === 'ArrowDown' || e.key === 'ArrowRight';
    const up = e.key === 'ArrowUp' || e.key === 'ArrowLeft';
    if (down || up) { e.preventDefault(); go(index + (down ? 1 : -1)); }
  };
  const touch = {
    onTouchStart: (e: React.TouchEvent) => { touchY.current = e.touches[0]?.clientY ?? null; },
    onTouchEnd: (e: React.TouchEvent) => {
      const y0 = touchY.current; touchY.current = null;
      const y1 = e.changedTouches[0]?.clientY;
      if (y0 == null || y1 == null || Math.abs(y1 - y0) < 48) return;
      go(index + (y1 < y0 ? 1 : -1));
    },
  };
  const live = <Box component="span" aria-live="polite" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{label}</Box>;

  if (!laptop) {
    return (
      <Box role="group" aria-roledescription="carousel" aria-label={label} tabIndex={0} onKeyDown={onKey} {...touch}
        sx={{ position: 'relative', height: 520, bgcolor: PHOTO_BG, overflow: 'hidden', '&:focus-visible': { outline: `2px solid ${tokens.colors.green}`, outlineOffset: -2 } }}>
        {live}
        <Box component="img" src={photos[mid]?.url} alt={photos[mid]?.alt ?? ''} sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <Box sx={{ position: 'absolute', left: 12, top: 12 }}><Flag label={L.flag} /></Box>
        {outfits.length > 1 && (
          <Box aria-hidden sx={{ position: 'absolute', right: 12, top: 200, display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {outfits.slice(0, 4).map((o, k) => (
              <Box key={o.id} component="span" sx={{ width: 4, height: k === Math.min(index, 3) ? 24 : 10, borderRadius: '2px', bgcolor: k === Math.min(index, 3) ? tokens.colors.white : 'rgba(255,255,255,.6)' }} />
            ))}
          </Box>
        )}
        <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, bgcolor: tokens.colors.white, borderRadius: '20px 20px 0 0', p: '10px 16px 14px', boxShadow: tokens.shadows.bottomSheet }}>
          <Box aria-hidden sx={{ width: 40, height: 4, borderRadius: '2px', bgcolor: tokens.colors.border, mx: 'auto', mb: '10px' }} />
          <Typography sx={{ fontSize: 14, fontWeight: 800, color: tokens.colors.textPrimary }}>{L.pieces(outfit.items.length)} · {formatMoney(outfit.totalPrice, money)}</Typography>
          <Box sx={{ display: 'flex', gap: '8px', my: '10px' }}>
            {outfit.items.map((it) => (
              <Box key={it.id} component="button" type="button" aria-label={it.title} onClick={() => onItemClick?.(it.id)} sx={{ all: 'unset', cursor: onItemClick ? 'pointer' : 'default', '&:focus-visible': { outline: `2px solid ${tokens.colors.green}`, outlineOffset: 2, borderRadius: '10px' } }}>
                <Thumb item={it} size={56} />
              </Box>
            ))}
          </Box>
          <MitumbaPrimaryButton label={L.shop} fullWidth onClick={() => onShopLook?.(outfit.id)} sx={{ height: 48, bgcolor: tokens.colors.greenDark, '&:hover': { bgcolor: tokens.colors.greenDark } }} />
          {outfits.length > 1 && <Typography sx={{ fontSize: 12, color: tokens.colors.textSecondary, textAlign: 'center', mt: '6px' }}>{L.swipe}</Typography>}
        </Box>
      </Box>
    );
  }

  return (
    <Box role="group" aria-roledescription="carousel" aria-label={label} tabIndex={0} onKeyDown={onKey}
      sx={{ position: 'relative', height: 620, background: STAGE_BG, overflow: 'hidden', '&:focus-visible': { outline: `2px solid ${tokens.colors.green}`, outlineOffset: -2 } }}>
      {photos.map((ph, k) => {
        const at = photos.length === 5 ? k : 2 + (k - mid);
        const s = SLOTS[at] ?? SLOTS[2];
        return (
          <Box key={ph.url} sx={{ position: 'absolute', left: `calc(50% - 115px + ${s.dx}px)`, top: 60 + (1 - s.scale) * 160, width: 230 * s.scale, height: 460 * s.scale, opacity: s.opacity, borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,.18)', bgcolor: PHOTO_BG }}>
            <Box component="img" src={ph.url} alt={ph.alt} sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </Box>
        );
      })}
      <Box sx={{ position: 'absolute', left: 32, top: 24, display: 'flex', gap: '10px', alignItems: 'center' }}>
        <Flag label={L.flag} />
        <Typography aria-live="polite" sx={{ fontWeight: 700, fontSize: 14, color: tokens.colors.textSecondary }}>{label}</Typography>
      </Box>
      <Box sx={{ position: 'absolute', right: 32, top: 40, width: 300, bgcolor: 'rgba(255,255,255,.82)', backdropFilter: 'blur(10px)', borderRadius: '18px', p: '16px', boxShadow: tokens.shadows.deep }}>
        <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: tokens.colors.earth }}>{L.thisLook(outfit.items.length)}</Typography>
        {outfit.items.map((it) => (
          <Box key={it.id} component="button" type="button" onClick={() => onItemClick?.(it.id)} sx={{ all: 'unset', boxSizing: 'border-box', width: '100%', display: 'flex', gap: '12px', alignItems: 'center', py: '6px', cursor: onItemClick ? 'pointer' : 'default', '&:focus-visible': { outline: `2px solid ${tokens.colors.green}`, outlineOffset: 2 } }}>
            <Thumb item={it} size={44} />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography sx={{ fontWeight: 700, fontSize: 14, color: tokens.colors.textPrimary }}>{it.title}</Typography>
              {it.detail && <Typography sx={{ fontSize: 12.5, color: tokens.colors.textSecondary }}>{it.detail}</Typography>}
            </Box>
            <Typography component="b" sx={{ fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap', color: tokens.colors.textPrimary }}>{formatMoney(it.price, money)}</Typography>
          </Box>
        ))}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mt: '8px', mb: '12px' }}>
          <Typography sx={{ fontSize: 12, color: tokens.colors.textSecondary }}>{L.total}</Typography>
          <Typography component="b" sx={{ fontSize: 16, fontWeight: 800, color: tokens.colors.textPrimary }}>{formatMoney(outfit.totalPrice, money)}</Typography>
        </Box>
        <MitumbaPrimaryButton label={L.shop} fullWidth onClick={() => onShopLook?.(outfit.id)} sx={{ height: 44, bgcolor: tokens.colors.greenDark, '&:hover': { bgcolor: tokens.colors.greenDark } }} />
      </Box>
    </Box>
  );
}
