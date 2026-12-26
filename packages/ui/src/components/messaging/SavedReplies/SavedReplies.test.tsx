// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { axe, toHaveNoViolations } from 'jest-axe';
import { MitumbaThemeProvider } from '../../../theme';
import * as ui from '../../../index';
import { Kbd, SavedReplyManager, SavedReplyPicker } from './index';
import type { SavedReply, SavedReplyManagerProps, SavedReplyPickerProps } from './SavedReplies.types';

expect.extend(toHaveNoViolations);
afterEach(cleanup);

const replies: SavedReply[] = [
  { id: 'a', name: 'Still available', body: 'Hi {first name}, yes it is still available.', uses: 42 },
  { id: 'b', name: 'Shipping', body: 'We ship within 2 days. Track it at {store link}.', uses: 7 },
  { id: 'c', name: 'Size help', body: 'The {piece} is a UK 12.', uses: 3 },
  { id: 'd', name: 'Thanks', body: 'Thank you {first name}!', uses: 1 },
  { id: 'e', name: 'Returns', body: 'Returns are accepted for 7 days.', uses: 0 },
];
const fillIn = (body: string) => body.replace('{first name}', 'Achieng').replace('{store link}', 'mitumba.shop/cs').replace('{piece}', 'dress');

const wrap = (node: React.ReactNode) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>);
const picker = (props: Partial<SavedReplyPickerProps> = {}) => wrap(<SavedReplyPicker replies={replies} fill={fillIn} onChoose={() => {}} {...props} />);
const openPicker = () => fireEvent.click(screen.getByRole('button', { name: 'Replies' }));

describe('Kbd', () => {
  it('draws a key cap', () => {
    wrap(<Kbd>Alt 1</Kbd>);
    expect(screen.getByText('Alt 1').tagName).toBe('KBD');
  });
});

