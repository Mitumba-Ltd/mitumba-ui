import React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Popover from '@mui/material/Popover';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import { MitumbaSkeleton } from '../../feedback/MitumbaSkeleton';
import { Kbd } from './Kbd';
import type { SavedReply, SavedReplyPickerProps } from './SavedReplies.types';

const { colors, spacing, radius, shadows } = tokens;
const { fontFamilies } = tokens.typography;

/** Alt+1 to Alt+4 choose the first four. */
const SHORTCUT_COUNT = 4;
const SCRIM = 'rgba(18, 18, 16, 0.32)';

function detectModifier(): 'alt' | 'ctrl' {
  if (typeof navigator === 'undefined') return 'alt';
  return /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent) ? 'ctrl' : 'alt';
}

const hitArea = { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' } as const;

/** A "Replies" button that opens a searchable list of saved replies, already filled in for this conversation. */
export function SavedReplyPicker({
  replies,
  fill,
  onChoose,
  onManage,
  presentation = 'popover',
  shortcuts,
  shortcutModifier,
  labels,
  loading = false,
  composerRef,
}: SavedReplyPickerProps): React.ReactElement {
  const sheet = presentation === 'sheet';
  const shortcutsOn = (shortcuts ?? true) && !sheet;
  const modifier = shortcutModifier ?? detectModifier();
  const modName = modifier === 'alt' ? 'Alt' : 'Ctrl';
  const text = {
    button: labels?.button ?? 'Replies',
    search: labels?.search ?? 'Search replies',
    footer: labels?.footer ?? 'Fills the reply box; you can edit it before sending.',
    manage: labels?.manage ?? 'Manage',
    empty: labels?.empty ?? 'You have no saved replies yet.',
    noMatch: labels?.noMatch ?? 'No reply matches “{query}”',
    title: labels?.title ?? 'Saved replies',
  };
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [active, setActive] = React.useState(0);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const listId = React.useId();
  const titleId = React.useId();

  const filled = React.useMemo(() => replies.map((r) => ({ reply: r, text: fill(r.body) })), [replies, fill]);
  const q = query.trim().toLowerCase();
  const shown = q ? filled.filter((r) => r.reply.name.toLowerCase().includes(q) || r.text.toLowerCase().includes(q)) : filled;
  const activeIndex = Math.min(active, Math.max(0, shown.length - 1));

  const close = () => { setOpen(false); setQuery(''); setActive(0); };
  const choose = (reply: SavedReply, filledText: string) => {
    onChoose(filledText, reply);
    close();
    if (composerRef?.current) composerRef.current.focus();
  };

  // Alt+1..4 (Ctrl+1..4 on macOS) choose directly, from the open picker or from the reply box.
  React.useEffect(() => {
    if (!shortcutsOn || loading) return undefined;
    const onKey = (e: KeyboardEvent) => {
      const wanted = modifier === 'alt' ? e.altKey && !e.ctrlKey : e.ctrlKey && !e.altKey;
      const match = /^Digit([1-4])$/.exec(e.code);
      if (!wanted || e.metaKey || !match) return;
      const index = Number(match[1]) - 1;
      const target = e.target as HTMLElement | null;
      const inComposer = Boolean(target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT' || target.isContentEditable));
      if (!open && !inComposer) return;
      const item = (open ? shown : filled)[index];
      if (!item) return;
      e.preventDefault();
      choose(item.reply, item.text);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const onSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(Math.min(shown.length - 1, activeIndex + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(Math.max(0, activeIndex - 1)); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
    else if (e.key === 'End') { e.preventDefault(); setActive(Math.max(0, shown.length - 1)); }
    else if (e.key === 'Enter' && shown[activeIndex]) { e.preventDefault(); choose(shown[activeIndex].reply, shown[activeIndex].text); }
  };

  const body = (
    <Box sx={{ display: 'grid', gap: 0 }}>
      {sheet && <Box id={titleId} component="h2" sx={{ m: `0 ${spacing.lg}px ${spacing.base}px`, fontFamily: fontFamilies.heading, fontSize: tokens.typography.textStyles.titleSm.fontSize, fontWeight: 800, color: colors.textPrimary }}>{text.title}</Box>}
      <Box sx={{ p: sheet ? `0 ${spacing.lg}px ${spacing.md}px` : `${spacing.xs}px ${spacing.xs}px ${spacing.md}px` }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, height: 36, px: `${spacing.base}px`, borderRadius: `${radius.full}px`, bgcolor: colors.background, border: `1px solid ${colors.divider}` }}>
          <Box aria-hidden component="span" sx={{ display: 'inline-flex', color: colors.textSecondary }}><MaterialSymbol name="search" size={18} /></Box>
          <Box
            component="input"
            type="text"
            role="combobox"
            aria-label={text.search}
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={shown[activeIndex] ? `${listId}-${shown[activeIndex].reply.id}` : undefined}
            placeholder={text.search}
            value={query}
            autoFocus
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setQuery(e.target.value); setActive(0); }}
            onKeyDown={onSearchKey}
            sx={{ flex: 1, minWidth: 0, border: 0, outline: 0, bgcolor: 'transparent', fontFamily: fontFamilies.body, fontSize: 14, color: colors.textPrimary, '&::placeholder': { color: colors.textSecondary }, '&:focus-visible': { outline: 0 } }}
          />
        </Box>
      </Box>
      {loading && (
        <Box role="status" aria-label="Loading" sx={{ display: 'grid', gap: `${spacing.md}px`, p: `${spacing.mdPlus}px` }}>
          {[0, 1, 2].map((n) => <MitumbaSkeleton key={n} tone="default" width="100%" height={52} />)}
        </Box>
      )}
      {!loading && shown.length === 0 && (
        <Box sx={{ p: `${spacing.base}px ${spacing.mdPlus}px`, fontFamily: fontFamilies.body, fontSize: 13, color: colors.textSecondary }}>
          {replies.length === 0 ? text.empty : text.noMatch.replace('{query}', query.trim())}
        </Box>
      )}
      {!loading && shown.length > 0 && (
        <Box id={listId} role="listbox" aria-label={text.title} sx={{ maxHeight: sheet ? '50vh' : 320, overflowY: 'auto', display: 'grid', gap: 0 }}>
          {shown.map((item, i) => {
            const globalIndex = filled.indexOf(item);
            const key = shortcutsOn && globalIndex < SHORTCUT_COUNT ? `${modName} ${globalIndex + 1}` : undefined;
            return (
              <Box
                key={item.reply.id}
                id={`${listId}-${item.reply.id}`}
                role="option"
                aria-selected={i === activeIndex}
                aria-keyshortcuts={key ? `${modName}+${globalIndex + 1}` : undefined}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(item.reply, item.text)}
                sx={{ display: 'flex', alignItems: 'flex-start', gap: `${spacing.mdPlus}px`, p: `9px ${spacing.mdPlus}px`, minHeight: 48, boxSizing: 'border-box', borderRadius: `${radius.lg}px`, bgcolor: i === activeIndex ? colors.background : 'transparent', cursor: 'pointer' }}
              >
                <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '2px' }}>
                  <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 700, lineHeight: 1.25, color: colors.textPrimary }}>{item.reply.name}</Box>
                  <Box component="span" sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 400, lineHeight: 1.4, color: colors.textSecondary }}>{item.text}</Box>
                </Box>
                {key && <Box aria-hidden component="span" sx={{ flex: 'none', mt: '1px' }}><Kbd>{key}</Kbd></Box>}
              </Box>
            );
          })}
        </Box>
      )}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px`, mt: `${spacing.xs}px`, p: sheet ? `${spacing.mdPlus}px ${spacing.lg}px 0` : `${spacing.mdPlus}px ${spacing.mdPlus}px ${spacing.xs}px`, borderTop: `1px solid ${colors.divider}` }}>
        <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 400, lineHeight: 1.4, color: colors.textSecondary }}>{text.footer}</Box>
        {onManage && (
          <Box component="button" type="button" onClick={() => { close(); onManage(); }} sx={{ position: 'relative', flex: 'none', p: 0, m: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 700, color: colors.greenDark, '&::after': hitArea, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}>{text.manage}</Box>
        )}
      </Box>
    </Box>
  );

  return (
    <>
      <Box
        ref={buttonRef}
        component="button"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: `${spacing.sm}px`, height: 38, p: '0 12px', m: 0, boxSizing: 'border-box', border: 0, borderRadius: `${radius.full}px`, bgcolor: open ? colors.earthLight : 'transparent', color: colors.earthDark, cursor: 'pointer', fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 700, lineHeight: 1, whiteSpace: 'nowrap', '&:hover': { bgcolor: colors.earthLight }, '&::after': hitArea, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}
      >
        <MaterialSymbol name="bolt" size={18} />
        {text.button}
      </Box>
      {sheet ? (
        <Drawer
          anchor="bottom"
          open={open}
          onClose={close}
          slotProps={{
            backdrop: { sx: { bgcolor: SCRIM } },
            paper: { role: 'dialog', 'aria-modal': true, 'aria-labelledby': titleId, sx: { p: `${spacing.mdPlus}px 0 ${spacing.lgPlus}px`, borderRadius: '22px 22px 0 0', bgcolor: colors.white, backgroundImage: 'none', boxShadow: 'none', maxHeight: '90vh' } } as object,
          }}
        >
          <Box aria-hidden="true" sx={{ width: 40, height: 4, borderRadius: `${radius.xxs}px`, bgcolor: colors.border, m: `0 auto ${spacing.mdPlus}px` }} />
          {body}
        </Drawer>
      ) : (
        <Popover
          open={open}
          onClose={close}
          anchorEl={buttonRef.current}
          anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
          transformOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          slotProps={{ paper: { sx: { width: 400, maxWidth: 'calc(100vw - 16px)', mb: `${spacing.sm}px`, p: `${spacing.md}px`, boxSizing: 'border-box', borderRadius: `${radius.card}px`, bgcolor: colors.white, backgroundImage: 'none', boxShadow: shadows.popover } } }}
        >
          {body}
        </Popover>
      )}
    </>
  );
}

export default SavedReplyPicker;
