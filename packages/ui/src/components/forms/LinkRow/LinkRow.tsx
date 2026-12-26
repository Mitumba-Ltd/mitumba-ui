import React from 'react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import type { LinkRowProps } from './LinkRow.types';

const { colors, spacing, radius } = tokens;
const { fontFamilies } = tokens.typography;

/** A link with a Copy action: the link without its scheme, and "Copy link" that says "Copied" for 2 seconds. */
export function LinkRow({ url, onCopy, copyLabel = 'Copy link', copiedLabel = 'Copied' }: LinkRowProps): React.ReactElement {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const shown = url.replace(/^[a-z][a-z0-9+.-]*:\/\//i, '');
  const copy = () => {
    onCopy();
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.mdPlus}px`, p: `${spacing.mdPlus}px ${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.background }}>
      <Box aria-hidden component="span" sx={{ display: 'inline-flex', color: colors.textSecondary }}><MaterialSymbol name="link" size={18} /></Box>
      <Box component="span" title={shown} sx={{ flex: 1, minWidth: 0, fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 600, color: colors.textPrimary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{shown}</Box>
      <Box
        component="button"
        type="button"
        onClick={copy}
        sx={{ position: 'relative', p: 0, m: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 700, color: colors.greenDark, whiteSpace: 'nowrap', '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' }, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}
      >
        {copied ? copiedLabel : copyLabel}
      </Box>
      <Box role="status" aria-live="polite" sx={{ position: 'absolute', width: '1px', height: '1px', p: 0, m: '-1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 }}>{copied ? copiedLabel : ''}</Box>
    </Box>
  );
}

export default LinkRow;
