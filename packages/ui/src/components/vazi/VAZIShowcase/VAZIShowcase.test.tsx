// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading -- test helpers pass props through */
import '@testing-library/jest-dom/vitest'
import React from 'react';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { axe, toHaveNoViolations } from 'jest-axe';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { MitumbaThemeProvider, mitumbaTheme } from '../../../theme';
import { MitumbaFormatProvider } from '../../../format';
import { VAZIShowcase } from './VAZIShowcase';
import type { VAZIShowcaseOutfit } from './VAZIShowcase.types';

expect.extend(toHaveNoViolations);

const HOST_FONT = '"Comic Sans MS", cursive';

afterEach(() => { cleanup(); });

const outfits: VAZIShowcaseOutfit[] = [
  { id: 'o1', modelMediaUrl: 'https://placehold.co/300x600', modelMediaType: 'image', modelAlt: 'Model 1', totalPrice: 4000, items: [{ id: 'i1', title: 'Jacket', price: 2000, imageUrl: 'https://placehold.co/50' }, { id: 'i2', title: 'Jeans', price: 2000, imageUrl: 'https://placehold.co/50' }] },
  { id: 'o2', modelMediaUrl: 'https://placehold.co/300x601', modelMediaType: 'image', modelAlt: 'Model 2', totalPrice: 3000, items: [{ id: 'i3', title: 'Top', price: 1000, imageUrl: 'https://placehold.co/50' }, { id: 'i4', title: 'Skirt', price: 2000, imageUrl: 'https://placehold.co/50' }] },
];