describe('SavedReplyPicker', () => {
  it('has a button with aria-haspopup listbox and aria-expanded', () => {
    picker();
    const button = screen.getByRole('button', { name: 'Replies' });
    expect(button).toHaveAttribute('aria-haspopup', 'listbox');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
  });

  it('lists the replies already filled in, with Alt 1 to Alt 4 on the first four', () => {
    picker();
    openPicker();
    const list = screen.getByRole('listbox');
    expect(within(list).getAllByRole('option')).toHaveLength(5);
    expect(within(list).getByText('Hi Achieng, yes it is still available.')).toBeInTheDocument();
    expect(screen.getByText('Alt 1')).toBeInTheDocument();
    expect(screen.getByText('Alt 4')).toBeInTheDocument();
    expect(screen.queryByText('Alt 5')).toBeNull();
    expect(within(list).getAllByRole('option')[0]).toHaveAttribute('aria-keyshortcuts', 'Alt+1');
  });

  it('filters while typing and says when nothing matches', () => {
    picker();
    openPicker();
    const search = screen.getByRole('combobox', { name: 'Search replies' });
    fireEvent.change(search, { target: { value: 'ship' } });
    expect(screen.getAllByRole('option')).toHaveLength(1);
    fireEvent.change(search, { target: { value: 'zzz' } });
    expect(screen.getByText('No reply matches “zzz”')).toBeInTheDocument();
  });

  it('moves with the arrows and chooses with Enter: it fills and never sends', () => {
    const onChoose = vi.fn();
    picker({ onChoose });
    openPicker();
    const search = screen.getByRole('combobox');
    fireEvent.keyDown(search, { key: 'ArrowDown' });
    expect(search).toHaveAttribute('aria-activedescendant', expect.stringContaining('-b'));
    fireEvent.keyDown(search, { key: 'Enter' });
    expect(onChoose).toHaveBeenCalledWith('We ship within 2 days. Track it at mitumba.shop/cs.', replies[1]);
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('chooses on click', () => {
    const onChoose = vi.fn();
    picker({ onChoose });
    openPicker();
    fireEvent.click(screen.getByRole('option', { name: /Size help/ }));
    expect(onChoose).toHaveBeenCalledWith('The dress is a UK 12.', replies[2]);
  });

  it('chooses with Alt+2 from the open picker', () => {
    const onChoose = vi.fn();
    picker({ onChoose });
    openPicker();
    fireEvent.keyDown(screen.getByRole('combobox'), { code: 'Digit2', altKey: true });
    expect(onChoose).toHaveBeenCalledWith(expect.stringContaining('We ship'), replies[1]);
  });

  it('chooses with Alt+1 from the reply box while the picker is closed, and ignores other places', () => {
    const onChoose = vi.fn();
    wrap(
      <div>
        <textarea aria-label="Reply box" />
        <button type="button">Elsewhere</button>
        <SavedReplyPicker replies={replies} fill={fillIn} onChoose={onChoose} shortcutModifier="alt" />
      </div>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'Elsewhere' }), { code: 'Digit1', altKey: true });
    expect(onChoose).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByLabelText('Reply box'), { code: 'Digit1', altKey: true });
    expect(onChoose).toHaveBeenCalledWith('Hi Achieng, yes it is still available.', replies[0]);
  });

  it('uses Ctrl+1 on macOS and shows it on the key cap', () => {
    const onChoose = vi.fn();
    wrap(
      <div>
        <textarea aria-label="Reply box" />
        <SavedReplyPicker replies={replies} fill={fillIn} onChoose={onChoose} shortcutModifier="ctrl" />
      </div>,
    );
    fireEvent.keyDown(screen.getByLabelText('Reply box'), { code: 'Digit1', altKey: true });
    expect(onChoose).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByLabelText('Reply box'), { code: 'Digit1', ctrlKey: true });
    expect(onChoose).toHaveBeenCalledTimes(1);
    openPicker();
    expect(screen.getByText('Ctrl 1')).toBeInTheDocument();
  });

  it('turns the shortcuts off', () => {
    const onChoose = vi.fn();
    wrap(
      <div>
        <textarea aria-label="Reply box" />
        <SavedReplyPicker replies={replies} fill={fillIn} onChoose={onChoose} shortcuts={false} shortcutModifier="alt" />
      </div>,
    );
    fireEvent.keyDown(screen.getByLabelText('Reply box'), { code: 'Digit1', altKey: true });
    expect(onChoose).not.toHaveBeenCalled();
    openPicker();
    expect(screen.queryByText('Alt 1')).toBeNull();
  });

  it('closes on Escape and returns focus to the button', async () => {
    picker();
    const button = screen.getByRole('button', { name: 'Replies' });
    button.focus();
    openPicker();
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
    await waitFor(() => expect(button).toHaveFocus());
  });

  it('shows the empty line, Manage, and loading rows', () => {
    const onManage = vi.fn();
    const first = picker({ replies: [], onManage });
    openPicker();
    expect(screen.getByText('You have no saved replies yet.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Manage' }));
    expect(onManage).toHaveBeenCalledTimes(1);
    first.unmount();
    picker({ loading: true });
    openPicker();
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument();
  });

  it('draws a sheet with a title and no key caps on a phone', () => {
    picker({ presentation: 'sheet' });
    openPicker();
    expect(screen.getByRole('dialog', { name: 'Saved replies' })).toBeInTheDocument();
    expect(screen.queryByText('Alt 1')).toBeNull();
  });

  it('focuses the reply box after choosing when given', () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    wrap(
      <div>
        <textarea ref={ref} aria-label="Reply box" />
        <SavedReplyPicker replies={replies} fill={fillIn} onChoose={() => {}} composerRef={ref} />
      </div>,
    );
    openPicker();
    fireEvent.click(screen.getAllByRole('option')[0]);
    expect(ref.current).toHaveFocus();
  });

  it('has no axe violations open as a popover or a sheet', async () => {
    const a = picker({ onManage: () => {} });
    openPicker();
    expect(await axe(screen.getByRole('combobox').closest('.MuiPaper-root') as HTMLElement)).toHaveNoViolations();
    a.unmount();
    picker({ presentation: 'sheet' });
    openPicker();
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations();
  });
});

