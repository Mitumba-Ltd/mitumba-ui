/* eslint-disable react/jsx-props-no-spreading */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { axe, toHaveNoViolations } from 'jest-axe';
import { MitumbaThemeProvider } from '../../../theme';
import type { ThreadTimelineItem } from '../../../types/messaging-v2';
import { ChatThreadV2 } from './ChatThreadV2';
import { PersonChip } from '../PersonChip';
import { ThreadSubjectHeader } from '../ThreadSubjectHeader';
import * as ui from '../../../index';

expect.extend(toHaveNoViolations);
afterEach(cleanup);

const store = { kind: 'store' as const, id: 's1', displayName: 'Urban Thrift' };
const buyer = { kind: 'user' as const, id: 'u1', displayName: 'Amina' };
const msg = (n: number): ThreadTimelineItem => (n % 2
  ? { kind: 'message', message: { id: `m${n}`, threadId: 't1', author: buyer, direction: 'outgoing', body: `Message ${n}`, createdAt: '10:00', deliveryStatus: 'pending', clientMessageId: `c${n}` } }
  : { kind: 'message', message: { id: `m${n}`, threadId: 't1', author: store, direction: 'incoming', body: `Message ${n}`, createdAt: '10:00' } });
const timeline = [1, 2, 3, 4, 5].map(msg);
const required = { conversationId: 'c1', threadConversationId: 'c1', threadId: 't1', subject: { kind: 'listing' as const, id: 'l1', title: 'Jacket' }, actingAs: store, counterparty: buyer, timeline, draft: '', onDraftChange: () => {}, onSend: () => {} };
const view = (props: Partial<React.ComponentProps<typeof ChatThreadV2>> = {}) => render(
  <MitumbaThemeProvider>
    <ChatThreadV2 {...required} {...props} />
  </MitumbaThemeProvider>,
);

describe('ChatThreadV2 slots', () => {
  it('renders nothing extra when the slots are absent', () => {
    view();
    expect(screen.getAllByRole('button').map((b) => b.getAttribute('aria-label'))).toEqual(['Send message']);
    expect(screen.getByRole('log', { name: 'Thread messages' })).toBeInTheDocument();
  });

  it('draws composerStart before the attach button in focus order', () => {
    view({ onAttach: () => {}, composerStart: <button type="button">Replies</button> });
    const names = screen.getAllByRole('button').map((b) => b.getAttribute('aria-label') ?? b.textContent);
    expect(names.indexOf('Replies')).toBeLessThan(names.indexOf('Attach file'));
  });

  it('draws headerActions in the header', () => {
    view({ headerActions: <button type="button">Call</button> });
    expect(screen.getByRole('group', { name: 'Thread header' })).toContainElement(screen.getByRole('button', { name: 'Call' }));
  });

  it('hides the composer and keeps the last previewCount items when read-only', () => {
    view({ readOnly: true, previewCount: 2 });
    expect(screen.queryByLabelText('Message input')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Send message' })).toBeNull();
    expect(screen.getByRole('region', { name: 'Preview' })).toBeInTheDocument();
    expect(screen.queryByText('Message 3')).toBeNull();
    expect(screen.getByText('Message 4')).toBeInTheDocument();
    expect(screen.getByText('Message 5')).toBeInTheDocument();
    expect(screen.queryByRole('log')).toBeNull();
  });

  it('shows the last three items by default when read-only', () => {
    view({ readOnly: true });
    expect(screen.queryByText('Message 2')).toBeNull();
    expect(screen.getByText('Message 3')).toBeInTheDocument();
  });

  it('lets the caller focus the composer after filling the draft', () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    view({ composerRef: ref, draft: 'Hello there' });
    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
    ref.current?.focus();
    ref.current?.setSelectionRange(ref.current.value.length, ref.current.value.length);
    expect(ref.current).toHaveFocus();
  });

  it('draws the console look: laptop header with name and status, phone header with the subject', () => {
    const first = view({ look: 'console', counterpartyStatus: 'Online now', counterpartyOnline: true });
    expect(screen.getByRole('heading', { name: 'Amina' })).toBeInTheDocument();
    expect(screen.getByText('Online now')).toBeInTheDocument();
    first.unmount();
    view({ look: 'console', density: 'phone' });
    expect(screen.getByRole('heading', { name: 'Jacket' })).toBeInTheDocument();
  });

  it('has no axe violations in the default, console and read-only forms', async () => {
    const a = view({ look: 'console', headerActions: <button type="button" aria-label="Call">c</button>, composerStart: <button type="button">Replies</button> });
    expect(await axe(a.container)).toHaveNoViolations();
    a.unmount();
    const b = view({ readOnly: true });
    expect(await axe(b.container)).toHaveNoViolations();
  });
});

describe('PersonChip', () => {
  it('is a dialog button named About <name> that reports expanded', () => {
    let clicks = 0;
    const { rerender } = render(<MitumbaThemeProvider><PersonChip name="Achieng O." initials="A" onClick={() => { clicks += 1; }} /></MitumbaThemeProvider>);
    const button = screen.getByRole('button', { name: 'About Achieng O.' });
    expect(button).toHaveAttribute('aria-haspopup', 'dialog');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(button);
    expect(clicks).toBe(1);
    rerender(<MitumbaThemeProvider><PersonChip name="Achieng O." initials="A" expanded onClick={() => {}} /></MitumbaThemeProvider>);
    expect(screen.getByRole('button', { name: 'About Achieng O.' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('is exported from the package entry', () => {
    expect(ui.PersonChip).toBe(PersonChip);
  });
});

describe('ThreadSubjectHeader card look', () => {
  const subject = { kind: 'order' as const, id: 'o1', shortId: 'MB-1', title: 'Jacket' };
  it('draws the pill action as a link when there is a destination', () => {
    render(<MitumbaThemeProvider><ThreadSubjectHeader subject={subject} look="card" href="/orders/o1" actionLabel="View order" /></MitumbaThemeProvider>);
    expect(screen.getByRole('link', { name: 'View order' })).toHaveAttribute('href', '/orders/o1');
    expect(screen.getByText('Order MB-1')).toBeInTheDocument();
  });
  it('draws no action without a destination and keeps the plain look by default', () => {
    const { container } = render(<MitumbaThemeProvider><ThreadSubjectHeader subject={subject} look="card" /></MitumbaThemeProvider>);
    expect(screen.queryByRole('link')).toBeNull();
    cleanup();
    render(<MitumbaThemeProvider><ThreadSubjectHeader subject={subject} href="/orders/o1" actionLabel="Open" /></MitumbaThemeProvider>);
    expect(screen.getByRole('link', { name: 'Open' })).toBeInTheDocument();
    expect(container).toBeDefined();
  });
  it('has no axe violations', async () => {
    const { container } = render(<MitumbaThemeProvider><ThreadSubjectHeader subject={subject} look="card" href="/orders/o1" actionLabel="View order" /></MitumbaThemeProvider>);
    expect(await axe(container)).toHaveNoViolations();
  });
});
