import React from 'react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import { CountBadge } from '../../data/StatusChip';
import type { ConversationThreadCard } from '../../../types/messaging-v2';

export type ThreadRowLook = 'list' | 'mini' | 'history';

const { colors, spacing, radius } = tokens;
const { fontFamilies } = tokens.typography;

/*
 * Plain dimensions from the chosen designs (seller inbox, family B and refine R2/R3) with no token: the 10 px photo
 * corners, the 22 px overlay avatar and its 10 px initial (kept as drawn: it is an initial inside a 22 px disc), the 11 px mini time and
 * the 11.5 px and 12.5 px lines. Where a mockup draws the time in textTertiary (2.8:1) the row uses textSecondary.
 */
const PHOTO_RADIUS = '10px';
const SIZES = {
  list: { photo: 46, title: 13.5, line: 12.5, who: 12, time: 11.5, pad: `${spacing.base}px ${spacing.lg}px`, gap: spacing.base },
  mini: { photo: 36, title: 13, line: 11.5, who: 11.5, time: 11, pad: `${spacing.mdPlus - 1}px ${spacing.mdPlus}px`, gap: spacing.mdPlus },
  history: { photo: 48, title: 14, line: 12.5, who: 12.5, time: 12, pad: `${spacing.base}px ${spacing.basePlus}px`, gap: spacing.basePlus },
} as const;

export function getThreadTitle(thread: ConversationThreadCard): string {
  if (thread.subject.kind === 'listing') return thread.subject.title;
  if (thread.subject.kind === 'order') return `Order ${thread.subject.shortId}`;
  return 'General';
}

/** A small round photo that falls back to the initial when there is no URL or it fails to load. The parent row names it, so it is decorative. */
function Avatar({ url, initial, size, fontSize, sx }: { url?: string; initial: string; size: number; fontSize: number; sx?: object }) {
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => setFailed(false), [url]);
  const showImage = Boolean(url) && !failed;
  return (
    <Box component="span" data-avatar={showImage ? 'image' : 'initial'} sx={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', bgcolor: colors.backgroundSunken, color: colors.textPrimary, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: fontFamilies.body, fontSize, fontWeight: 700, lineHeight: 1, ...sx }}>
      {showImage ? <Box component="img" src={url} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} sx={{ width: size, height: size, objectFit: 'cover', display: 'block' }} /> : initial}
    </Box>
  );
}

