// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { axe, toHaveNoViolations } from 'jest-axe';
import { MitumbaThemeProvider } from '../../../theme';
import * as ui from '../../../index';
import { BannerCard } from './BannerCard';
import type { BannerCardProps } from './BannerCard.types';

expect.extend(toHaveNoViolations);
afterEach(cleanup);

const base: BannerCardProps = { mark: <span>CS</span>, name: 'Corner Stall', line: '12 listings · Central', tiles: [{ label: 'To answer', value: '3', tone: 'warn' }, { label: 'This week', value: 'KES 12,400' }], action: <button type="button">Open shop</button> };
const view = (props: Partial<BannerCardProps> = {}) => render(<MitumbaThemeProvider><BannerCard {...base} {...props} /></MitumbaThemeProvider>);

describe('BannerCard', () => {
  it('is an article labelled by the shop name, with the line, tiles and the action', () => {
    view();
    const article = screen.getByRole('article', { name: 'Corner Stall' });
    expect(within(article).getByText('12 listings · Central')).toBeInTheDocument();
    expect(within(article).getByText('KES 12,400')).toBeInTheDocument();
    expect(within(article).getByRole('button', { name: 'Open shop' })).toBeInTheDocument();
  });

  it('draws at most two tiles and a plain banner when there is no image', () => {
    const { container } = view({ tiles: [{ label: 'a', value: '1' }, { label: 'b', value: '2' }, { label: 'c', value: '3' }] });
    expect(screen.queryByText('c')).toBeNull();
    expect(container.querySelector('img')).toBeNull();
  });

  it('crops the banner image at the centre 40%', () => {
    const { container } = view({ bannerSrc: 'https://example.test/b.jpg' });
    expect(container.querySelector('img')).toHaveStyle({ objectPosition: 'center 40%' });
  });

  it('shows the placeholder name while the name is empty', () => {
    view({ name: '', placeholderName: 'Your shop’s name' });
    expect(screen.getByRole('article', { name: 'Your shop’s name' })).toBeInTheDocument();
  });

  it('is a figure captioned by the eyebrow in preview, and nothing in it is focusable', () => {
    const { container } = view({ preview: { eyebrow: 'Your new shop', caption: 'This is how buyers will see it.' } });
    const figure = screen.getByRole('figure');
    expect(within(figure).getByText('Your new shop')).toBeInTheDocument();
    expect(within(figure).getByText('This is how buyers will see it.')).toBeInTheDocument();
    expect(container.querySelector('[inert]')).not.toBeNull();
    expect(container.querySelector('[inert] button')).not.toBeNull();
    expect(screen.queryByRole('article')).toBeNull();
  });

  it('has no axe violations in both forms and is exported from the package entry', async () => {
    const plain = view();
    expect(await axe(plain.container)).toHaveNoViolations();
    plain.unmount();
    const preview = view({ preview: { eyebrow: 'Your new shop', caption: 'Caption.' } });
    expect(await axe(preview.container)).toHaveNoViolations();
    expect(ui.BannerCard).toBe(BannerCard);
  });
});
