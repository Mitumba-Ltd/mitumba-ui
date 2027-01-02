import React from 'react';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import CloseIcon from '@mui/icons-material/Close';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Skeleton from '@mui/material/Skeleton';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import { EmptyState } from '../../feedback/EmptyState';
import { ErrorState } from '../../feedback/ErrorState';
import { ConversationActorLabel } from '../ConversationActorLabel';
import { MessageBubbleV2 } from '../MessageBubbleV2';
import { ThreadSubjectHeader } from '../ThreadSubjectHeader';
import type { ThreadTimelineItem } from '../../../types/messaging-v2';
import type { ChatThreadV2Props } from './ChatThreadV2.types';

function getItemId(item: ThreadTimelineItem): string {
  if (item.kind === 'card') return item.id;
  return item.kind === 'message' ? item.message.id : item.event.id;
}

/** Controlled thread timeline with stable identity, composer, paging, and policy states. */
export function ChatThreadV2({
  conversationId,
  threadConversationId,
  threadId,
  subject,
  actingAs,
  counterparty,
  timeline,
  draft,
  onDraftChange,
  onSend,
  state = 'ready',
  errorTitle = 'Could not load messages',
  errorText = 'Try again to refresh this thread.',
  onRetry,
  hasOlder = false,
  loadingOlder = false,
  onLoadOlder,
  connectionState = 'online',
  policyState = 'active',
  typingActors = [],
  announcement,
  onTyping,
  sending = false,
  quotedMessageId,
  onClearQuote,
  onReplyToMessage,
  onRetryMessage,
  onOpenLinkedThread,
  linkComponent,
  onAttach,
  onAttachmentClick,
  showHeader = true,
  titleLevel,
  focusRequestKey,
  ariaLabel,
  composerStart,
  headerActions,
  readOnly = false,
  previewCount = 3,
  composerRef,
  look = 'default',
  density = 'laptop',
  counterpartyStatus,
  counterpartyOnline = false,
  counterpartyVerified = false,
  quickReplies,
  onQuickReply,
}: ChatThreadV2Props): React.ReactElement {
  const typingTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const typingActive = React.useRef(false);
  const previousThreadId = React.useRef(threadId);
  const onTypingRef = React.useRef(onTyping);
  const messagesRef = React.useRef<HTMLDivElement>(null);
  const userScrolledUp = React.useRef(false);
  const previousFirstId = React.useRef<string | null>(null);
  const previousScrollHeight = React.useRef(0);
  const headerRef = React.useRef<HTMLDivElement>(null);

  onTypingRef.current = onTyping;

  const stopTyping = React.useCallback((targetThreadId: string) => {
    if (typingTimer.current) clearTimeout(typingTimer.current);
    typingTimer.current = null;
    if (typingActive.current) onTypingRef.current?.(targetThreadId, false);
    typingActive.current = false;
  }, []);

  React.useLayoutEffect(() => {
    const previous = previousThreadId.current;
    if (previous !== threadId) {
      stopTyping(previous);
      previousThreadId.current = threadId;
      userScrolledUp.current = false;
      previousFirstId.current = null;
      previousScrollHeight.current = 0;
    }
  }, [stopTyping, threadId]);

  React.useEffect(() => () => stopTyping(previousThreadId.current), [stopTyping]);

  React.useEffect(() => {
    if (focusRequestKey !== undefined) headerRef.current?.focus();
  }, [focusRequestKey]);

  React.useLayoutEffect(() => {
    const container = messagesRef.current;
    if (!container) return;
    const firstId = timeline[0] ? getItemId(timeline[0]) : null;
    const prepended = previousFirstId.current !== null && firstId !== previousFirstId.current;
    if (prepended && userScrolledUp.current) {
      container.scrollTop += container.scrollHeight - previousScrollHeight.current;
    } else if (!userScrolledUp.current) {
      container.scrollTop = container.scrollHeight;
    }
    previousFirstId.current = firstId;
    previousScrollHeight.current = container.scrollHeight;
  }, [threadId, timeline]);

  const mismatchedItem = timeline.find((item) => item.kind !== 'card' && (item.kind === 'message' ? item.message.threadId : item.event.threadId) !== threadId);
  const conversationMismatch = threadConversationId !== conversationId;
  const identityMismatch = Boolean(mismatchedItem) || conversationMismatch;
  const threadReady = state === 'ready' && !identityMismatch;
  const canSend = threadReady && policyState === 'active' && connectionState === 'online';
  const LinkComponent = linkComponent ?? 'a';
  const quotedMessage = threadReady && quotedMessageId
    ? timeline.find((item) => item.kind === 'message' && item.message.id === quotedMessageId)
    : undefined;
  const activeQuotedMessageId = quotedMessage?.kind === 'message' ? quotedMessage.message.id : undefined;
  const visibleDraft = threadReady ? draft : '';
  let phoneTitle = 'General';
  if (subject.kind === 'listing') phoneTitle = subject.title;
  else if (subject.kind === 'order') phoneTitle = `Order ${subject.shortId}`;
  let sendBg: string = 'transparent';
  if (visibleDraft.trim() && canSend) sendBg = look === 'console' ? tokens.colors.greenDark : tokens.colors.green;
  const shownTimeline = readOnly ? timeline.slice(-Math.max(0, previewCount)) : timeline;

  const handleScroll = () => {
    const container = messagesRef.current;
    if (!container) return;
    const distance = container.scrollHeight - container.scrollTop - container.clientHeight;
    userScrolledUp.current = distance > 80;
  };

  const handleDraftChange = (value: string) => {
    onDraftChange(value);
    if (!onTyping || !canSend) return;
    if (value.trim()) {
      if (!typingActive.current) {
        typingActive.current = true;
        onTyping(threadId, true);
      }
      if (typingTimer.current) clearTimeout(typingTimer.current);
      typingTimer.current = setTimeout(() => stopTyping(threadId), 2000);
    } else {
      stopTyping(threadId);
    }
  };

  const handleSend = () => {
    const body = draft.trim();
    if (!body || sending || !canSend) return;
    onSend({ conversationId, threadId, body, quotedMessageId: activeQuotedMessageId });
    onDraftChange('');
    onClearQuote?.();
    stopTyping(threadId);
    userScrolledUp.current = false;
  };

  const policyMessage = (() => {
    if (policyState === 'blocked') return 'Messaging is blocked for this thread.';
    if (policyState === 'archived') return 'This thread is archived.';
    if (policyState === 'resolved') return 'This thread is resolved.';
    return undefined;
  })();

  const failureState = (() => {
    if (identityMismatch) return { title: 'Thread data mismatch', text: 'Refresh this thread before continuing.', type: 'network' as const, retry: onRetry };
    if (state === 'forbidden') return { title: 'Thread unavailable', text: 'You no longer have access to this thread.', type: 'forbidden' as const, retry: undefined };
    return { title: errorTitle, text: errorText, type: 'network' as const, retry: onRetry };
  })();

  const mp = look === 'marketplace';
  let messagesPad = `${tokens.spacing.lg}px`;
  if (mp) messagesPad = '0';
  else if (readOnly) messagesPad = `${tokens.spacing.base}px ${tokens.spacing.lgPlus}px`;
  let sendIcon: React.ReactNode = mp ? <MaterialSymbol name="send" size={22} /> : <ArrowUpwardIcon aria-hidden />;
  if (sending) sendIcon = <CircularProgress size={18} color="inherit" />;
  const renderSystemEvent = (item: Extract<ThreadTimelineItem, { kind: 'system' }>): React.ReactElement => {
    if (mp) {
      return (
        <Box key={item.event.id} role="note" aria-label={`System update: ${item.event.label}`} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', py: '4px', my: '12px', fontFamily: tokens.typography.fontFamilies.body, fontSize: 13, color: tokens.colors.textSecondary }}>
          <Box aria-hidden component="span" sx={{ display: 'inline-flex', color: tokens.colors.greenDark }}><MaterialSymbol name="send" size={16} /></Box>
          <Box component={LinkComponent} href={item.event.href} onClick={() => onOpenLinkedThread?.(item.event.relatedThread.id)} sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: tokens.colors.greenDark, textDecoration: item.event.href ? 'underline' : 'none' }, '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 } }}>{item.event.label}</Box>
        </Box>
      );
    }
    const eventContent = <Typography variant="caption" sx={{ color: tokens.colors.textSecondary, fontWeight: tokens.typography.fontWeights.semibold }}>{item.event.label}</Typography>;
    return (
      <Box key={item.event.id} role="note" aria-label={`System update: ${item.event.label}`} sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.base}px`, my: `${tokens.spacing.xl}px` }}>
        <Box aria-hidden sx={{ flex: 1, height: 1, bgcolor: tokens.colors.divider }} />
        <Box component={LinkComponent} href={item.event.href} onClick={() => onOpenLinkedThread?.(item.event.relatedThread.id)} sx={{ color: tokens.colors.textSecondary, textDecoration: 'none', '&:hover': { color: tokens.colors.greenDark, textDecoration: 'underline' }, '&:focus-visible': { outline: `2px solid ${tokens.colors.green}`, outlineOffset: 2 } }}>{eventContent}</Box>
        <Box aria-hidden sx={{ flex: 1, height: 1, bgcolor: tokens.colors.divider }} />
      </Box>
    );
  };

  return (
    <Box component="section" aria-label={ariaLabel ?? (readOnly ? 'Preview' : `Thread with ${counterparty.displayName}`)} data-conversation-id={conversationId} data-thread-id={threadId} sx={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0, bgcolor: tokens.colors.surface, ...(mp ? { boxSizing: 'border-box', p: '16px', border: `1px solid ${tokens.colors.divider}`, borderRadius: '16px' } : {}) }}>
      {showHeader && look === 'console' && (
        <Box ref={headerRef} tabIndex={-1} role="group" aria-label="Thread header" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${tokens.spacing.base}px`, p: density === 'phone' ? `${tokens.spacing.md + 2}px ${tokens.spacing.base}px` : `${tokens.spacing.base}px ${tokens.spacing.lgPlus}px`, bgcolor: tokens.colors.white, borderBottom: `1px solid ${tokens.colors.divider}`, '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: -2 } }}>
          {density === 'phone' ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.mdPlus}px`, minWidth: 0 }}>
              <Box aria-hidden component="span" sx={{ flex: 'none', width: 36, height: 36, borderRadius: '10px', overflow: 'hidden', bgcolor: tokens.colors.background, display: 'inline-flex' }}>
                {subject.kind !== 'general' && subject.imageUrl && <Box component="img" src={subject.imageUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Box component="h2" sx={{ m: 0, fontFamily: tokens.typography.fontFamilies.body, fontSize: 13.5, fontWeight: 700, lineHeight: 1.25, color: tokens.colors.textPrimary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{phoneTitle}</Box>
                <Box sx={{ fontFamily: tokens.typography.fontFamilies.body, fontSize: 12, fontWeight: 500, lineHeight: 1.3, color: tokens.colors.textSecondary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{counterparty.displayName}</Box>
              </Box>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.base}px`, minWidth: 0 }}>
              <Box aria-hidden component="span" sx={{ flex: 'none', width: 40, height: 40, borderRadius: '50%', bgcolor: tokens.colors.backgroundSunken, color: tokens.colors.textPrimary, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', fontFamily: tokens.typography.fontFamilies.body, fontSize: 16, fontWeight: 700 }}>
                {counterparty.avatarUrl ? <Box component="img" src={counterparty.avatarUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : counterparty.displayName.charAt(0)}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Box component="h2" sx={{ m: 0, fontFamily: tokens.typography.fontFamilies.heading, fontSize: 15.5, fontWeight: 800, lineHeight: 1.2, color: tokens.colors.textPrimary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{counterparty.displayName}</Box>
                {counterpartyStatus && <Box sx={{ fontFamily: tokens.typography.fontFamilies.body, fontSize: 12.5, fontWeight: 500, lineHeight: 1.3, color: counterpartyOnline ? tokens.colors.greenDark : tokens.colors.textSecondary }}>{counterpartyStatus}</Box>}
              </Box>
            </Box>
          )}
          {headerActions && <Box sx={{ flex: 'none', display: 'flex', alignItems: 'center', gap: `${tokens.spacing.sm}px` }}>{headerActions}</Box>}
        </Box>
      )}
      {showHeader && mp && (
        <Box ref={headerRef} tabIndex={-1} role="group" aria-label="Thread header" sx={{ display: 'flex', alignItems: 'center', gap: '12px', '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 } }}>
          <Box aria-hidden component="span" sx={{ flex: 'none', width: 44, height: 44, borderRadius: '50%', bgcolor: tokens.colors.greenLight, color: tokens.colors.greenDark, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', fontFamily: tokens.typography.fontFamilies.heading, fontSize: 16, fontWeight: 800 }}>
            {counterparty.avatarUrl ? <Box component="img" src={counterparty.avatarUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : counterparty.displayName.charAt(0)}
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box component="h2" sx={{ m: 0, display: 'flex', alignItems: 'center', gap: '6px', fontFamily: tokens.typography.fontFamilies.heading, fontSize: 16, fontWeight: 800, color: tokens.colors.textPrimary }}>
              <span>{counterparty.displayName}</span>
              {counterpartyVerified ? <Box component="span" role="img" aria-label="Verified" sx={{ display: 'inline-flex', flex: 'none', color: tokens.colors.greenDark }}><MaterialSymbol name="verified" size={16} filled /></Box> : null}
            </Box>
            {counterpartyStatus ? <Box sx={{ fontFamily: tokens.typography.fontFamilies.body, fontSize: 13, color: counterpartyOnline ? tokens.colors.greenDark : tokens.colors.textSecondary }}>{counterpartyStatus}</Box> : null}
          </Box>
          {headerActions ? <Box sx={{ flex: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>{headerActions}</Box> : null}
        </Box>
      )}
      {showHeader && look !== 'console' && !mp && (
      <Box ref={headerRef} tabIndex={-1} role="group" aria-label="Thread header" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${tokens.spacing.lg}px`, px: `${tokens.spacing.lg}px`, py: `${tokens.spacing.base}px`, borderBottom: `1px solid ${tokens.colors.divider}`, '&:focus-visible': { outline: `2px solid ${tokens.colors.green}`, outlineOffset: -2 } }}>
        <ThreadSubjectHeader subject={subject} contextActor={counterparty} titleLevel={titleLevel} size="small" />
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.md}px` }}>
          {actingAs.kind === 'store' && <ConversationActorLabel actor={actingAs} prefix="Sending as" size="small" />}
          {headerActions}
        </Box>
      </Box>
      )}

      {connectionState !== 'online' && (
        <Alert severity={connectionState === 'offline' ? 'warning' : 'info'} sx={{ borderRadius: 0 }}>
          {connectionState === 'offline' ? 'You’re offline. Reconnect to send messages.' : 'Reconnecting…'}
        </Alert>
      )}
      {policyMessage && <Alert severity={policyState === 'blocked' ? 'error' : 'info'} sx={{ borderRadius: 0 }}>{policyMessage}</Alert>}

      <Box ref={messagesRef} onScroll={handleScroll} role={readOnly ? undefined : 'log'} aria-label={readOnly ? undefined : 'Thread messages'} aria-busy={state === 'loading' || undefined} sx={{ flex: 1, minHeight: 0, overflowY: 'auto', p: messagesPad, ...(readOnly ? { '& [data-message-id] > div': { maxWidth: '340px' } } : {}) }}>
        <Box sx={{ width: '100%', maxWidth: 960, mx: 'auto' }}>
        {state === 'loading' && [1, 2, 3, 4].map((item) => <Skeleton key={item} aria-hidden variant="rectangular" height={56} sx={{ borderRadius: `${tokens.radius.md}px`, mb: `${tokens.spacing.md}px` }} />)}
        {(state === 'error' || state === 'forbidden' || identityMismatch) && (
          <ErrorState
            title={failureState.title}
            subtitle={failureState.text}
            type={failureState.type}
            variant="compact"
            onRetry={state === 'error' || identityMismatch ? failureState.retry : undefined}
          />
        )}
        {threadReady && (
          <>
            {hasOlder && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: `${tokens.spacing.lg}px` }}>
                <Button type="button" onClick={onLoadOlder} disabled={loadingOlder || !onLoadOlder} startIcon={loadingOlder ? <CircularProgress size={14} /> : <ArrowUpwardIcon aria-hidden />}>
                  {loadingOlder ? 'Loading older messages…' : 'Load older messages'}
                </Button>
              </Box>
            )}
            {timeline.length === 0 ? (
              <EmptyState title="No messages yet" subtitle="Start this thread when you’re ready." variant="compact" />
            ) : shownTimeline.map((item) => {
              if (item.kind === 'message') {
                return <MessageBubbleV2 key={item.message.id} look={look === 'marketplace' ? 'marketplace' : 'default'} message={item.message} onReply={onReplyToMessage} onRetry={onRetryMessage} onAttachmentClick={onAttachmentClick} />;
              }
              if (item.kind === 'card') {
                return <Box key={item.id} data-testid="thread-card" sx={{ display: 'flex', justifyContent: item.incoming === false ? 'flex-end' : 'flex-start', py: `${tokens.spacing.xs}px` }}>{item.node}</Box>;
              }
              return renderSystemEvent(item);
            })}
          </>
        )}
        </Box>
      </Box>

      {threadReady && typingActors.length > 0 && <Typography role="status" variant="caption" sx={{ px: `${tokens.spacing.lg}px`, py: `${tokens.spacing.xs}px`, color: tokens.colors.textSecondary }}>{typingActors.map((actor) => actor.displayName).join(', ')} typing…</Typography>}

      {quotedMessage?.kind === 'message' && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.md}px`, px: `${tokens.spacing.lg}px`, py: `${tokens.spacing.sm}px`, bgcolor: tokens.colors.background, borderTop: `1px solid ${tokens.colors.divider}` }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="caption" sx={{ display: 'block', color: tokens.colors.textPrimary, fontWeight: tokens.typography.fontWeights.bold }}>Replying to {quotedMessage.message.author.displayName}</Typography>
            <Typography variant="caption" sx={{ display: 'block', color: tokens.colors.textSecondary }} noWrap>{quotedMessage.message.body}</Typography>
          </Box>
          <IconButton type="button" size="small" aria-label="Clear quoted reply" onClick={onClearQuote}><CloseIcon aria-hidden fontSize="small" /></IconButton>
        </Box>
      )}

      {!readOnly && threadReady && quickReplies && quickReplies.length > 0 && (
        <Box role="group" aria-label="Quick replies" sx={{ display: 'flex', flexWrap: 'wrap', gap: '10px', mt: '12px', ...(mp ? {} : { maxWidth: 960, mx: 'auto', width: '100%', boxSizing: 'border-box', px: `${tokens.spacing.lg}px` }) }}>
          {quickReplies.map((q) => (
            <Box key={q.id} component="button" type="button" disabled={!canSend} onClick={() => onQuickReply?.(q.id)} sx={{ height: 32, px: '14px', boxSizing: 'border-box', border: `1px solid ${tokens.colors.border}`, borderRadius: '16px', bgcolor: tokens.colors.white, color: tokens.colors.textPrimary, fontFamily: tokens.typography.fontFamilies.heading, fontSize: 13, fontWeight: 700, cursor: 'pointer', '&:disabled': { opacity: 0.5, cursor: 'default' }, '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 } }}>{q.label}</Box>
          ))}
        </Box>
      )}

      {!readOnly && (
      // eslint-disable-next-line no-nested-ternary -- three looks: marketplace, console, default
      <Box sx={{ display: 'flex', alignItems: mp ? 'center' : 'flex-end', gap: mp ? '8px' : `${tokens.spacing.md}px`, width: '100%', boxSizing: 'border-box', ...(mp ? { mt: '10px', p: 0, border: 0 } : look === 'console' ? { bgcolor: tokens.colors.white, p: density === 'phone' ? `${tokens.spacing.mdPlus}px` : `${tokens.spacing.mdPlus}px ${tokens.spacing.basePlus}px ${tokens.spacing.base}px` } : { maxWidth: 960, mx: 'auto', px: `${tokens.spacing.lg}px`, py: `${tokens.spacing.base}px` }), ...(mp ? {} : { borderTop: `1px solid ${tokens.colors.divider}` }) }}>
        {composerStart}
        {onAttach && <IconButton type="button" aria-label="Attach file" onClick={onAttach} disabled={!canSend}><AttachFileIcon aria-hidden /></IconButton>}
        <TextField multiline maxRows={4} fullWidth size="small" value={visibleDraft} onChange={(event) => handleDraftChange(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); handleSend(); } }} disabled={!canSend} placeholder={mp ? `Write to ${counterparty.displayName}` : 'Write a message'} slotProps={{ htmlInput: { 'aria-label': 'Message input', ref: composerRef } }} sx={mp // eslint-disable-line no-nested-ternary -- three looks
          ? { '& .MuiOutlinedInput-root': { minHeight: 48, borderRadius: '24px', px: '16px', py: 0, fontSize: 14, bgcolor: tokens.colors.background, '& fieldset': { borderColor: 'transparent' }, '&:hover fieldset': { borderColor: tokens.colors.divider }, '&.Mui-focused fieldset': { borderWidth: 2, borderColor: tokens.colors.greenDark } } }
          : look === 'console'
          ? { '& .MuiOutlinedInput-root': { minHeight: 40, borderRadius: '20px', p: `${tokens.spacing.mdPlus - 1}px ${tokens.spacing.basePlus}px`, fontSize: 14, lineHeight: 1.4, bgcolor: visibleDraft.trim() ? tokens.colors.white : tokens.colors.background, '& fieldset': { borderWidth: 1, borderColor: visibleDraft.trim() ? tokens.colors.greenDark : tokens.colors.border }, '&:hover fieldset': { borderColor: visibleDraft.trim() ? tokens.colors.greenDark : tokens.colors.border }, '&.Mui-focused fieldset': { borderWidth: 2, borderColor: tokens.colors.greenDark } } }
          : { '& .MuiOutlinedInput-root': { borderRadius: `${tokens.radius.full}px`, bgcolor: tokens.colors.background, '& fieldset': { borderColor: 'transparent' }, '&:hover fieldset': { borderColor: tokens.colors.divider }, '&.Mui-focused fieldset': { borderColor: tokens.colors.green } } }} />
        <IconButton type="button" aria-label="Send message" onClick={handleSend} disabled={!visibleDraft.trim() || sending || !canSend} sx={mp ? { flex: 'none', width: 44, height: 44, bgcolor: tokens.colors.greenDark, color: tokens.colors.white, '&:hover': { bgcolor: tokens.colors.greenDeep }, '&.Mui-disabled': { bgcolor: tokens.colors.greenDark, color: tokens.colors.white, opacity: visibleDraft.trim() || !canSend ? 0.5 : 1 } } : { width: 40, height: 40, bgcolor: sendBg, color: visibleDraft.trim() && canSend ? tokens.colors.textOnGreen : tokens.colors.textSecondary, '&:hover': { bgcolor: visibleDraft.trim() && canSend ? tokens.colors.greenDark : undefined } }}>
          {sendIcon}
        </IconButton>
      </Box>
      )}

      <Box role="status" aria-live="polite" sx={{ position: 'absolute', left: 0, bottom: 0, width: 1, height: 1, p: 0, m: '-1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 }}>{announcement ?? ''}</Box>
    </Box>
  );
}

export default ChatThreadV2;
