// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { axe, toHaveNoViolations } from 'jest-axe';
import { MitumbaThemeProvider } from '../../../theme';
import * as ui from '../../../index';
import { SentenceField } from './SentenceField';
import type { SentencePart } from './SentenceField.types';

expect.extend(toHaveNoViolations);
afterEach(cleanup);

const make = (over: { qtyDisplay?: string; qtyError?: string; onPick?: () => void } = {}): SentencePart[] => [
  { kind: 'text', text: 'I need ' },
  { kind: 'blank', id: 'qty', label: 'How many', display: over.qtyDisplay ?? '1 bale', error: over.qtyError, renderPicker: (close) => <button type="button" onClick={() => { over.onPick?.(); close(); }}>Pick two</button> },
  { kind: 'text', text: ' of ' },
  { kind: 'blank', id: 'grade', label: 'Which grade', display: 'Grade A', renderPicker: () => <div>grades</div> },
  { kind: 'text', text: '.' },
];
const view = (parts: SentencePart[], size?: 'laptop' | 'phone') => render(<MitumbaThemeProvider><SentenceField parts={parts} label="Your request" size={size} /></MitumbaThemeProvider>);

describe('SentenceField', () => {
  it('is a fieldset named by its legend, with the text between the blanks as plain text', () => {
    view(make());
    const set = screen.getByRole('group', { name: 'Your request' });
    expect(set.tagName).toBe('FIELDSET');
    expect(set).toHaveTextContent('I need');
    expect(set).toHaveTextContent('of');
  });

  it('names each blank by label and value, with aria-haspopup and aria-expanded', () => {
    view(make());
    const pill = screen.getByRole('button', { name: 'How many: 1 bale' });
    expect(pill).toHaveAttribute('aria-haspopup', 'dialog');
    expect(pill).toHaveAttribute('aria-expanded', 'false');
  });

  it('shows the label when the value is empty', () => {
    view(make({ qtyDisplay: '' }));
    expect(screen.getByRole('button', { name: 'How many' })).toHaveTextContent('How many');
  });

  it('opens the picker on click, and choosing calls the handler and closes', async () => {
    const onPick = vi.fn();
    view(make({ onPick }));
    const pill = screen.getByRole('button', { name: 'How many: 1 bale' });
    fireEvent.click(pill);
    expect(pill).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Pick two' }));
    expect(onPick).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Pick two' })).toBeNull());
  });

  it('closes on Escape and returns focus to the pill', async () => {
    view(make());
    const pill = screen.getByRole('button', { name: 'How many: 1 bale' });
    pill.focus();
    fireEvent.click(pill);
    fireEvent.keyDown(screen.getByRole('dialog', { name: 'How many' }), { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await waitFor(() => expect(pill).toHaveFocus());
  });

  it('moves between the blanks in reading order', () => {
    view(make());
    const pills = screen.getAllByRole('button');
    expect(pills.map((p) => p.getAttribute('aria-label'))).toEqual(['How many: 1 bale', 'Which grade: Grade A']);
    pills.forEach((p) => { p.focus(); expect(p).toHaveFocus(); });
  });

  it('shows an error under the sentence and ties it to the pill', () => {
    view(make({ qtyError: 'Choose how many bales.' }));
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Choose how many bales.');
    expect(screen.getByRole('button', { name: 'How many: 1 bale' })).toHaveAttribute('aria-describedby', alert.id);
    expect(screen.getByRole('button', { name: 'How many: 1 bale' })).toHaveAttribute('aria-invalid', 'true');
  });

  it('draws the phone size at 20 px', () => {
    const { container } = view(make(), 'phone');
    expect(within(container).getByText(/I need/).closest('div')).toHaveStyle({ fontSize: '20px' });
  });

  it('has no axe violations and is exported from the package entry', async () => {
    const { container } = view(make({ qtyError: 'Choose how many bales.' }));
    expect(await axe(container)).toHaveNoViolations();
    expect(ui.SentenceField).toBe(SentenceField);
  });

  it('tint look: a blank is a tinted word with no chevron that still opens its picker', () => {
    const { container } = render(<MitumbaThemeProvider><SentenceField label="Request" parts={make()} appearance="tint" /></MitumbaThemeProvider>);
    const blank = screen.getByRole('button', { name: 'How many: 1 bale' });
    expect(blank.textContent).toBe('1 bale');
    expect(container.textContent).not.toContain('expand_more');
    expect(getComputedStyle(blank).fontWeight).toBe('800');
    fireEvent.click(blank);
    expect(screen.getByRole('button', { name: 'Pick two' })).toBeInTheDocument();
  });
});
