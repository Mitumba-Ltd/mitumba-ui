// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { axe, toHaveNoViolations } from 'jest-axe';
import { MitumbaThemeProvider } from '../../../theme';
import type { ConversationThreadCard } from '../../../types/messaging-v2';
import { ConversationThreadList } from './ConversationThreadList';

expect.extend(toHaveNoViolations);
afterEach(cleanup);

const threads: ConversationThreadCard[] = [
  { id: 't-general', conversationId: 'c1', subject: { kind: 'general' }, supportStatus: 'open', archived: false, pinned: true, muted: false, unreadCount: 0, lastActivityAt: 'Yesterday' },
  { id: 't-listing', conversationId: 'c1', subject: { kind: 'listing', id: 'l1', title: 'Denim Jacket', status: 'Sold' }, supportStatus: 'resolved', archived: true, pinned: false, muted: true, unreadCount: 3, lastActivityAt: '10:30', lastMessage: { authorName: 'Urban Thrift', body: 'This is still available', createdAt: '10:30' } },
  { id: 't-order', conversationId: 'c1', subject: { kind: 'order', id: 'o1', shortId: '#MTB-1', title: 'Denim Jacket', status: 'Shipped' }, supportStatus: 'open', archived: false, pinned: false, muted: false, unreadCount: 1, lastActivityAt: 'Now' },
];

function renderList(props: Partial<React.ComponentProps<typeof ConversationThreadList>> = {}) {
  return render(
    <MitumbaThemeProvider>
      {/* eslint-disable-next-line react/jsx-props-no-spreading */}
      <ConversationThreadList conversationId="c1" threads={threads} contextActor={{ kind: 'store', id: 's1', displayName: 'Urban Thrift' }} {...props} />
    </MitumbaThemeProvider>,
  );
}

