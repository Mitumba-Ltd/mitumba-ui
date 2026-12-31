import React from 'react';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import ReplyOutlinedIcon from '@mui/icons-material/ReplyOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { tokens } from '@mitumba/tokens';
import type { ThreadMessageAttachmentV2 } from '../../../types/messaging-v2';
import type { MessageBubbleV2Props } from './MessageBubbleV2.types';

/** Renders one stable v2 message with explicit actor, quote, and delivery state. */
export function MessageBubbleV2({ message, onRetry, onReply, onAttachmentClick, look = 'default' }: MessageBubbleV2Props): React.ReactElement {
  const outgoing = message.direction === 'outgoing';
  const visibleAuthor = (() => {
    if (!outgoing) return message.author.displayName;
    if (message.author.kind === 'store') return `Sent as ${message.author.displayName}`;
    return 'You';
  })();
  const accessibleAuthor = message.author.kind === 'store' ? `Sent as ${message.author.displayName}` : visibleAuthor;
  const status = message.deliveryStatus ?? 'sent';
  const deliveryLabel = (() => {
    if (status === 'pending') return 'Sending…';
    if (status === 'failed') return 'Failed to send';
    return 'Sent';
  })();

  const renderAttachment = (attachment: ThreadMessageAttachmentV2) => {
    const content = attachment.kind === 'image' ? (
      <Box component="img" src={attachment.url} alt={attachment.name} loading="lazy" sx={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: `${tokens.radius.md}px` }} />
    ) : (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.sm}px`, minWidth: 0 }}>
        <AttachFileIcon aria-hidden sx={{ color: tokens.colors.green }} />
        <Box sx={{ minWidth: 0, textAlign: 'left' }}>
          <Typography variant="caption" sx={{ display: 'block', color: tokens.colors.textPrimary, fontWeight: tokens.typography.fontWeights.semibold }} noWrap>{attachment.name}</Typography>
          {attachment.size && <Typography variant="caption" sx={{ color: tokens.colors.textSecondary }}>{attachment.size}</Typography>}
        </Box>
      </Box>
    );

    if (onAttachmentClick) {
      return (
        <ButtonBase key={attachment.id} onClick={() => onAttachmentClick(attachment)} aria-label={`Open attachment ${attachment.name}`} sx={{ display: 'block', width: '100%', p: `${tokens.spacing.sm}px`, borderRadius: `${tokens.radius.md}px`, bgcolor: tokens.colors.surface, textAlign: 'left', '&:focus-visible': { outline: `2px solid ${tokens.colors.green}`, outlineOffset: 2 } }}>
          {content}
        </ButtonBase>
      );
    }

    return (
      <Box key={attachment.id} component="a" href={attachment.url} target="_blank" rel="noreferrer" aria-label={`Open attachment ${attachment.name}`} sx={{ display: 'block', p: `${tokens.spacing.sm}px`, borderRadius: `${tokens.radius.md}px`, bgcolor: tokens.colors.surface, color: 'inherit', textDecoration: 'none', '&:focus-visible': { outline: `2px solid ${tokens.colors.green}`, outlineOffset: 2 } }}>
        {content}
      </Box>
    );
  };

  if (look === 'marketplace') {
    const { colors } = tokens;
    const canRetry = status === 'failed' && Boolean(onRetry);
    const canReply = Boolean(onReply) && (status as string) !== 'pending';
    return (
      <Box role="group" aria-label={`${accessibleAuthor}, ${message.createdAt}`} data-message-id={message.id} sx={{ display: 'flex', flexDirection: 'column', alignItems: outgoing ? 'flex-end' : 'flex-start', mb: '10px' }}>
        <Box sx={{ maxWidth: '78%', minWidth: 0, p: '10px 14px', borderRadius: '16px', borderBottomRightRadius: outgoing ? '4px' : '16px', borderBottomLeftRadius: outgoing ? '16px' : '4px', bgcolor: outgoing ? colors.greenDark : colors.surface, color: outgoing ? colors.surface : colors.textPrimary, border: (() => { if (status === 'failed') return `1px solid ${colors.error}`; return outgoing ? 'none' : `1px solid ${colors.divider}`; })(), fontFamily: tokens.typography.fontFamilies.body, fontSize: 14, lineHeight: 1.45 }}>
          {message.quotedReply && (
            <Box sx={{ mb: '6px', pl: '8px', borderLeft: `3px solid ${outgoing ? colors.surface : colors.green}`, fontSize: 12 }}>
              <Box sx={{ fontWeight: 700 }}>{message.quotedReply.authorName}</Box>
              <Box sx={{ opacity: 0.85, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{message.quotedReply.excerpt}</Box>
            </Box>
          )}
          <Box sx={{ overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' }}>{message.body}</Box>
          {message.attachments && message.attachments.length > 0 && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: `${tokens.spacing.sm}px`, mt: `${tokens.spacing.sm}px`, color: colors.textPrimary }}>{message.attachments.map(renderAttachment)}</Box>
          )}
          <Box sx={{ display: 'flex', justifyContent: outgoing ? 'flex-end' : 'flex-start', alignItems: 'center', gap: '6px', mt: '3px', fontSize: 12, opacity: 0.7 }}>
            {outgoing && status !== 'sent' ? <span role={status === 'failed' ? 'alert' : undefined}>{deliveryLabel}</span> : null}
            <span>{message.createdAt}</span>
          </Box>
        </Box>
        {canRetry || canReply ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.xs}px` }}>
            {canRetry && onRetry && <Button type="button" size="small" onClick={() => onRetry(message)} sx={{ minWidth: 0, color: colors.error, textTransform: 'none' }}>Retry</Button>}
            {canReply && onReply && (
              <IconButton type="button" size="small" aria-label={`Reply to message from ${accessibleAuthor}`} onClick={() => onReply(message.id)} sx={{ color: colors.textSecondary }}><ReplyOutlinedIcon aria-hidden fontSize="small" /></IconButton>
            )}
          </Box>
        ) : null}
      </Box>
    );
  }

  return (
    <Box role="group" aria-label={`${accessibleAuthor}, ${message.createdAt}`} data-message-id={message.id} sx={{ display: 'flex', flexDirection: 'column', alignItems: outgoing ? 'flex-end' : 'flex-start', mb: `${tokens.spacing.base}px` }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.sm}px`, mb: `${tokens.spacing.xs}px`, maxWidth: { xs: '86%', md: '72%' } }}>
        <Typography variant="caption" sx={{ color: tokens.colors.textSecondary, fontWeight: tokens.typography.fontWeights.semibold }}>{visibleAuthor}</Typography>
        {message.author.kind === 'store' && <Typography variant="caption" sx={{ color: tokens.colors.textDisabled }}>Store</Typography>}
        <Typography variant="caption" sx={{ color: tokens.colors.textDisabled }}>{message.createdAt}</Typography>
      </Box>

      <Box sx={{ maxWidth: { xs: '86%', md: '72%' }, minWidth: 0, px: `${tokens.spacing.base}px`, py: `${tokens.spacing.md}px`, borderRadius: `${tokens.radius.xl}px`, bgcolor: outgoing ? tokens.colors.greenLight : tokens.colors.background, color: tokens.colors.textPrimary, border: status === 'failed' ? `1px solid ${tokens.colors.error}` : 'none' }}>
        {message.quotedReply && (
          <Box sx={{ mb: `${tokens.spacing.sm}px`, pl: `${tokens.spacing.sm}px`, borderLeft: `3px solid ${tokens.colors.green}` }}>
            <Typography variant="caption" sx={{ display: 'block', color: 'inherit', fontWeight: tokens.typography.fontWeights.bold }}>{message.quotedReply.authorName}</Typography>
            <Typography variant="caption" sx={{ display: 'block', color: 'inherit', opacity: 0.85, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{message.quotedReply.excerpt}</Typography>
          </Box>
        )}
        <Typography variant="body2" sx={{ color: 'inherit', overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' }}>{message.body}</Typography>
        {message.attachments && message.attachments.length > 0 && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: `${tokens.spacing.sm}px`, mt: `${tokens.spacing.sm}px` }}>
            {message.attachments.map(renderAttachment)}
          </Box>
        )}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.xs}px`, mt: `${tokens.spacing.xxs}px`, maxWidth: { xs: '86%', md: '72%' } }}>
        {outgoing && status !== 'sent' && <Typography variant="caption" role={status === 'failed' ? 'alert' : undefined} sx={{ color: status === 'failed' ? tokens.colors.error : tokens.colors.textSecondary }}>{deliveryLabel}</Typography>}
        {status === 'failed' && onRetry && <Button type="button" size="small" onClick={() => onRetry(message)} sx={{ minWidth: 0, color: tokens.colors.error, textTransform: 'none' }}>Retry</Button>}
        {onReply && status !== 'pending' && (
          <IconButton type="button" size="small" aria-label={`Reply to message from ${accessibleAuthor}`} onClick={() => onReply(message.id)} sx={{ color: tokens.colors.textSecondary }}>
            <ReplyOutlinedIcon aria-hidden fontSize="small" />
          </IconButton>
        )}
      </Box>
    </Box>
  );
}

export default MessageBubbleV2;
