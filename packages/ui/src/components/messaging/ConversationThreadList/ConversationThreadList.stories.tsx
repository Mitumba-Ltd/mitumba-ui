import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import { ConversationThreadList } from './ConversationThreadList';
import type { ConversationThreadCard } from '../../../types/messaging-v2';

const THREADS: ConversationThreadCard[] = [
  { id: 'tg', conversationId: 'c1', subject: { kind: 'general' }, supportStatus: 'open', archived: false, pinned: true, muted: false, unreadCount: 0, lastActivityAt: 'Yesterday' },
  { id: 'tl', conversationId: 'c1', subject: { kind: 'listing', id: 'l1', title: 'Vintage Levi’s Jacket', imageUrl: 'https://placehold.co/100', status: 'Sold' }, supportStatus: 'resolved', archived: true, pinned: false, muted: true, unreadCount: 3, lastActivityAt: '10:30', lastMessage: { authorName: 'Urban Thrift', body: 'This is still available', createdAt: '10:30' } },
  { id: 'to', conversationId: 'c1', subject: { kind: 'order', id: 'o1', shortId: '#MTB-4821', title: 'Vintage Levi’s Jacket', status: 'Shipped' }, supportStatus: 'open', archived: false, pinned: false, muted: false, unreadCount: 1, lastActivityAt: 'Now' },
];

const meta: Meta<typeof ConversationThreadList> = {
  title: 'Messaging/ConversationThreadList',
  component: ConversationThreadList,
  tags: ['autodocs'],
  args: { conversationId: 'c1', threads: THREADS, contextActor: { kind: 'store', id: 's1', displayName: 'Urban Thrift' } },
  decorators: [(Story) => <Box sx={{ width: 400, height: 620, bgcolor: tokens.colors.surface }}><Story /></Box>],
};
export default meta;
type Story = StoryObj<typeof ConversationThreadList>;

export const AllKinds: Story = {};
export const Selected: Story = { args: { activeThreadId: 'to' } };
export const PrivateFlags: Story = { args: { activeThreadId: 'tl' } };
export const Loading: Story = { args: { threads: [], state: 'loading' } };
export const NoThreads: Story = { args: { threads: [] } };
export const RecoverableError: Story = { args: { threads: [], state: 'error', onRetry: () => {} } };
export const Forbidden: Story = { args: { threads: [], state: 'forbidden' } };
export const LoadingNextPage: Story = { args: { hasNextPage: true, loadingNextPage: true } };
export const Mobile375: Story = { parameters: { viewport: { defaultViewport: 'mobile' }, chromatic: { viewports: [375] } } };
export const Desktop1280: Story = { parameters: { viewport: { defaultViewport: 'desktop' }, chromatic: { viewports: [1280] } } };

// ---------------------------------------------------------------- photo-led rows
const photo = 'https://placehold.co/96/E8E6DF/6B6B65?text=+';
const PHOTO_THREADS: ConversationThreadCard[] = [
  { id: 'p1', conversationId: 'c1', subject: { kind: 'listing', id: 'l1', title: 'Floral wrap dress' }, supportStatus: 'open', archived: false, pinned: false, muted: false, unreadCount: 2, lastActivityAt: '2:14 pm', lastActivityLabel: '2:14 pm', photoUrl: photo, counterpartInitial: 'A', counterpartName: 'Achieng O. · Kisumu', lastMessagePreview: 'Is the UK 12 still available?', stateChip: 'Needs you' },
  { id: 'p2', conversationId: 'c1', subject: { kind: 'order', id: 'o1', shortId: 'MB-48213', title: 'Vintage denim jacket' }, supportStatus: 'open', archived: false, pinned: false, muted: false, unreadCount: 0, lastActivityAt: '11:42', lastActivityLabel: '11:42', photoUrl: photo, counterpartInitial: 'A', counterpartName: 'Achieng O. · Kisumu', lastMessagePreview: 'Achieng paid KES 1,400' },
  { id: 'p3', conversationId: 'c1', subject: { kind: 'general' }, supportStatus: 'open', archived: false, pinned: false, muted: false, unreadCount: 0, lastActivityAt: 'Mon', lastActivityLabel: 'Mon', counterpartInitial: 'B', counterpartName: 'Brian K. · Nakuru', lastMessagePreview: 'Thanks, that helps.' },
  { id: 'p4', conversationId: 'c1', subject: { kind: 'order', id: 'o2', shortId: 'MB-48166', title: 'Linen shirt' }, supportStatus: 'resolved', archived: false, pinned: false, muted: false, unreadCount: 0, lastActivityAt: 'Sep 12', lastActivityLabel: 'Sep 12', photoUrl: photo, counterpartInitial: 'M', counterpartName: 'Mercy W. · Nairobi', lastMessagePreview: 'Delivered, thank you', stateChip: 'Closed' },
];

export const ListRows: Story = { args: { threads: PHOTO_THREADS, contextActor: undefined, rowLook: 'list' }, decorators: [(S) => <Box sx={{ width: 360, bgcolor: tokens.colors.surface }}><S /></Box>] };
export const ListRowsSelected: Story = { args: { threads: PHOTO_THREADS, contextActor: undefined, rowLook: 'list', activeThreadId: 'p2' }, decorators: [(S) => <Box sx={{ width: 360, bgcolor: tokens.colors.surface }}><S /></Box>] };
export const MiniRows: Story = { args: { threads: PHOTO_THREADS.slice(0, 3), contextActor: undefined, rowLook: 'mini' }, decorators: [(S) => <Box sx={{ width: 268, bgcolor: tokens.colors.surface }}><S /></Box>] };
export const HistoryRows: Story = {
  args: { threads: PHOTO_THREADS, contextActor: undefined, rowLook: 'history', currentId: 'p1', activeThreadId: 'p2', sections: [{ label: 'Open', threadIds: ['p1', 'p2', 'p3'] }, { label: 'Earlier', threadIds: ['p4'] }] },
  decorators: [(S) => <Box sx={{ width: 600, bgcolor: tokens.colors.surface }}><S /></Box>],
};
/** The inbox list as chosen (laptop, 360 px). */
export const ChosenInboxList: Story = ListRowsSelected;
/** The all-threads list in the modal as chosen. */
export const ChosenAllThreadsModal: Story = HistoryRows;
export const HistoryRowsPhone: Story = { ...HistoryRows, decorators: [(S) => <Box sx={{ width: 343, bgcolor: tokens.colors.surface }}><S /></Box>], parameters: { viewport: { defaultViewport: 'mobile' } } };