function Photo({ thread, size }: { thread: ConversationThreadCard; size: number }) {
  const url = thread.photoUrl ?? (thread.subject.kind !== 'general' ? thread.subject.imageUrl : undefined);
  return (
    <Box component="span" aria-hidden sx={{ position: 'relative', flex: 'none', display: 'inline-flex', width: size, height: size }}>
      {url ? (
        <Box component="img" src={url} alt="" loading="lazy" decoding="async" sx={{ width: size, height: size, borderRadius: PHOTO_RADIUS, objectFit: 'cover', display: 'block' }} />
      ) : (
        <Box component="span" sx={{ width: size, height: size, borderRadius: PHOTO_RADIUS, bgcolor: colors.background, color: colors.textSecondary, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <MaterialSymbol name="forum" size={Math.round(size / 2)} />
        </Box>
      )}
      {thread.counterpartInitial && (
        <Avatar url={thread.counterpartAvatarUrl} initial={thread.counterpartInitial} size={22} fontSize={10} sx={{ position: 'absolute', right: -5, bottom: -5, boxShadow: `0 0 0 2px ${colors.white}` }} />
      )}
    </Box>
  );
}

const ellipsis = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 } as const;

export interface ThreadRowContentProps {
  thread: ConversationThreadCard;
  look: ThreadRowLook;
  current?: boolean;
}

/** The inside of a photo-led thread row, in one of three sizes. */
export function ThreadRowContent({ thread, look, current = false }: ThreadRowContentProps): React.ReactElement {
  const s = SIZES[look];
  const unread = thread.unreadCount > 0;
  const time = thread.lastActivityLabel ?? thread.lastActivityAt;
  const preview = thread.lastMessagePreview ?? (thread.lastMessage ? thread.lastMessage.body : undefined);
  const title = getThreadTitle(thread);
  const countBadge = unread ? <CountBadge count={thread.unreadCount} tone="unread" size={20} /> : null;

  if (look === 'list') {
    return (
      <>
        <Photo thread={thread} size={s.photo} />
        <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'block' }}>
          <Box component="span" sx={{ display: 'flex', justifyContent: 'space-between', gap: `${spacing.sm + 2}px` }}>
            <Box component="span" sx={{ ...ellipsis, fontFamily: fontFamilies.body, fontSize: s.title, fontWeight: unread ? 800 : 700, lineHeight: 1.25, color: colors.textPrimary }}>{title}</Box>
            <Box component="span" sx={{ flex: 'none', fontFamily: fontFamilies.body, fontSize: s.time, fontWeight: 600, color: unread ? colors.greenDark : colors.textSecondary }}>{time}</Box>
          </Box>
          {thread.counterpartName && (
            <Box component="span" sx={{ ...ellipsis, display: 'block', mt: '2px', fontFamily: fontFamilies.body, fontSize: s.who, fontWeight: 600, lineHeight: 1.3, color: colors.textSecondary }}>{thread.counterpartName}</Box>
          )}
          <Box component="span" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: `${spacing.sm + 2}px`, mt: '3px' }}>
            <Box component="span" sx={{ ...ellipsis, fontFamily: fontFamilies.body, fontSize: s.line, fontWeight: unread ? 600 : 500, lineHeight: 1.35, color: unread ? colors.textPrimary : colors.textSecondary }}>{preview ?? 'No messages yet'}</Box>
            {countBadge}
          </Box>
        </Box>
      </>
    );
  }

  // mini and history: photo, title and one line, time and a chip or count on the right.
  return (
    <>
      <Photo thread={thread} size={s.photo} />
      <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: look === 'mini' ? '2px' : '3px' }}>
        <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.sm + 2}px`, minWidth: 0 }}>
          <Box component="span" sx={{ ...ellipsis, fontFamily: fontFamilies.body, fontSize: s.title, fontWeight: 700, lineHeight: look === 'mini' ? 1.2 : 1.25, color: colors.textPrimary }}>{title}</Box>
          {current && look === 'history' && (
            <Box component="span" sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', height: 22, px: `${spacing.mdPlus}px`, borderRadius: `${radius.full}px`, bgcolor: colors.greenLight, color: colors.greenDark, fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 700, lineHeight: 1 }}>Open now</Box>
          )}
        </Box>
        <Box component="span" sx={{ ...ellipsis, display: 'block', fontFamily: fontFamilies.body, fontSize: s.line, fontWeight: 500, lineHeight: look === 'mini' ? 1.3 : 1.4, color: colors.textSecondary }}>
          {thread.counterpartName ? `${thread.counterpartName}${preview ? ` · ${preview}` : ''}` : preview ?? ''}
        </Box>
      </Box>
      {look === 'mini' && thread.stateChip && !unread ? (
        <Box component="span" sx={{ flex: 'none' }}>{thread.stateChip}</Box>
      ) : (
        <Box component="span" sx={{ flex: 'none', display: 'grid', justifyItems: 'end', gap: `${spacing.sm}px` }}>
          <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: s.time, fontWeight: 500, lineHeight: 1.2, color: colors.textSecondary }}>{time}</Box>
          {countBadge ?? (look === 'history' ? thread.stateChip : null)}
        </Box>
      )}
    </>
  );
}

/** The `sx` of a row's button or link for a look and state. */
export function threadRowSx(look: ThreadRowLook, selected: boolean, current: boolean, first: boolean) {
  const s = SIZES[look];
  const base = {
    display: 'flex',
    alignItems: look === 'list' ? 'flex-start' : 'center',
    gap: `${s.gap}px`,
    width: '100%',
    boxSizing: 'border-box',
    minHeight: 48,
    p: s.pad,
    m: 0,
    border: 0,
    bgcolor: 'transparent',
    color: 'inherit',
    font: 'inherit',
    textAlign: 'left',
    textDecoration: 'none',
    cursor: 'pointer',
    '&:hover': { bgcolor: colors.background },
    '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: -2 },
  } as const;
  if (look === 'list') {
    return { ...base, borderTop: first ? 0 : `1px solid ${colors.divider}`, ...(selected ? { bgcolor: colors.greenLight, boxShadow: `inset 3px 0 0 ${colors.green}`, '&:hover': { bgcolor: colors.greenLight } } : {}) };
  }
  if (look === 'mini') {
    return { ...base, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.white };
  }
  let look2 = {};
  if (current) look2 = { bgcolor: colors.greenLight, '&:hover': { bgcolor: colors.greenLight } };
  else if (selected) look2 = { bgcolor: colors.background, boxShadow: `inset 3px 0 0 ${colors.textPrimary}` };
  return { ...base, borderRadius: `${radius.control}px`, ...look2 };
}
