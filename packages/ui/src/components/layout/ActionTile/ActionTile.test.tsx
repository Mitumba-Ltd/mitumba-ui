/* eslint-disable react/jsx-no-bind */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { axe, toHaveNoViolations } from 'jest-axe';
import { MitumbaThemeProvider } from '../../../theme';
import * as ui from '../../../index';
import { ActionTile, ActionTileGroup } from './ActionTile';

expect.extend(toHaveNoViolations);
afterEach(cleanup);
const wrap = (node: React.ReactNode) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>);

describe('ActionTile', () => {
  it('is a button named by its label, and calls onClick', () => {
    const onClick = vi.fn();
    wrap(<ActionTile icon="add" label="List an item" onClick={onClick} />);
    fireEvent.click(screen.getByRole('button', { name: 'List an item' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('is a link with an href', () => {
    wrap(<ActionTile icon="add" label="View your shop" href="/shop" />);
    expect(screen.getByRole('link', { name: 'View your shop' })).toHaveAttribute('href', '/shop');
  });

  it('uses the host link renderer', () => {
    function Link({ href, children }: { href: string; children?: React.ReactNode }) { return <a href={href} data-host="yes">{children}</a>; }
    wrap(<ActionTile icon="add" label="Go" href="/go" linkComponent={Link} />);
    expect(screen.getByRole('link', { name: 'Go' })).toHaveAttribute('data-host', 'yes');
  });

  it('fills the main tile with greenDark', () => {
    wrap(<ActionTile icon="add" label="Main" main onClick={() => {}} />);
    expect(screen.getByRole('button', { name: 'Main' })).toHaveStyle({ backgroundColor: 'rgb(44, 122, 62)' });
  });

  it('is reachable by keyboard', () => {
    wrap(<ActionTile icon="add" label="Tab here" onClick={() => {}} />);
    const b = screen.getByRole('button', { name: 'Tab here' });
    b.focus();
    expect(b).toHaveFocus();
  });
});

describe('ActionTileGroup', () => {
  it('is a named list with one item per tile', () => {
    wrap(
      <ActionTileGroup label="Next steps">
        <ActionTile icon="a" label="One" onClick={() => {}} />
        <ActionTile icon="b" label="Two" href="/two" />
        <ActionTile icon="c" label="Three" onClick={() => {}} />
      </ActionTileGroup>,
    );
    const list = screen.getByRole('list', { name: 'Next steps' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(3);
  });

  it('has no axe violations and is exported from the package entry', async () => {
    const { container } = wrap(
      <ActionTileGroup label="Next steps">
        <ActionTile main icon="a" label="One" onClick={() => {}} />
        <ActionTile icon="b" label="Two" href="/two" />
      </ActionTileGroup>,
    );
    expect(await axe(container)).toHaveNoViolations();
    expect(ui.ActionTile).toBe(ActionTile);
    expect(ui.ActionTileGroup).toBe(ActionTileGroup);
  });
});