describe('VAZIShowcase', () => {
  it('renders outfit items for active outfit', () => {
    render(<MitumbaThemeProvider><VAZIShowcase outfits={outfits} /></MitumbaThemeProvider>);
    expect(screen.getAllByText('Jacket')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Jeans')[0]).toBeInTheDocument();
  });

  it('shows total price', () => {
    render(<MitumbaThemeProvider><VAZIShowcase outfits={outfits} /></MitumbaThemeProvider>);
    expect(screen.getAllByText('KES 4,000')[0]).toBeInTheDocument();
  });

  it('formats totals and item prices in the provider currency', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaFormatProvider money={{ currencyCode: 'UGX', locale: 'en-UG' }}>
          <VAZIShowcase outfits={outfits} />
        </MitumbaFormatProvider>
      </MitumbaThemeProvider>,
    );
    expect(screen.getAllByText('UGX 4,000')[0]).toBeInTheDocument();
    expect(screen.queryByText(/KES/)).not.toBeInTheDocument();
  });

  it('shows VAZI branding', () => {
    render(<MitumbaThemeProvider><VAZIShowcase outfits={outfits} /></MitumbaThemeProvider>);
    expect(screen.getAllByText('VAZI')[0]).toBeInTheDocument();
  });

  it('renders shop this look button', () => {
    render(<MitumbaThemeProvider><VAZIShowcase outfits={outfits} /></MitumbaThemeProvider>);
    expect(screen.getAllByRole('button', { name: /Shop this look/i })[0]).toBeInTheDocument();
  });

  it('renders look counter', () => {
    render(<MitumbaThemeProvider><VAZIShowcase outfits={outfits} /></MitumbaThemeProvider>);
    expect(screen.getAllByText(/1/)[0]).toBeInTheDocument();
  });

  it('exposes the feed as a labelled carousel region', () => {
    render(<MitumbaThemeProvider><VAZIShowcase outfits={outfits} /></MitumbaThemeProvider>);
    expect(screen.getByRole('region', { name: 'VAZI outfit showcase' })).toBeInTheDocument();
  });

  it('advances to the next look with ArrowDown', () => {
    const onIndexChange = vi.fn();
    render(<MitumbaThemeProvider><VAZIShowcase outfits={outfits} onIndexChange={onIndexChange} /></MitumbaThemeProvider>);
    fireEvent.keyDown(screen.getByRole('region', { name: 'VAZI outfit showcase' }), { key: 'ArrowDown' });
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });

  it('renders outfit items as labelled native buttons', () => {
    const onItemClick = vi.fn();
    render(<MitumbaThemeProvider><VAZIShowcase outfits={outfits} onItemClick={onItemClick} /></MitumbaThemeProvider>);
    const jacketButton = screen.getAllByRole('button', { name: 'View Jacket' })[0];
    fireEvent.click(jacketButton);
    expect(onItemClick).toHaveBeenCalledWith('i1');
  });

  it('toggles the mobile sheet via a native button that reports expanded state', () => {
    render(<MitumbaThemeProvider><VAZIShowcase outfits={outfits} /></MitumbaThemeProvider>);
    const toggle = screen.getByRole('button', { name: 'Expand outfit details' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Collapse outfit details' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('emits a primary title before subordinate section titles in both responsive branches', () => {
    render(<MitumbaThemeProvider><VAZIShowcase outfits={outfits} titleLevel={1} sectionTitleLevel={2} /></MitumbaThemeProvider>);
    expect(screen.getAllByRole('heading', { level: 1, name: /LOOK 01/ })).toHaveLength(2);
    const sectionTitles = screen.getAllByRole('heading', { level: 2, name: /This look/ });
    expect(sectionTitles).toHaveLength(2);
    sectionTitles.forEach((title) => expect(title.closest('button')).toBeNull());
  });

  it('keeps titles as non-headings when levels are omitted (backward compatible)', () => {
    render(<MitumbaThemeProvider><VAZIShowcase outfits={outfits} /></MitumbaThemeProvider>);
    expect(screen.queryByRole('heading', { name: /LOOK 01/ })).not.toBeInTheDocument();
  });

  it('inherits the host theme typography.fontFamily (no inline override)', () => {
    const hostTheme = createTheme(mitumbaTheme, { typography: { fontFamily: HOST_FONT } });
    render(
      <ThemeProvider theme={hostTheme}>
        <VAZIShowcase outfits={outfits} />
      </ThemeProvider>,
    );
    expect(screen.getByText(/LOOK 01/).style.fontFamily).toBe('');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <MitumbaThemeProvider><VAZIShowcase outfits={outfits} titleLevel={1} sectionTitleLevel={2} onItemClick={() => {}} onShopAll={() => {}} /></MitumbaThemeProvider>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  describe('tap-photo', () => {
    const look: VAZIShowcaseOutfit = {
      id: 'l', title: 'Weekend Casual', modelMediaUrl: 'https://placehold.co/600x800', modelMediaType: 'image', modelAlt: 'Model', totalPrice: 3000,
      items: [
        { id: 'i1', title: 'Jacket', price: 2000, imageUrl: 'https://placehold.co/50', hotspot: { x: 30, y: 40 }, shopName: 'Shop A' },
        { id: 'i2', title: 'Jeans', price: 1000, imageUrl: 'https://placehold.co/50', hotspot: { x: 60, y: 70 }, status: 'sold' },
        { id: 'i3', title: 'Cap', price: 500, imageUrl: 'https://placehold.co/50' },
      ],
    };
    const view = (props: Partial<React.ComponentProps<typeof VAZIShowcase>> = {}) => render(
      <MitumbaThemeProvider><VAZIShowcase outfits={[look]} interaction="tap-photo" {...props} /></MitumbaThemeProvider>,
    );

    it('places a named hotspot button by percent for each piece with a hotspot', () => {
      view();
      const spot = screen.getByRole('button', { name: 'Jacket, piece 1' });
      expect(spot).toHaveStyle({ left: '30%', top: '40%' });
      expect(screen.getByRole('button', { name: 'Jeans, piece 2' })).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: /Cap, piece/ })).toBeNull();
    });

    it('keeps every piece in the list, hotspot or not', () => {
      view();
      const list = screen.getByRole('list', { name: 'Pieces in this look' });
      expect(list.querySelectorAll('li')).toHaveLength(3);
    });

    it('reports the tapped hotspot and opens its card with Add, Swap and the shop', () => {
      const onActiveItem = vi.fn(); const onSwap = vi.fn(); const onAddItem = vi.fn();
      const { rerender } = view({ onActiveItem, onSwap, onAddItem });
      expect(screen.queryByRole('group', { name: 'Jacket card' })).toBeNull();
      fireEvent.click(screen.getByRole('button', { name: 'Jacket, piece 1' }));
      expect(onActiveItem).toHaveBeenCalledWith('i1');
      rerender(<MitumbaThemeProvider><VAZIShowcase outfits={[look]} interaction="tap-photo" activeItemId="i1" onActiveItem={onActiveItem} onSwap={onSwap} onAddItem={onAddItem} /></MitumbaThemeProvider>);
      expect(screen.getByRole('group', { name: 'Jacket card' })).toHaveTextContent('Shop A');
      fireEvent.click(screen.getByRole('button', { name: 'Add' }));
      fireEvent.click(screen.getByRole('button', { name: 'Swap' }));
      expect(onAddItem).toHaveBeenCalledWith('i1');
      expect(onSwap).toHaveBeenCalledWith('i1');
      fireEvent.click(screen.getByRole('button', { name: 'Close' }));
      expect(onActiveItem).toHaveBeenLastCalledWith(null);
    });

    it('does not let a sold piece be added', () => {
      const onAddItem = vi.fn();
      view({ activeItemId: 'i2', onAddItem });
      fireEvent.click(screen.getByRole('button', { name: 'Add' }));
      expect(onAddItem).not.toHaveBeenCalled();
      expect(screen.getByRole('button', { name: 'Add' })).toHaveAttribute('aria-disabled', 'true');
      expect(screen.getByRole('status')).toHaveTextContent('Sold');
    });

    it('adds the whole look and shows the total', () => {
      const onShopAll = vi.fn();
      view({ onShopAll });
      fireEvent.click(screen.getByRole('button', { name: 'Add complete look to cart' }));
      expect(onShopAll).toHaveBeenCalledWith('l');
      expect(screen.getByText('KES 3,000')).toBeInTheDocument();
    });

    it('shows a skeleton while loading', () => {
      render(<MitumbaThemeProvider><VAZIShowcase outfits={[]} interaction="tap-photo" loading /></MitumbaThemeProvider>);
      expect(screen.getByRole('region', { name: 'VAZI look' })).toHaveAttribute('aria-busy', 'true');
    });

    it('has no axe violations', async () => {
      const { container } = view({ activeItemId: 'i1' });
      expect(await axe(container)).toHaveNoViolations();
    }, 15_000);
  });
});
