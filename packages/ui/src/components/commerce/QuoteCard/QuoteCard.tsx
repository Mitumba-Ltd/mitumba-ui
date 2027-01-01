import React from 'react';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import type { QuoteCardProps, QuoteColumnsProps } from './QuoteCard.types';

const { colors, spacing, radius } = tokens;
const { fontFamilies } = tokens.typography;

/** One offer in a side-by-side comparison: tags, validity, the seller, the price and total, facts, a note, Accept and Message. */
export function QuoteCard({ tags, validity, seller, price, unit, total, facts, note, highlight = false, primary = false, look = 'card', summary, onAccept, onMessage, accepting = false, acceptDisabled = false, labels, acceptAriaLabel, width }: QuoteCardProps): React.ReactElement {
  const blocked = accepting || acceptDisabled;
  const acceptLabel = labels?.accept ?? 'Accept and order';
  if (look === 'bubble') {
    const btn = { position: 'relative', height: 40, px: '14px', borderRadius: `${radius.full}px`, fontFamily: fontFamilies.body, fontSize: 14, fontWeight: 700, lineHeight: 1, cursor: 'pointer', '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } } as const;
    return (
      <Box component="article" aria-label={`${seller.name}, ${price} ${unit}`} sx={{ width: width ?? 'min(100%, 360px)', maxWidth: '100%', boxSizing: 'border-box', p: '12px 14px', borderRadius: '14px', bgcolor: colors.greenLight, border: `1px solid ${colors.greenDark}` }}>
        <Box sx={{ fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 12, color: colors.greenDark, textTransform: 'uppercase' }}>{validity.text}</Box>
        <Box sx={{ fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 20, my: '2px', color: colors.textPrimary }}>{price} {unit}</Box>
        {summary ? <Box sx={{ fontFamily: fontFamilies.body, fontSize: 13, color: colors.textSecondary }}>{summary}</Box> : null}
        <Box sx={{ display: 'flex', gap: '8px', mt: '10px' }}>
          <Box component="button" type="button" aria-label={(acceptAriaLabel ?? 'Accept {name}’s quote').replace('{name}', seller.name)} aria-disabled={blocked || undefined} aria-busy={accepting || undefined} onClick={() => { if (!blocked) onAccept(); }} sx={{ ...btn, border: 0, bgcolor: colors.greenDark, color: colors.white, opacity: acceptDisabled && !accepting ? 0.5 : 1 }}>
            {accepting && <CircularProgress size={16} color="inherit" aria-hidden />}{acceptLabel}
          </Box>
          {onMessage ? <Box component="button" type="button" onClick={onMessage} sx={{ ...btn, border: `1px solid ${colors.greenDark}`, bgcolor: 'transparent', color: colors.greenDark }}>{labels?.message ?? 'Ask'}</Box> : null}
        </Box>
      </Box>
    );
  }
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
export function QuoteColumns({ children, label, look = 'columns', table }: QuoteColumnsProps): React.ReactElement {
  if (look === 'table' && table) {
    const { rowLabels, columns } = table;
    const rowBorder = `1px solid ${colors.divider}`;
    const focus = { '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } };
    return (
      <Box sx={{ overflowX: 'auto', p: '14px', bgcolor: colors.white, border: `1px solid ${colors.divider}`, borderRadius: '16px', maxWidth: '100%', boxSizing: 'border-box' }}>
        <Box component="table" aria-label={label} sx={{ width: '100%', minWidth: 'max-content', borderCollapse: 'separate', borderSpacing: '8px 0', fontFamily: fontFamilies.heading }}>
          <thead>
            <tr>
              <Box component="td" sx={{ width: { xs: 74, md: 110 } }} />
              {columns.map((col) => (
                <Box component="th" scope="col" key={col.id} sx={{ minWidth: { xs: 111, md: 0 }, p: '12px 6px', fontWeight: 800, fontSize: { xs: 12.5, md: 14 }, textAlign: 'center', verticalAlign: 'top', borderRadius: '14px', bgcolor: col.highlight ? colors.greenLight : colors.white, border: `1px solid ${col.highlight ? colors.greenDark : colors.divider}` }}>
                  <Box aria-hidden sx={{ width: 36, height: 36, display: 'grid', placeItems: 'center', borderRadius: '50%', bgcolor: colors.greenLight, color: colors.greenDark, fontWeight: 800, fontSize: 13 }}>{col.initial}</Box>
                  <Box sx={{ mt: '4px' }}>{col.name}</Box>
                  <Box sx={{ minHeight: 24, mt: '4px', display: 'flex', justifyContent: 'center' }}>{col.tag}</Box>
                </Box>
              ))}
            </tr>
          </thead>
          <tbody>
            {rowLabels.map((rowLabel, i) => (
              <tr key={rowLabel}>
                <Box component="th" scope="row" sx={{ py: { xs: '12px', md: '16px' }, textAlign: 'start', fontFamily: fontFamilies.body, fontWeight: 400, fontSize: 13, color: colors.textSecondary, borderTop: rowBorder }}>{rowLabel}</Box>
                {columns.map((col) => (
                  <Box component="td" key={col.id} sx={{ py: { xs: '12px', md: '16px' }, textAlign: 'center', fontWeight: i === 0 ? 800 : 600, fontSize: { xs: 13, md: i === 0 ? 16 : 15 }, whiteSpace: 'nowrap', borderTop: rowBorder }}>{col.cells[i]}</Box>
                ))}
              </tr>
            ))}
            {columns.some((c) => c.actions || c.choose || c.ask) ? (
              <tr>
                <td />
                {columns.map((col) => (
                  <Box component="td" key={col.id} sx={{ pt: '8px', verticalAlign: 'top' }}>
                    <Box sx={{ display: 'grid', gap: '6px' }}>
                      {col.choose ? <Box component="button" type="button" onClick={col.choose.onClick} disabled={col.choose.disabled} sx={{ height: 40, px: '8px', border: 0, borderRadius: '22px', bgcolor: colors.greenDark, color: colors.white, fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 14, cursor: 'pointer', '&:disabled': { opacity: 0.5, cursor: 'default' }, ...focus }}>{col.choose.label}</Box> : null}
                      {col.ask ? <Box component="button" type="button" onClick={col.ask.onClick} sx={{ height: 36, px: '8px', border: `1px solid ${colors.greenDark}`, borderRadius: '22px', bgcolor: colors.white, color: colors.greenDark, fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 13, cursor: 'pointer', ...focus }}>{col.ask.label}</Box> : null}
                      {col.actions}
                    </Box>
                  </Box>
                ))}
              </tr>
            ) : null}
          </tbody>
        </Box>
      </Box>
    );
  }
  return (
    <Box role="group" aria-label={label} sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: `${spacing.lg}px`, alignItems: 'stretch' }}>
      {children}
    </Box>
  );
}

export default QuoteCard;
