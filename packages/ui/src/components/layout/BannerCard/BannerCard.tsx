/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import type { BannerCardProps } from './BannerCard.types';

const { colors, spacing, radius } = tokens;
const { fontFamilies, textStyles } = tokens.typography;

/*
 * Plain values from the chosen design (seller shops, B family) with no token: the 96 px banner cropped at 40%, the 10 px
 * tile corners, and the tile labels at 11 px as drawn (under the 12 px floor). The empty name is drawn in textSecondary,
 * not the mockup's textTertiary (2.8:1).
 */
const BANNER_HEIGHT = 96;
const MARK_OVERLAP = -24;

/** A shop's card as buyers and the team see it: a banner, the mark over it, the name and a line, two tiles and an action. */
export function BannerCard({ bannerSrc, mark, name, placeholderName = '', line, tags, tiles, action, preview, width }: BannerCardProps): React.ReactElement {
  const titleId = React.useId();
  const shownName = name?.trim() ? name : placeholderName;
  const empty = !name?.trim();
  const inertProps = preview ? ({ inert: '' } as Record<string, string>) : {};

  const card = (
    <Box
      component={preview ? 'div' : 'article'}
      aria-labelledby={preview ? undefined : titleId}
      {...inertProps}
      sx={{ width: width ?? '100%', maxWidth: '100%', boxSizing: 'border-box', borderRadius: `${radius.cardLg}px`, bgcolor: colors.white, border: `1px solid ${colors.divider}`, overflow: 'hidden' }}
    >
      <Box sx={{ position: 'relative', height: BANNER_HEIGHT, bgcolor: colors.backgroundSunken }}>
        {bannerSrc && <Box component="img" src={bannerSrc} alt="" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%' }} />}
        {tags && <Box sx={{ position: 'absolute', top: spacing.mdPlus, right: spacing.mdPlus, display: 'flex', gap: `${spacing.sm}px` }}>{tags}</Box>}
      </Box>
      <Box sx={{ p: `0 ${spacing.lg}px ${spacing.lg}px`, display: 'grid', gap: `${spacing.mdPlus}px` }}>
        <Box sx={{ mt: `${MARK_OVERLAP}px`, position: 'relative', display: 'inline-flex', width: 'fit-content' }}>{mark}</Box>
        <Box>
          <Box id={titleId} component="h3" sx={{ m: 0, fontFamily: fontFamilies.heading, fontSize: 16, fontWeight: 800, lineHeight: 1.25, color: empty ? colors.textSecondary : colors.textPrimary }}>{shownName}</Box>
          {line && <Box sx={{ mt: '2px', fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 500, lineHeight: 1.4, color: colors.textSecondary }}>{line}</Box>}
        </Box>
        {tiles && tiles.length > 0 && (
          <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: `${spacing.md}px` }}>
            {tiles.slice(0, 2).map((t) => (
              <Box key={t.label} sx={{ p: `${spacing.md}px ${spacing.mdPlus}px`, borderRadius: '10px', bgcolor: t.tone === 'warn' ? colors.warningLight : colors.background, color: t.tone === 'warn' ? colors.warningText : colors.textPrimary }}>
                <Box component="dt" sx={{ fontFamily: fontFamilies.body, fontSize: 11, fontWeight: 600, lineHeight: 1.3, color: t.tone === 'warn' ? colors.warningText : colors.textSecondary }}>{t.label}</Box>
                <Box component="dd" sx={{ m: 0, mt: '2px', fontFamily: fontFamilies.heading, fontSize: 13.5, fontWeight: 800, lineHeight: 1.2 }}>{t.value}</Box>
              </Box>
            ))}
          </Box>
        )}
        {action && <Box sx={{ display: 'grid', '& > *': { width: '100%' } }}>{action}</Box>}
      </Box>
    </Box>
  );

  if (!preview) return card;
  const { eyebrow } = textStyles;
  return (
    <Box component="figure" sx={{ m: 0, display: 'grid', gap: `${spacing.mdPlus}px`, width: width ?? '100%', maxWidth: '100%' }}>
      <Box component="figcaption" sx={{ order: -1, display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, color: colors.greenDark, fontFamily: eyebrow.fontFamily, fontSize: eyebrow.fontSize, fontWeight: eyebrow.fontWeight, letterSpacing: eyebrow.letterSpacing, textTransform: 'uppercase', lineHeight: 1.2 }}>
        <MaterialSymbol name="visibility" size={18} />
        {preview.eyebrow}
      </Box>
      {card}
      {preview.caption && <Box sx={{ fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 500, lineHeight: 1.4, color: colors.textSecondary }}>{preview.caption}</Box>}
    </Box>
  );
}

export default BannerCard;
