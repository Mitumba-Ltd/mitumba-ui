import React from 'react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import type { KbdProps } from './SavedReplies.types';

/** A small key cap, such as "Alt 1". The 11 px text is as drawn; it is under the 12 px floor. */
export function Kbd({ children }: KbdProps): React.ReactElement {
  return (
    <Box component="kbd" sx={{ display: 'inline-flex', alignItems: 'center', height: 20, p: '0 6px', boxSizing: 'border-box', borderRadius: '5px', border: `1px solid ${tokens.colors.border}`, bgcolor: tokens.colors.background, color: tokens.colors.textSecondary, fontFamily: tokens.typography.fontFamilies.body, fontSize: 11, fontWeight: 600, lineHeight: 1, whiteSpace: 'nowrap' }}>
      {children}
    </Box>
  );
}

export default Kbd;
