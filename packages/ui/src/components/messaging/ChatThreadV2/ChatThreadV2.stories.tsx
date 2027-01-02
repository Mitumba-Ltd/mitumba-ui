/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import { ChatThreadV2 } from './ChatThreadV2';
import type { ThreadTimelineItem } from '../../../types/messaging-v2';
import { QuoteCard } from '../../commerce/QuoteCard';
import { StatusChip } from '../../data/StatusChip';

const buyer = { kind: 'user' as const, id: 'u1', displayName: 'Amina' };
const store = { kind: 'store' as const, id: 's1', displayName: 'Urban Thrift' };
const timeline: ThreadTimelineItem[] = [
  { kind: 'message', message: { id: 'm1', threadId: 't1', author: buyer, direction: 'outgoing', body: 'Has this shipped?', createdAt: '10:00' } },
  { kind: 'system', event: { id: 'e1', threadId: 't1', kind: 'thread-linked', label: 'Order #MTB-4821 was created from this inquiry', createdAt: '10:10', href: '/orders/o1', relatedThread: { id: 'to', subject: { kind: 'order', id: 'o1', shortId: '#MTB-4821', title: 'Vintage Levi’s Jacket' } } } },
  { kind: 'message', message: { id: 'm2', threadId: 't1', author: store, direction: 'incoming', body: 'Yes, this morning.', createdAt: '10:30' } },
];

function Interactive(args: React.ComponentProps<typeof ChatThreadV2>) {
  const { draft: initialDraft } = args;
  const [draft, setDraft] = React.useState(initialDraft);
  return <ChatThreadV2 {...args} draft={draft} onDraftChange={setDraft} />;
}

const meta: Meta<typeof ChatThreadV2> = { title: 'Messaging/ChatThreadV2', component: ChatThreadV2, tags: ['autodocs'], parameters: { layout: 'fullscreen' }, decorators: [(Story) => <Box sx={{ height: 640, bgcolor: tokens.colors.surface }}><Story /></Box>], render: (args) => <Interactive {...args} />, args: { conversationId: 'c1', threadConversationId: 'c1', threadId: 't1', subject: { kind: 'listing', id: 'l1', title: 'Vintage Levi’s Jacket', status: 'Sold' }, actingAs: buyer, counterparty: store, timeline, draft: '', onDraftChange: () => {}, onSend: () => {} } };
export default meta;
type Story = StoryObj<typeof ChatThreadV2>;

export const MixedTimeline: Story = {};
export const NoMessages: Story = { args: { timeline: [] } };
export const Loading: Story = { args: { timeline: [], state: 'loading' } };
export const RecoverableError: Story = { args: { timeline: [], state: 'error', onRetry: () => {} } };
export const Forbidden: Story = { args: { timeline: [], state: 'forbidden' } };
export const Offline: Story = { args: { connectionState: 'offline' } };
export const Reconnecting: Story = { args: { connectionState: 'reconnecting' } };
export const Archived: Story = { args: { policyState: 'archived' } };
export const Resolved: Story = { args: { policyState: 'resolved' } };
export const Blocked: Story = { args: { policyState: 'blocked' } };
export const LoadingOlder: Story = { args: { hasOlder: true, loadingOlder: true } };
export const PendingSend: Story = { args: { timeline: [...timeline, { kind: 'message', message: { id: 'm3', threadId: 't1', author: buyer, direction: 'outgoing', body: 'Thank you', createdAt: 'Now', deliveryStatus: 'pending', clientMessageId: 'client-pending' } }] } };
export const Mobile375: Story = { parameters: { viewport: { defaultViewport: 'mobile' }, chromatic: { viewports: [375] } } };
export const Desktop1280: Story = { parameters: { viewport: { defaultViewport: 'desktop' }, chromatic: { viewports: [1280] } } };

// ---------------------------------------------------------------- console look and slots
const repliesButton = <Box component="button" type="button" sx={{ height: 38, px: '14px', borderRadius: '19px', border: `1px solid ${tokens.colors.border}`, bgcolor: tokens.colors.white, color: tokens.colors.greenDark, fontWeight: 700, fontSize: 13 }}>Replies</Box>;
const iconButtons = (
  <>
    <Box component="button" type="button" aria-label="Call" sx={{ width: 36, height: 36, borderRadius: '50%', border: `1px solid ${tokens.colors.border}`, bgcolor: tokens.colors.white }}>C</Box>
    <Box component="button" type="button" aria-label="More" sx={{ width: 36, height: 36, borderRadius: '50%', border: `1px solid ${tokens.colors.border}`, bgcolor: tokens.colors.white }}>M</Box>
  </>
);
const consoleArgs = { look: 'console' as const, counterparty: { kind: 'user' as const, id: 'u2', displayName: 'Achieng O.' }, actingAs: store, timeline: timeline.map((item) => (item.kind === 'message' ? { ...item, message: { ...item.message, author: item.message.direction === 'incoming' ? store : { kind: 'user' as const, id: 'u2', displayName: 'Achieng O.' } } } : item)) };

