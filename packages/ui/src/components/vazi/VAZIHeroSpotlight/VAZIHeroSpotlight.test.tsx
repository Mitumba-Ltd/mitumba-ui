// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { axe, toHaveNoViolations } from 'jest-axe';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { MitumbaThemeProvider, mitumbaTheme } from '../../../theme';
import { MitumbaFormatProvider } from '../../../format';
import { VAZIHeroSpotlight } from './VAZIHeroSpotlight';
import type { VAZIHeroOutfit } from './VAZIHeroSpotlight.types';

expect.extend(toHaveNoViolations);

const HOST_FONT = '"Comic Sans MS", cursive';

afterEach(() => { cleanup(); });

const outfits: VAZIHeroOutfit[] = [
  { id: 'o1', modelMediaUrl: 'https://placehold.co/200x400', modelMediaType: 'image', modelAlt: 'Model 1', name: 'Test Look', totalPrice: 3000, items: [{ id: 'i1', title: 'Jacket', price: 2000, imageUrl: 'https://placehold.co/50' }, { id: 'i2', title: 'Jeans', price: 1000, imageUrl: 'https://placehold.co/50' }] },
  { id: 'o2', modelMediaUrl: 'https://placehold.co/200x401', modelMediaType: 'image', modelAlt: 'Model 2', name: 'Second Look', totalPrice: 4000, items: [{ id: 'i3', title: 'Blazer', price: 2500, imageUrl: 'https://placehold.co/50' }] },
];

