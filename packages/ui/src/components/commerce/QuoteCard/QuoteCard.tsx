import React from 'react';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import type { QuoteCardProps, QuoteColumnsProps } from './QuoteCard.types';

const { colors, spacing, radius } = tokens;
const { fontFamilies } = tokens.typography;

/** One offer in a side-by-side comparison: tags, validity, the seller, the price and total, facts, a note, Accept and Message. */
export function QuoteCard({ tags, validity, seller, price, unit, total, facts, note, highlight = false, primary = false, onAccept, onMessage, accepting = false, acceptDisabled = false, labels, acceptAriaLabel, width }: QuoteCardProps): React.ReactElement {
  const blocked = accepting || acceptDisabled;
  const acceptLabel = labels?.accept ?? 'Accept and order';
  return (
    <Box
      component="article"
      aria-label={`${seller.name}, ${price} ${unit}`}
      sx={{ width: width ?? '100%', maxWidth: '100%', boxSizing: 'border-box', display: 'grid', gridTemplateRows: 'auto auto auto 1fr auto', gap: `${spacing.base}px`, p: highlight ? `15px 17px` : `${spacing.lg}px ${spacing.lgPlus}px`, borderRadius: `${radius.card}px`, bgcolor: colors.white, border: highlight ? `2px solid ${colors.green}` : `1px solid ${colors.divider}` }}
    >
      <Box sx={{ display: 'grid', gap: `${spacing.md}px`, alignContent: 'start' }}>
        {tags && <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: `${spacing.sm}px` }}>{tags}</Box>}
        <Box sx={{ fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 600, lineHeight: 1.3, color: validity.urgent ? colors.warningText : colors.textSecondary }}>{validity.text}</Box>
      </Box>
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.sm}px`, fontFamily: fontFamilies.heading, fontSize: 15, fontWeight: 800, lineHeight: 1.25, color: colors.textPrimary }}>
          {seller.name}
          {seller.verified && (
            <Box component="span" role="img" aria-label={labels?.verified ?? 'Verified'} sx={{ display: 'inline-flex', color: colors.greenDark }}><MaterialSymbol name="verified" size={16} filled /></Box>
          )}
        </Box>
        {seller.meta && <Box sx={{ mt: '2px', fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 500, color: colors.textSecondary }}>{seller.meta}</Box>}
      </Box>
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: `${spacing.sm}px`, flexWrap: 'wrap' }}>
          <Box component="span" sx={{ fontFamily: fontFamilies.heading, fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, color: colors.textPrimary }}>{price}</Box>
          <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 500, color: colors.textSecondary }}>{unit}</Box>
        </Box>
        {total && <Box sx={{ mt: `${spacing.xs}px`, fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 600, color: colors.textPrimary }}>{total}</Box>}
      </Box>
      <Box sx={{ display: 'grid', gap: `${spacing.mdPlus}px`, alignContent: 'start' }}>
        {facts && facts.length > 0 && (
          <Box component="dl" sx={{ m: 0, display: 'grid', gap: `${spacing.md}px` }}>
            {facts.map((f) => (
              <Box key={f.label} sx={{ display: 'flex', justifyContent: 'space-between', gap: `${spacing.base}px`, fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 600 }}>
                <Box component="dt" sx={{ color: colors.textSecondary }}>{f.label}</Box>
                <Box component="dd" sx={{ m: 0, textAlign: 'right', color: colors.textPrimary }}>{f.value}</Box>
              </Box>
            ))}
          </Box>
        )}
        {note && <Box sx={{ p: `${spacing.mdPlus}px ${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.background, fontFamily: fontFamilies.body, fontSize: 13, lineHeight: 1.45, color: colors.textPrimary }}>{note}</Box>}
      </Box>
      <Box sx={{ display: 'grid', gap: `${spacing.md}px`, justifyItems: 'center' }}>
        <Box
          component="button"
          type="button"
          aria-label={(acceptAriaLabel ?? 'Accept {name}’s quote').replace('{name}', seller.name)}
          aria-disabled={blocked || undefined}
          aria-busy={accepting || undefined}
          onClick={() => { if (!blocked) onAccept(); }}
          sx={{ position: 'relative', width: '100%', height: 42, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: `${spacing.md}px`, p: `0 ${spacing.lg}px`, m: 0, boxSizing: 'border-box', borderRadius: `${radius.full}px`, border: `1px solid ${primary ? colors.greenDark : colors.border}`, bgcolor: primary ? colors.greenDark : colors.white, color: primary ? colors.white : colors.greenDark, fontFamily: fontFamilies.body, fontSize: 14, fontWeight: 700, lineHeight: 1, cursor: blocked ? 'default' : 'pointer', opacity: acceptDisabled && !accepting ? 0.5 : 1, '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' }, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}
        >
          {accepting && <CircularProgress size={16} color="inherit" aria-hidden />}
          {acceptLabel}
        </Box>
        {onMessage && (
          <Box component="button" type="button" onClick={onMessage} sx={{ position: 'relative', p: 0, m: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 700, color: colors.greenDark, textDecoration: 'underline', textUnderlineOffset: '3px', '&::after': { content: '""', position: 'absolute', left: -12, right: -12, top: '50%', height: 48, transform: 'translateY(-50%)' }, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}>{labels?.message ?? 'Message'}</Box>
        )}
      </Box>
    </Box>
  );
}

/** Three equal columns of `QuoteCard`s, stretched to the same height. */
export function QuoteColumns({ children, label }: QuoteColumnsProps): React.ReactElement {
  return (
    <Box role="group" aria-label={label} sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: `${spacing.lg}px`, alignItems: 'stretch' }}>
      {children}
    </Box>
  );
}

export default QuoteCard;
