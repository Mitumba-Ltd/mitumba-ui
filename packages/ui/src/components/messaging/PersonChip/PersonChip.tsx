import React from 'react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import type { PersonChipProps } from './PersonChip.types';

const { colors, radius, spacing } = tokens;

/** A small chip with the other person's avatar and name that opens a sheet about them. Used in a phone thread header. */
function PersonAvatar({ avatarUrl, initials }: { avatarUrl?: string; initials: string }) {
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => setFailed(false), [avatarUrl]);
  return (
    <Box aria-hidden component="span" sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24, borderRadius: '50%', overflow: 'hidden', bgcolor: colors.backgroundSunken, fontSize: 12, fontWeight: 700 }}>
      {avatarUrl && !failed ? <Box component="img" src={avatarUrl} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} sx={{ width: 24, height: 24, objectFit: 'cover', display: 'block' }} /> : initials}
    </Box>
  );
}

export function PersonChip({ name, initials, avatarUrl, onClick, expanded = false, ariaLabel, label }: PersonChipProps): React.ReactElement {
  return (
    <Box
      component="button"
      type="button"
      aria-haspopup="dialog"
      aria-expanded={expanded}
      aria-label={ariaLabel ?? `About ${name}`}
      onClick={onClick}
      sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: `${spacing.xs}px`, height: 32, p: '0 10px 0 4px', m: 0, boxSizing: 'border-box', borderRadius: `${radius.full}px`, border: `1px solid ${colors.border}`, bgcolor: colors.white, color: colors.textPrimary, cursor: 'pointer', fontFamily: tokens.typography.fontFamilies.body, fontSize: 12, fontWeight: 700, lineHeight: 1, whiteSpace: 'nowrap', '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' }, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}
    >
      <PersonAvatar avatarUrl={avatarUrl} initials={initials} />
      <span aria-hidden>{label ?? name.split(' ')[0]}</span>
      <MaterialSymbol name="expand_more" size={16} />
    </Box>
  );
}

export default PersonChip;
