import React from 'react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import { MitumbaTextField } from '../../foundation/MitumbaTextField';
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton';
import type { SavedReplyManagerProps } from './SavedReplies.types';

const { colors, spacing, radius } = tokens;
const { fontFamilies } = tokens.typography;

const DEFAULT_LIMITS = { name: 40, body: 1000, count: 50 };
const hitArea = { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' } as const;

const fill = (template: string, values: Record<string, string>) => template.replace(/\{([\w ]+)\}/g, (m, k: string) => values[k] ?? m);

/** Splits a message into plain text and `{token}` parts. */
function parts(body: string, tokensList: string[]): { text: string; token: boolean }[] {
  if (tokensList.length === 0) return [{ text: body, token: false }];
  const escaped = tokensList.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pieces = body.split(new RegExp(`(${escaped.join('|')})`, 'g')).filter((p) => p !== '');
  return pieces.map((text) => ({ text, token: tokensList.includes(text) }));
}

/** The list of saved replies (drag or Alt+Up and Alt+Down to reorder) and the editor with insert buttons and a preview. */
export function SavedReplyManager({
  replies,
  selectedId,
  onSelect,
  onReorder,
  onNew,
  onSave,
  onDelete,
  placeholders,
  preview,
  previewLabel,
  limits = DEFAULT_LIMITS,
  saving = false,
  error,
  labels,
}: SavedReplyManagerProps): React.ReactElement {
  const text = {
    newReply: labels?.newReply ?? 'New saved reply',
    limitReached: labels?.limitReached ?? 'You have reached the limit of {count} saved replies.',
    name: labels?.name ?? 'Name',
    message: labels?.message ?? 'Message',
    save: labels?.save ?? 'Save',
    delete: labels?.delete ?? 'Delete',
    insert: labels?.insert ?? 'Insert',
    list: labels?.list ?? 'Saved replies',
    moved: labels?.moved ?? 'Moved to position {position}',
    placeholder: labels?.placeholder ?? 'placeholder: {label}',
    uses: labels?.uses ?? '{count}×',
    empty: labels?.empty ?? 'No saved replies yet.',
  };
  const selected = replies.find((r) => r.id === selectedId);
  const [name, setName] = React.useState(selected?.name ?? '');
  const [message, setMessage] = React.useState(selected?.body ?? '');
  const [announce, setAnnounce] = React.useState('');
  const [dragId, setDragId] = React.useState<string | null>(null);
  const [overId, setOverId] = React.useState<string | null>(null);
  const areaRef = React.useRef<HTMLTextAreaElement>(null);
  const rowRefs = React.useRef(new Map<string, HTMLElement>());
  const caret = React.useRef<number | null>(null);

  React.useEffect(() => {
    setName(selected?.name ?? '');
    setMessage(selected?.body ?? '');
  }, [selected?.id, selected?.name, selected?.body]);

  React.useLayoutEffect(() => {
    const area = areaRef.current;
    if (area && caret.current !== null) {
      area.focus();
      area.setSelectionRange(caret.current, caret.current);
      caret.current = null;
    }
  }, [message]);

  const atLimit = replies.length >= limits.count;
  const nameOver = name.length > limits.name;
  const bodyOver = message.length > limits.body;
  const canSave = !saving && name.trim() !== '' && message.trim() !== '' && !nameOver && !bodyOver;
  const tokenList = placeholders.map((p) => p.token);

  const insert = (token: string) => {
    const area = areaRef.current;
    const start = area?.selectionStart ?? message.length;
    const end = area?.selectionEnd ?? message.length;
    caret.current = start + token.length;
    setMessage(`${message.slice(0, start)}${token}${message.slice(end)}`);
  };

  const move = (id: string, to: number) => {
    const ids = replies.map((r) => r.id);
    const from = ids.indexOf(id);
    if (from < 0 || to < 0 || to >= ids.length || to === from) return false;
    ids.splice(to, 0, ids.splice(from, 1)[0]);
    onReorder(ids);
    return true;
  };

  const onRowKey = (e: React.KeyboardEvent, id: string, index: number) => {
    if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault();
      const to = index + (e.key === 'ArrowUp' ? -1 : 1);
      if (move(id, to)) setAnnounce(fill(text.moved, { position: String(to + 1) }));
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = replies[index + (e.key === 'ArrowUp' ? -1 : 1)];
      if (next) rowRefs.current.get(next.id)?.focus();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(id);
    }
  };

  // Reorder by pointer or touch: press the handle, move over another row, release.
  const rowAt = (x: number, y: number) => {
    const el = typeof document.elementFromPoint === 'function' ? document.elementFromPoint(x, y) : null;
    return el?.closest('[data-reply-id]')?.getAttribute('data-reply-id') ?? null;
  };
  const onHandleDown = (e: React.PointerEvent, id: string) => {
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    setDragId(id);
    setOverId(id);
  };
  const onHandleMove = (e: React.PointerEvent) => {
    if (dragId) setOverId(rowAt(e.clientX, e.clientY) ?? overId);
  };
  const onHandleUp = (e: React.PointerEvent) => {
    if (dragId) {
      const target = rowAt(e.clientX, e.clientY) ?? overId;
      if (target && target !== dragId) {
        const to = replies.findIndex((r) => r.id === target);
        if (move(dragId, to)) setAnnounce(fill(text.moved, { position: String(to + 1) }));
      }
    }
    setDragId(null);
    setOverId(null);
  };

  const sectionLabel = { fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 700, color: colors.textSecondary };

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '320px 1fr' }, minHeight: 0, bgcolor: colors.white }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: `${spacing.md}px`, p: `${spacing.base}px`, borderRight: { md: `1px solid ${colors.divider}` }, minHeight: 0 }}>
        <Box component="ul" role="listbox" aria-label={text.list} sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: `${spacing.xs}px`, overflowY: 'auto', flex: 1 }}>
          {replies.length === 0 && <Box component="li" role="presentation" sx={{ ...sectionLabel, fontWeight: 400, p: `${spacing.md}px` }}>{text.empty}</Box>}
          {replies.map((r, index) => {
            const isSelected = r.id === selectedId;
            return (
              <Box
                key={r.id}
                component="li"
                role="option"
                aria-selected={isSelected}
                data-reply-id={r.id}
                tabIndex={0}
                ref={(node: HTMLElement | null) => { if (node) rowRefs.current.set(r.id, node); else rowRefs.current.delete(r.id); }}
                onClick={() => onSelect(r.id)}
                onKeyDown={(e: React.KeyboardEvent) => onRowKey(e, r.id, index)}
                sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, p: `${spacing.mdPlus}px`, minHeight: 48, boxSizing: 'border-box', borderRadius: `${radius.lg}px`, bgcolor: isSelected ? colors.greenLight : 'transparent', outline: overId === r.id && dragId && dragId !== r.id ? `2px dashed ${colors.green}` : 'none', opacity: dragId === r.id ? 0.6 : 1, cursor: 'pointer', '&:hover': { bgcolor: isSelected ? colors.greenLight : colors.background }, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: -2 } }}
              >
                <Box
                  aria-hidden
                  component="span"
                  onPointerDown={(e: React.PointerEvent) => onHandleDown(e, r.id)}
                  onPointerMove={onHandleMove}
                  onPointerUp={onHandleUp}
                  onPointerCancel={() => { setDragId(null); setOverId(null); }}
                  sx={{ flex: 'none', display: 'inline-flex', color: colors.textTertiary, cursor: 'grab', touchAction: 'none' }}
                >
                  <MaterialSymbol name="drag_indicator" size={18} />
                </Box>
                <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '2px' }}>
                  <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 700, lineHeight: 1.25, color: colors.textPrimary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.name}</Box>
                  <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 400, lineHeight: 1.3, color: colors.textSecondary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.body}</Box>
                </Box>
                {r.uses !== undefined && <Box component="span" sx={{ flex: 'none', fontFamily: fontFamilies.body, fontSize: 11.5, fontWeight: 400, color: colors.textSecondary }}>{fill(text.uses, { count: String(r.uses) })}</Box>}
              </Box>
            );
          })}
        </Box>
        <MitumbaPrimaryButton variant="outline" height={38} fullWidth label={text.newReply} icon={<MaterialSymbol name="add" size={18} />} disabled={atLimit} onClick={onNew} />
        {atLimit && <Box sx={{ ...sectionLabel, fontWeight: 400 }}>{fill(text.limitReached, { count: String(limits.count) })}</Box>}
      </Box>

      <Box component="form" onSubmit={(e: React.FormEvent) => { e.preventDefault(); if (canSave) onSave({ id: selected?.id, name: name.trim(), body: message }); }} sx={{ display: 'grid', gap: `${spacing.base}px`, p: `${spacing.lg}px`, alignContent: 'start' }}>
        <MitumbaTextField size="compact" label={text.name} hint="" value={name} onChange={setName} counter={{ max: limits.name, placement: 'below', text: `${name.length}/${limits.name}` }} />
        <Box sx={{ display: 'grid', gap: `${spacing.md}px` }}>
          <Box component="label" htmlFor="saved-reply-message" sx={{ fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 700, color: colors.textPrimary }}>{text.message}</Box>
          <Box sx={{ position: 'relative', minHeight: 96, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.border}`, bgcolor: colors.white, '&:focus-within': { border: `2px solid ${colors.greenDark}`, m: '-1px' } }}>
            <Box aria-hidden sx={{ position: 'absolute', inset: 0, p: `${spacing.mdPlus}px ${spacing.base}px`, boxSizing: 'border-box', fontFamily: fontFamilies.body, fontSize: 14, lineHeight: 1.55, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', color: 'transparent', pointerEvents: 'none' }}>
              {parts(message, tokenList).map((p, i) => (
                // eslint-disable-next-line react/no-array-index-key
                p.token ? <Box key={i} component="mark" data-placeholder={p.text} sx={{ bgcolor: colors.infoLight, color: colors.infoDark, borderRadius: '6px', font: 'inherit' }}>{p.text}</Box> : <span key={i}>{p.text}</span>
              ))}
              {'\u200b'}
            </Box>
            <Box
              ref={areaRef}
              component="textarea"
              id="saved-reply-message"
              value={message}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setMessage(e.target.value)}
              aria-describedby="saved-reply-message-count"
              rows={4}
              sx={{ position: 'relative', display: 'block', width: '100%', minHeight: 96, p: `${spacing.mdPlus}px ${spacing.base}px`, m: 0, boxSizing: 'border-box', border: 0, outline: 0, resize: 'vertical', bgcolor: 'transparent', color: colors.textPrimary, caretColor: colors.textPrimary, fontFamily: fontFamilies.body, fontSize: 14, lineHeight: 1.55, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', '&:focus-visible': { outline: 0 } }}
            />
          </Box>
          <Box id="saved-reply-message-count" sx={{ ...sectionLabel, fontWeight: 400, color: bodyOver ? colors.errorDark : colors.textSecondary }}>{`${message.length}/${limits.body}`}</Box>
        </Box>
        <Box role="group" aria-label={text.insert} sx={{ display: 'flex', flexWrap: 'wrap', gap: `${spacing.md}px` }}>
          {placeholders.map((p) => (
            <Box key={p.token} component="button" type="button" onClick={() => insert(p.token)} sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: `${spacing.xxs}px`, height: 28, p: '0 10px', m: 0, boxSizing: 'border-box', borderRadius: `${radius.md}px`, border: `1px dashed ${colors.info}`, bgcolor: 'transparent', color: colors.infoDark, cursor: 'pointer', fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 700, lineHeight: 1, '&::after': hitArea, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}>
              <MaterialSymbol name="add" size={14} />
              {p.label}
            </Box>
          ))}
        </Box>
        <Box sx={{ display: 'grid', gap: `${spacing.md}px` }}>
          {previewLabel && <Box sx={sectionLabel}>{previewLabel}</Box>}
          <Box sx={{ maxWidth: 420, p: '9px 13px', boxSizing: 'border-box', borderRadius: '16px 16px 4px 16px', bgcolor: colors.greenLight, color: colors.textPrimary, fontFamily: fontFamilies.body, fontSize: 14, lineHeight: 1.45, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', justifySelf: 'start' }}>{preview(message) || '\u00a0'}</Box>
        </Box>
        {error && <Box role="alert" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 600, color: colors.errorDark }}><MaterialSymbol name="error" size={16} filled />{error}</Box>}
        <Box sx={{ display: 'flex', gap: `${spacing.mdPlus}px`, justifyContent: 'flex-end' }}>
          {selected && onDelete && <MitumbaPrimaryButton variant="dangerOutline" height={38} label={text.delete} onClick={() => onDelete(selected.id)} />}
          <MitumbaPrimaryButton variant="greenDark" height={38} type="submit" label={text.save} loading={saving} disabled={!canSave} />
        </Box>
      </Box>
      <Box role="status" aria-live="polite" sx={{ position: 'absolute', width: '1px', height: '1px', p: 0, m: '-1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 }}>{announce}</Box>
    </Box>
  );
}

export default SavedReplyManager;