describe('SavedReplyManager', () => {
  const placeholders = [{ token: '{first name}', label: 'first name' }, { token: '{store link}', label: 'store link' }];
  const manager = (props: Partial<SavedReplyManagerProps> = {}) => wrap(
    <SavedReplyManager
      replies={replies}
      selectedId="a"
      onSelect={() => {}}
      onReorder={() => {}}
      onNew={() => {}}
      onSave={() => {}}
      placeholders={placeholders}
      preview={fillIn}
      previewLabel="Preview for Achieng"
      {...props}
    />,
  );

  it('lists the replies with their use counts and selects one', () => {
    const onSelect = vi.fn();
    manager({ onSelect });
    const list = screen.getByRole('listbox', { name: 'Saved replies' });
    expect(within(list).getAllByRole('option')).toHaveLength(5);
    expect(within(list).getByText('42×')).toBeInTheDocument();
    expect(within(list).getAllByRole('option')[0]).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(within(list).getByText('Shipping'));
    expect(onSelect).toHaveBeenCalledWith('b');
  });

  it('shows the selected reply in the editor and a preview with the placeholders filled', () => {
    manager();
    expect(screen.getByLabelText('Message')).toHaveValue('Hi {first name}, yes it is still available.');
    expect(screen.getByText('Preview for Achieng')).toBeInTheDocument();
    expect(screen.getByText('Hi Achieng, yes it is still available.', { selector: 'div' })).toBeInTheDocument();
  });

  it('reorders by keyboard with Alt+Down and Alt+Up, once per move, and announces it', () => {
    const onReorder = vi.fn();
    manager({ onReorder });
    const rows = screen.getAllByRole('option');
    rows[0].focus();
    fireEvent.keyDown(rows[0], { key: 'ArrowDown', altKey: true });
    expect(onReorder).toHaveBeenCalledTimes(1);
    expect(onReorder).toHaveBeenCalledWith(['b', 'a', 'c', 'd', 'e']);
    expect(screen.getByText('Moved to position 2')).toBeInTheDocument();
    fireEvent.keyDown(rows[0], { key: 'ArrowUp', altKey: true });
    expect(onReorder).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(rows[3], { key: 'ArrowUp', altKey: true });
    expect(onReorder).toHaveBeenLastCalledWith(['a', 'b', 'd', 'c', 'e']);
  });

  it('moves focus between rows with the plain arrows', () => {
    manager();
    const rows = screen.getAllByRole('option');
    rows[0].focus();
    fireEvent.keyDown(rows[0], { key: 'ArrowDown' });
    expect(rows[1]).toHaveFocus();
  });

  it('inserts a placeholder at the caret and keeps the message as plain text with the token', () => {
    const onSave = vi.fn();
    manager({ onSave, selectedId: undefined });
    const area = screen.getByLabelText('Message') as HTMLTextAreaElement;
    fireEvent.change(area, { target: { value: 'Hi , welcome.' } });
    area.setSelectionRange(3, 3);
    fireEvent.click(screen.getByRole('button', { name: 'first name' }));
    expect(area).toHaveValue('Hi {first name}, welcome.');
    expect(area.selectionStart).toBe('Hi {first name}'.length);
    fireEvent.change(screen.getByRole('textbox', { name: 'Name' }), { target: { value: 'Welcome' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSave).toHaveBeenCalledWith({ id: undefined, name: 'Welcome', body: 'Hi {first name}, welcome.' });
  });

  it('draws the placeholders in the message as highlighted text', () => {
    const { container } = manager();
    expect(container.querySelector('mark[data-placeholder="{first name}"]')).not.toBeNull();
  });

  it('disables Save until there is a name and a message, and past the limits', () => {
    manager({ selectedId: undefined, limits: { name: 5, body: 10, count: 50 } });
    const save = screen.getByRole('button', { name: 'Save' });
    expect(save).toHaveAttribute('aria-disabled', 'true');
    fireEvent.change(screen.getByRole('textbox', { name: 'Name' }), { target: { value: 'Too long name' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'ok' } });
    expect(save).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByText('2/10')).toBeInTheDocument();
  });

  it('disables New saved reply at the limit and says why', () => {
    manager({ limits: { name: 40, body: 1000, count: 5 } });
    expect(screen.getByRole('button', { name: 'New saved reply' })).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByText('You have reached the limit of 5 saved replies.')).toBeInTheDocument();
  });

  it('calls onNew and onDelete', () => {
    const onNew = vi.fn();
    const onDelete = vi.fn();
    manager({ onNew, onDelete });
    fireEvent.click(screen.getByRole('button', { name: 'New saved reply' }));
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onNew).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledWith('a');
  });

  it('shows an error as an alert', () => {
    manager({ error: 'Could not save.' });
    expect(screen.getByRole('alert')).toHaveTextContent('Could not save.');
  });

  it('has no axe violations', async () => {
    const { container } = manager({ onDelete: () => {}, error: 'Could not save.' });
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('package entry', () => {
  it('exports the saved reply components', () => {
    expect(ui.SavedReplyPicker).toBe(SavedReplyPicker);
    expect(ui.SavedReplyManager).toBe(SavedReplyManager);
    expect(ui.Kbd).toBe(Kbd);
  });
});