describe('ConversationThreadList', () => {
  it('renders General, Listing, and Order as distinct native cards', () => {
    renderList();
    expect(screen.getByRole('button', { name: /General/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Listing, Denim Jacket/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Order #MTB-1/ })).toBeInTheDocument();
  });

  it('selects by stable thread ID', () => {
    const onSelect = vi.fn();
    renderList({ onSelectThread: onSelect });
    fireEvent.click(screen.getByRole('button', { name: /Order #MTB-1/ }));
    expect(onSelect).toHaveBeenCalledWith('t-order');
  });

  it('renders semantic destinations and selected state', () => {
    renderList({ activeThreadId: 't-listing', getThreadHref: (thread) => `/inbox/c/c1/t/${thread.id}` });
    expect(screen.getByRole('link', { name: /Listing, Denim Jacket/ })).toHaveAttribute('href', '/inbox/c/c1/t/t-listing');
    expect(screen.getAllByRole('listitem')[1]).toHaveAttribute('aria-current', 'true');
  });

  it('rejects stale cards from another conversation', () => {
    const onSelect = vi.fn();
    renderList({ conversationId: 'c2', onSelectThread: onSelect });
    expect(screen.getByText('Conversation data mismatch')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Order #MTB-1/ })).not.toBeInTheDocument();
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('lists threads of several conversations when no conversationId is given', () => {
    render(<MitumbaThemeProvider><ConversationThreadList threads={[threads[0], { ...threads[1], conversationId: 'c2' }]} /></MitumbaThemeProvider>);
    expect(screen.queryByText('Conversation data mismatch')).not.toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('keeps subject, support, and private states distinct', () => {
    renderList();
    expect(screen.getByText('Listing · Sold')).toBeInTheDocument();
    expect(screen.getByText('Resolved · Archived · Muted')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Listing, Denim Jacket.*3 unread/ })).toBeInTheDocument();
  });

  it('renders loading, empty, error, and forbidden states', () => {
    const { rerender } = render(<MitumbaThemeProvider><ConversationThreadList conversationId="c1" threads={[]} state="loading" /></MitumbaThemeProvider>);
    expect(screen.getByRole('status', { name: 'Loading conversation threads' })).toBeInTheDocument();
    rerender(<MitumbaThemeProvider><ConversationThreadList conversationId="c1" threads={[]} /></MitumbaThemeProvider>);
    expect(screen.getByText('No threads yet')).toBeInTheDocument();
    rerender(<MitumbaThemeProvider><ConversationThreadList conversationId="c1" threads={[]} state="error" onRetry={() => {}} /></MitumbaThemeProvider>);
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
    rerender(<MitumbaThemeProvider><ConversationThreadList conversationId="c1" threads={[]} state="forbidden" /></MitumbaThemeProvider>);
    expect(screen.getByText('Threads unavailable')).toBeInTheDocument();
  });

  it('loads another cursor page', () => {
    const onLoad = vi.fn();
    renderList({ hasNextPage: true, onLoadNextPage: onLoad });
    fireEvent.click(screen.getByRole('button', { name: 'Load more' }));
    expect(onLoad).toHaveBeenCalledOnce();
  });

  it('restores focus after asynchronous thread cards arrive', () => {
    const { rerender } = render(<MitumbaThemeProvider><ConversationThreadList conversationId="c1" threads={[]} state="loading" restoreFocusThreadId="t-order" /></MitumbaThemeProvider>);
    rerender(<MitumbaThemeProvider><ConversationThreadList conversationId="c1" threads={threads} restoreFocusThreadId="t-order" /></MitumbaThemeProvider>);
    expect(screen.getByRole('button', { name: /Order #MTB-1/ })).toHaveFocus();
  });

  it('does not replay a consumed focus request during pagination', () => {
    const { rerender } = render(<MitumbaThemeProvider><ConversationThreadList conversationId="c1" threads={threads} restoreFocusThreadId="t-general" restoreFocusRequestKey={1} /></MitumbaThemeProvider>);
    const order = screen.getByRole('button', { name: /Order #MTB-1/ });
    order.focus();
    rerender(<MitumbaThemeProvider><ConversationThreadList conversationId="c1" threads={[...threads, { ...threads[0], id: 't-general-2' }]} restoreFocusThreadId="t-general" restoreFocusRequestKey={1} /></MitumbaThemeProvider>);
    expect(order).toHaveFocus();
  });

  it('has no axe violations', async () => {
    const { container } = renderList({ activeThreadId: 't-order', hasNextPage: true, onLoadNextPage: () => {} });
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ConversationThreadList photo-led rows', () => {
  const photoThreads: ConversationThreadCard[] = [
    { id: 'a', conversationId: 'c1', subject: { kind: 'listing', id: 'l1', title: 'Wrap dress' }, supportStatus: 'open', archived: false, pinned: false, muted: false, unreadCount: 2, lastActivityAt: '2:14 pm', counterpartInitial: 'A', counterpartName: 'Achieng O.', lastMessagePreview: 'Is it available?', photoUrl: 'https://example.test/a.jpg', stateChip: 'Needs you' },
    { id: 'b', conversationId: 'c1', subject: { kind: 'order', id: 'o1', shortId: 'MB-1', title: 'Jacket' }, supportStatus: 'open', archived: false, pinned: false, muted: false, unreadCount: 0, lastActivityAt: '11:42', lastActivityLabel: 'Mon', counterpartInitial: 'B', counterpartName: 'Brian K.', lastMessagePreview: 'Paid' },
    { id: 'c', conversationId: 'c1', subject: { kind: 'general' }, supportStatus: 'resolved', archived: false, pinned: false, muted: false, unreadCount: 0, lastActivityAt: 'Sep 12', counterpartName: 'Mercy W.', lastMessagePreview: 'Thanks', stateChip: 'Closed' },
  ];
  const render2 = (props: Partial<React.ComponentProps<typeof ConversationThreadList>> = {}) => renderList({ threads: photoThreads, contextActor: undefined, ...props });

  it('keeps the default look when no row look is set', () => {
    renderList();
    expect(screen.queryByText('Open now')).toBeNull();
    expect(screen.getByRole('button', { name: /General/ })).toBeInTheDocument();
  });

  it.each(['list', 'mini', 'history'] as const)('names each %s row by subject, person, state and unread count', (rowLook) => {
    render2({ rowLook });
    expect(screen.getByRole('button', { name: 'Listing, Wrap dress, Achieng O., Open, 2 unread' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Order MB-1, Jacket, Brian K., Open, No unread messages' })).toBeInTheDocument();
  });

  it('shows the formatted time, the preview, the initial and an unread count in the list look', () => {
    render2({ rowLook: 'list' });
    expect(screen.getByText('Mon')).toBeInTheDocument();
    expect(screen.getByText('Is it available?')).toBeInTheDocument();
    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('marks the selected row and selects by stable ID', () => {
    const onSelect = vi.fn();
    render2({ rowLook: 'list', activeThreadId: 'b', onSelectThread: onSelect });
    expect(screen.getByRole('button', { name: /Order MB-1/ }).closest('li')).toHaveAttribute('aria-current', 'true');
    fireEvent.click(screen.getByRole('button', { name: /Wrap dress/ }));
    expect(onSelect).toHaveBeenCalledWith('a');
  });

  it('shows the state chip in the mini look when nothing is unread', () => {
    render2({ rowLook: 'mini', threads: photoThreads.filter((t) => t.id !== 'a') });
    expect(screen.getByText('Closed')).toBeInTheDocument();
  });

  it('groups history rows under their section labels and says Open now on the current one', () => {
    render2({ rowLook: 'history', currentId: 'a', sections: [{ label: 'Open', threadIds: ['a', 'b'] }, { label: 'Earlier', threadIds: ['c'] }] });
    const groups = screen.getAllByRole('list').filter((l) => l.hasAttribute('aria-labelledby'));
    expect(groups.map((g) => g.getAttribute('aria-labelledby'))).toHaveLength(2);
    expect(screen.getByText('Open now')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Wrap dress.*Open now/ })).toBeInTheDocument();
    expect(screen.getByText('Earlier')).toBeInTheDocument();
  });

  it('reaches every row by keyboard', () => {
    render2({ rowLook: 'history' });
    screen.getAllByRole('button').forEach((b) => {
      b.focus();
      expect(b).toHaveFocus();
    });
  });

  it.each(['list', 'mini', 'history'] as const)('has no axe violations in the %s look', async (rowLook) => {
    const { container } = render2({ rowLook, sections: [{ label: 'Open', threadIds: ['a', 'b'] }, { label: 'Earlier', threadIds: ['c'] }] });
    expect(await axe(container)).toHaveNoViolations();
  });

  it('shows the buyer photo lazily, with the initial as a fallback when it fails', () => {
    const rows = [{ ...threads[1], counterpartInitial: 'A', counterpartName: 'Achieng', counterpartAvatarUrl: 'https://img.test/a.jpg' }];
    const { container } = renderList({ conversationId: undefined, threads: rows, rowLook: 'list', contextActor: undefined });
    const img = container.querySelector('[data-avatar] img') as HTMLImageElement;
    expect(img).toHaveAttribute('src', 'https://img.test/a.jpg');
    expect(img).toHaveAttribute('loading', 'lazy');
    fireEvent.error(img);
    expect(container.querySelector('[data-avatar="initial"]')).toHaveTextContent('A');
  });

  it('calls onPrefetchThread on hover and focus', () => {
    const onPrefetchThread = vi.fn();
    renderList({ onPrefetchThread });
    const rows = screen.getAllByRole('button');
    fireEvent.pointerEnter(rows[1]);
    fireEvent.focus(rows[2]);
    expect(onPrefetchThread).toHaveBeenNthCalledWith(1, 't-listing');
    expect(onPrefetchThread).toHaveBeenNthCalledWith(2, 't-order');
  });

  it('moves focus between rows with the arrow keys, Home and End', () => {
    renderList();
    const rows = screen.getAllByRole('button');
    rows[0].focus();
    fireEvent.keyDown(rows[0], { key: 'ArrowDown' });
    expect(rows[1]).toHaveFocus();
    fireEvent.keyDown(rows[1], { key: 'End' });
    expect(rows[2]).toHaveFocus();
    fireEvent.keyDown(rows[2], { key: 'ArrowUp' });
    expect(rows[1]).toHaveFocus();
    fireEvent.keyDown(rows[1], { key: 'Home' });
    expect(rows[0]).toHaveFocus();
  });
});