describe('VAZIHeroSpotlight', () => {
  it('renders VAZI header', () => {
    render(<MitumbaThemeProvider><VAZIHeroSpotlight outfits={outfits} /></MitumbaThemeProvider>);
    expect(screen.getByText('VAZI Featured')).toBeInTheDocument();
  });

  it('renders model images', () => {
    render(<MitumbaThemeProvider><VAZIHeroSpotlight outfits={outfits} /></MitumbaThemeProvider>);
    expect(screen.getByAltText('Model 1')).toBeInTheDocument();
    expect(screen.getByAltText('Model 2')).toBeInTheDocument();
  });

  it('shows popover with outfit name when model clicked', () => {
    render(<MitumbaThemeProvider><VAZIHeroSpotlight outfits={outfits} /></MitumbaThemeProvider>);
    fireEvent.click(screen.getByAltText('Model 1'));
    expect(screen.getByText('Test Look')).toBeInTheDocument();
    expect(screen.getByText('KES 3,000')).toBeInTheDocument();
  });

  it('formats the popover total in the provider currency', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaFormatProvider money={{ currencyCode: 'UGX', locale: 'en-UG' }}>
          <VAZIHeroSpotlight outfits={outfits} />
        </MitumbaFormatProvider>
      </MitumbaThemeProvider>,
    );
    fireEvent.click(screen.getByAltText('Model 1'));
    expect(screen.getByText('UGX 3,000')).toBeInTheDocument();
    expect(screen.queryByText(/KES/)).not.toBeInTheDocument();
  });

  it('calls onShopLook when Shop is clicked in popover', () => {
    const onShopLook = vi.fn();
    render(<MitumbaThemeProvider><VAZIHeroSpotlight outfits={outfits} onShopLook={onShopLook} /></MitumbaThemeProvider>);
    fireEvent.click(screen.getByAltText('Model 1'));
    fireEvent.click(screen.getByRole('button', { name: /Shop/i }));
    expect(onShopLook).toHaveBeenCalledWith('o1');
  });

  it('renders See all as a native button that fires onSeeAll', () => {
    const onSeeAll = vi.fn();
    render(<MitumbaThemeProvider><VAZIHeroSpotlight outfits={outfits} onSeeAll={onSeeAll} /></MitumbaThemeProvider>);
    const control = screen.getByRole('button', { name: 'See all' });
    fireEvent.click(control);
    expect(onSeeAll).toHaveBeenCalledTimes(1);
  });

  it('renders See all as an anchor when seeAllHref is provided', () => {
    render(<MitumbaThemeProvider><VAZIHeroSpotlight outfits={outfits} onSeeAll={() => {}} seeAllHref="/vazi" /></MitumbaThemeProvider>);
    const link = screen.getByRole('link', { name: 'See all' });
    expect(link).toHaveAttribute('href', '/vazi');
  });

  it('exposes each model as a labelled native button', () => {
    render(<MitumbaThemeProvider><VAZIHeroSpotlight outfits={outfits} /></MitumbaThemeProvider>);
    expect(screen.getByRole('button', { name: 'View Test Look' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'View Second Look' })).toBeInTheDocument();
  });

  it('opens a labelled dialog popover when a model is activated', () => {
    render(<MitumbaThemeProvider><VAZIHeroSpotlight outfits={outfits} /></MitumbaThemeProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'View Test Look' }));
    expect(screen.getByRole('dialog', { name: 'Test Look' })).toBeInTheDocument();
  });

  it('closes the popover on Escape and returns focus to the trigger', () => {
    render(<MitumbaThemeProvider><VAZIHeroSpotlight outfits={outfits} /></MitumbaThemeProvider>);
    const trigger = screen.getByRole('button', { name: 'View Test Look' });
    fireEvent.click(trigger);
    const dialog = screen.getByRole('dialog', { name: 'Test Look' });
    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('emits an h2 heading for the title when titleLevel is set', () => {
    render(<MitumbaThemeProvider><VAZIHeroSpotlight outfits={outfits} titleLevel={2} /></MitumbaThemeProvider>);
    expect(screen.getByRole('heading', { level: 2, name: 'VAZI Featured' })).toBeInTheDocument();
  });

  it('keeps the title as a non-heading when titleLevel is omitted', () => {
    render(<MitumbaThemeProvider><VAZIHeroSpotlight outfits={outfits} /></MitumbaThemeProvider>);
    expect(screen.queryByRole('heading', { name: 'VAZI Featured' })).not.toBeInTheDocument();
  });

  it('inherits the host theme typography.fontFamily on the title (no inline override)', () => {
    const hostTheme = createTheme(mitumbaTheme, { typography: { fontFamily: HOST_FONT } });
    render(
      <ThemeProvider theme={hostTheme}>
        <VAZIHeroSpotlight outfits={outfits} />
      </ThemeProvider>,
    );
    expect(screen.getByText('VAZI Featured').style.fontFamily).toBe('');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <MitumbaThemeProvider><VAZIHeroSpotlight outfits={outfits} onSeeAll={() => {}} /></MitumbaThemeProvider>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  describe('look="stage"', () => {
    const stage: VAZIHeroOutfit[] = [
      { ...outfits[0]!, photos: [1, 2, 3, 4, 5].map((n) => ({ url: `https://placehold.co/${n}`, alt: `Photo ${n}` })), items: [{ id: 'i1', title: 'Jacket', price: 2000, detail: 'Size M · Good', imageUrl: 'https://placehold.co/50' }] },
      outfits[1]!,
    ];
    const media = (laptop: boolean) => {
      window.matchMedia = ((q: string) => ({ matches: laptop && q.includes('min-width'), media: q, addEventListener: () => {}, removeEventListener: () => {}, addListener: () => {}, removeListener: () => {}, onchange: null, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
    };
    const wrap = (ui: React.ReactElement) => render(<MitumbaThemeProvider><MitumbaFormatProvider>{ui}</MitumbaFormatProvider></MitumbaThemeProvider>);

    it('laptop: the flag, "Look 01 of 20", five photos, the pieces with details and the total', () => {
      media(true);
      wrap(<VAZIHeroSpotlight outfits={stage} look="stage" lookCount={20} />);
      expect(screen.getByText('VAZI')).toBeInTheDocument();
      expect(screen.getByText('Look 01 of 20 · Test Look')).toBeInTheDocument();
      expect(screen.getAllByRole('img', { name: /Photo \d/ })).toHaveLength(5);
      expect(screen.getByText('This look · 1 items')).toBeInTheDocument();
      expect(screen.getByText('Size M · Good')).toBeInTheDocument();
      expect(screen.getByText('Shop this look')).toBeInTheDocument();
    });

    it('phone: one photo, the pieces count with the total and swipe for next', () => {
      media(false);
      wrap(<VAZIHeroSpotlight outfits={stage} look="stage" />);
      expect(screen.getAllByRole('img', { name: 'Photo 3' })).toHaveLength(1);
      expect(screen.getByText(/1 pieces/)).toBeInTheDocument();
      expect(screen.getByText('↑ swipe for next')).toBeInTheDocument();
      expect(screen.queryByText('Photo 1')).toBeNull();
    });

    it('arrow keys and swipes move between looks and report the index; Shop reports the look', () => {
      media(false);
      const onIndexChange = vi.fn();
      const onShopLook = vi.fn();
      wrap(<VAZIHeroSpotlight outfits={stage} look="stage" onIndexChange={onIndexChange} onShopLook={onShopLook} />);
      const group = screen.getByRole('group');
      fireEvent.keyDown(group, { key: 'ArrowDown' });
      expect(onIndexChange).toHaveBeenCalledWith(1);
      expect(group).toHaveAttribute('aria-label', 'Look 02 of 2 · Second Look');
      fireEvent.touchStart(group, { touches: [{ clientY: 300 }] });
      fireEvent.touchEnd(group, { changedTouches: [{ clientY: 200 }] });
      expect(onIndexChange).toHaveBeenCalledTimes(1);
      fireEvent.touchStart(group, { touches: [{ clientY: 200 }] });
      fireEvent.touchEnd(group, { changedTouches: [{ clientY: 300 }] });
      expect(onIndexChange).toHaveBeenLastCalledWith(0);
      fireEvent.click(screen.getByText('Shop this look'));
      expect(onShopLook).toHaveBeenCalledWith('o1');
    });

    it('has no axe violations on either size', async () => {
      media(true);
      const a = wrap(<VAZIHeroSpotlight outfits={stage} look="stage" />);
      expect(await axe(a.container)).toHaveNoViolations();
      a.unmount();
      media(false);
      const b = wrap(<VAZIHeroSpotlight outfits={stage} look="stage" />);
      expect(await axe(b.container)).toHaveNoViolations();
    });
  });
});
