/* eslint-disable react/jsx-props-no-spreading */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { axe, toHaveNoViolations } from 'jest-axe';
import { MitumbaThemeProvider } from '../../../theme';
import * as ui from '../../../index';
import { QuoteCard, QuoteColumns } from './QuoteCard';
import type { QuoteCardProps } from './QuoteCard.types';

expect.extend(toHaveNoViolations);
afterEach(cleanup);

const base: QuoteCardProps = {
  validity: { text: 'Valid for 18 h' },
  seller: { name: 'Riverside Bale House', verified: true, meta: '4.8 · 230 orders' },
  price: '18,000',
  unit: 'a bale',
  total: 'Total for 2: 36,000',
  facts: [{ label: 'Bale', value: 'Grade A' }],
  note: 'Can hold until Friday.',
  onAccept: () => {},
  onMessage: () => {},
};
// eslint-disable-next-line react/jsx-props-no-spreading
const view = (props: Partial<QuoteCardProps> = {}) => render(<MitumbaThemeProvider><QuoteCard {...base} {...props} /></MitumbaThemeProvider>);

describe('QuoteCard', () => {
  it('is an article named by the seller and the price, with every part drawn', () => {
    view({ tags: <span>Cheapest</span> });
    const article = screen.getByRole('article', { name: 'Riverside Bale House, 18,000 a bale' });
    ['Cheapest', 'Valid for 18 h', '4.8 · 230 orders', 'Total for 2: 36,000', 'Grade A', 'Can hold until Friday.'].forEach((t) => expect(within(article).getByText(t)).toBeInTheDocument());
    expect(within(article).getByRole('img', { name: 'Verified' })).toBeInTheDocument();
  });

  it('names Accept after the seller and calls back; Message calls back', () => {
    const onAccept = vi.fn();
    const onMessage = vi.fn();
    view({ onAccept, onMessage });
    fireEvent.click(screen.getByRole('button', { name: 'Accept Riverside Bale House’s quote' }));
    fireEvent.click(screen.getByRole('button', { name: 'Message' }));
    expect(onAccept).toHaveBeenCalledTimes(1);
    expect(onMessage).toHaveBeenCalledTimes(1);
  });

  it('leaves out the Message link, the note and the badge when absent', () => {
    view({ onMessage: undefined, note: undefined, seller: { name: 'X' } });
    expect(screen.queryByRole('button', { name: 'Message' })).toBeNull();
    expect(screen.queryByText('Can hold until Friday.')).toBeNull();
    expect(screen.queryByRole('img', { name: 'Verified' })).toBeNull();
  });

  it('is busy while accepting and ignores a second press', () => {
    const onAccept = vi.fn();
    view({ accepting: true, onAccept });
    const accept = screen.getByRole('button', { name: /Accept/ });
    expect(accept).toHaveAttribute('aria-busy', 'true');
    fireEvent.click(accept);
    expect(onAccept).not.toHaveBeenCalled();
  });

  it('disables Accept for the other cards', () => {
    const onAccept = vi.fn();
    view({ acceptDisabled: true, onAccept });
    const accept = screen.getByRole('button', { name: /Accept/ });
    expect(accept).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(accept);
    expect(onAccept).not.toHaveBeenCalled();
  });

  it('draws the highlight as a 2 px green border and urgent validity in warning text', () => {
    const { rerender } = view({ highlight: true, validity: { text: 'Valid for 6 h', urgent: true } });
    expect(screen.getByRole('article')).toHaveStyle({ borderWidth: '2px' });
    expect(screen.getByText('Valid for 6 h')).toHaveStyle({ color: 'rgb(160, 74, 6)' });
    rerender(<MitumbaThemeProvider><QuoteCard {...base} /></MitumbaThemeProvider>);
    expect(screen.getByRole('article')).toHaveStyle({ borderWidth: '1px' });
  });

  it('groups cards in three columns and has no axe violations', async () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <QuoteColumns label="Quotes">
          <QuoteCard {...base} highlight primary />
          <QuoteCard {...base} seller={{ name: 'Gikomba Traders' }} />
          <QuoteCard {...base} seller={{ name: 'Eastlands' }} accepting />
        </QuoteColumns>
      </MitumbaThemeProvider>,
    );
    expect(screen.getByRole('group', { name: 'Quotes' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
    expect(ui.QuoteCard).toBe(QuoteCard);
    expect(ui.QuoteColumns).toBe(QuoteColumns);
  });
});

describe('QuoteCard bubble and QuoteColumns table', () => {
  it('bubble: price, summary, Accept and Ask', () => {
    const onAccept = vi.fn(); const onMessage = vi.fn()
    render(<MitumbaThemeProvider><QuoteCard look="bubble" validity={{ text: 'Quote · valid 5 days' }} seller={{ name: 'Kisumu' }} price="88,000" unit="a bale" summary="20 bales" onAccept={onAccept} onMessage={onMessage} labels={{ message: 'Ask' }} /></MitumbaThemeProvider>)
    expect(screen.getByText('20 bales')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Accept Kisumu/ })); expect(onAccept).toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Ask' })); expect(onMessage).toHaveBeenCalled()
  })
  it('table: a column per seller, a row per fact', async () => {
    const { container } = render(<MitumbaThemeProvider><QuoteColumns label="Quotes" look="table" table={{ rowLabels: ['A bale', 'Total'], columns: [{ id: 'a', initial: 'A', name: 'Ann', cells: ['1', '2'], actions: <button type="button">Choose</button> }, { id: 'b', initial: 'B', name: 'Ben', cells: ['3', '4'] }] }} /></MitumbaThemeProvider>)
    expect(screen.getByRole('table', { name: 'Quotes' })).toBeInTheDocument()
    expect(screen.getByRole('rowheader', { name: 'Total' })).toBeInTheDocument()
    expect(screen.getAllByRole('columnheader')).toHaveLength(2)
    expect(screen.getByText('4')).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })
})