export const ConsoleHeaderWithActions: Story = { args: { ...consoleArgs, counterpartyStatus: 'Online now', counterpartyOnline: true, headerActions: iconButtons } };
export const ConsolePhoneHeader: Story = { args: { ...consoleArgs, density: 'phone', subject: { kind: 'listing', id: 'l1', title: 'Floral wrap dress' }, headerActions: <Box component="button" type="button" aria-haspopup="dialog" aria-expanded={false} sx={{ height: 32, borderRadius: '16px', border: `1px solid ${tokens.colors.border}`, bgcolor: tokens.colors.white, px: '10px' }}>About Achieng</Box> }, parameters: { viewport: { defaultViewport: 'mobile' } } };
export const ConsoleComposerStartSlot: Story = { args: { ...consoleArgs, onAttach: () => {}, composerStart: repliesButton, draft: '' } };
export const ConsoleComposerFilled: Story = { args: { ...consoleArgs, onAttach: () => {}, composerStart: repliesButton, draft: 'Here’s the label, it’s a UK 12.' } };
export const ReadOnlyPreview: Story = { args: { ...consoleArgs, readOnly: true, previewCount: 3, showHeader: false }, decorators: [(S) => <Box sx={{ height: 360, width: 460, bgcolor: tokens.colors.surface }}><S /></Box>] };
/** The replies composer as chosen. */
export const ChosenRepliesComposer: Story = ConsoleComposerStartSlot;
/** The all-threads preview as chosen. */
export const ChosenAllThreadsPreview: Story = ReadOnlyPreview;

/** A quote card in the flow of the thread. */
export const WithQuoteCard: Story = { args: { timeline: [...timeline, { kind: 'card', id: 'q1', node: <div style={{ border: '1px solid #2C7A3E', borderRadius: 14, padding: 12 }}>Quote · KSh 88,000 a bale</div> }] } };

/** The chosen marketplace thread: dark green and white bubbles with the time inside, a quote card in the flow. */
export const MarketplaceBubbles: Story = { args: { look: 'marketplace', showHeader: false, timeline: [...timeline, { kind: 'card', id: 'q2', node: <div style={{ border: '1px solid #2C7A3E', borderRadius: 14, padding: 12 }}>Quote · KSh 88,000 a bale</div> }] } };

// ---------------------------------------------------------------- marketplace private thread (wb-req-thread T2)
const wholesaler = { kind: 'store' as const, id: 'w1', displayName: 'Kisumu Denim House' };
const me = { kind: 'user' as const, id: 'u9', displayName: 'Mama Shiko' };
const privateTimeline: ThreadTimelineItem[] = [
  { kind: 'system', event: { id: 'e0', threadId: 't1', kind: 'thread-linked', label: 'Your request is the first message', createdAt: '10:12', href: '#request', relatedThread: { id: 'tr', subject: { kind: 'general' } } } },
  { kind: 'message', message: { id: 'p1', threadId: 't1', author: me, direction: 'outgoing', body: '20 bales of denim, grade B, by Fri 16 Jan, to Gikomba Market.', createdAt: '10:12' } },
  { kind: 'message', message: { id: 'p2', threadId: 't1', author: wholesaler, direction: 'incoming', body: 'We have it. Quote on its way.', createdAt: '10:44' } },
  { kind: 'card', id: 'q1', node: <Box sx={{ width: { xs: '100%', md: 360 } }}><QuoteCard look="bubble" validity={{ text: 'QUOTE · valid 5 days' }} seller={{ name: 'Kisumu Denim House' }} price="KSh 88,000" unit="a bale" summary="20 bales · KSh 1,760,000 · Pickup only" onAccept={() => {}} onMessage={() => {}} labels={{ accept: 'Accept and order', message: 'Ask' }} /></Box> },
  { kind: 'message', message: { id: 'p3', threadId: 't1', author: me, direction: 'outgoing', body: 'Can you do 85,000 for all 20?', createdAt: '11:02' } },
];
/** The chosen private thread: the request as the first message, the quote as a card, quick questions above the composer. Laptop 1280 and phone 375. */
export const MarketplacePrivateThread: Story = {
  args: {
    look: 'marketplace',
    counterparty: wholesaler,
    actingAs: me,
    counterpartyVerified: true,
    counterpartyStatus: 'Private thread · only you and this wholesaler · 20 bales of denim, grade B',
    headerActions: <StatusChip label="Quote 88,000" tone="done" dot={false} />,
    timeline: privateTimeline,
    quickReplies: [{ id: 'a', label: 'Is it still available?' }, { id: 'b', label: 'Can you lower the price?' }, { id: 'c', label: 'Can you deliver?' }],
    onQuickReply: () => {},
  },
  decorators: [(Story) => <Box sx={{ maxWidth: 796, height: 'auto', minHeight: 640, bgcolor: tokens.colors.background }}><Story /></Box>],
};
