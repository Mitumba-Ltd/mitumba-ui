// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { axe, toHaveNoViolations } from 'jest-axe';
import { MitumbaThemeProvider } from '../../../theme';
import * as ui from '../../../index';
import { ProfileSidePanel } from './ProfileSidePanel';
import type { ProfileSidePanelProps } from './ProfileSidePanel.types';

expect.extend(toHaveNoViolations);
afterEach(cleanup);

const base: ProfileSidePanelProps = {
  name: 'Achieng O.',
  initials: 'A',
  meta: 'Kisumu · Buying since 2025',
  verifiedLabel: 'Phone verified',
  figures: [{ label: 'Orders', value: '3' }, { label: 'Spent', value: 'KES 4.3k' }, { label: 'Disputes', value: '0' }, { label: 'Extra', value: '9' }],
  subject: <div>Floral wrap dress</div>,
  otherThreadsLabel: 'Also with Achieng',
  otherThreads: <div>Order MB-1</div>,
};
const view = (props: Partial<ProfileSidePanelProps> = {}) => render(
  <MitumbaThemeProvider>
    {/* eslint-disable-next-line react/jsx-props-no-spreading */}
    <ProfileSidePanel {...base} {...props} />
  </MitumbaThemeProvider>,
);

describe('ProfileSidePanel', () => {
  it('is an aside named "About <name>" with the name as a heading', () => {
    view();
    const aside = screen.getByRole('complementary', { name: 'About Achieng O.' });
    expect(within(aside).getByRole('heading', { name: 'Achieng O.' })).toBeInTheDocument();
    expect(within(aside).getByText('Phone verified')).toBeInTheDocument();
  });

  it('shows at most three figures as label and value pairs', () => {
    view();
    expect(screen.getByText('Spent')).toBeInTheDocument();
    expect(screen.getByText('KES 4.3k')).toBeInTheDocument();
    expect(screen.queryByText('Extra')).toBeNull();
  });

  it('leaves out the badge, the other threads and Report when not given', () => {
    view({ verifiedLabel: undefined, otherThreads: undefined, onReport: undefined });
    expect(screen.queryByText('Phone verified')).toBeNull();
    expect(screen.queryByText('Also with Achieng')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Report' })).toBeNull();
  });

  it('shows View all only with more threads and calls back', () => {
    const onViewAll = vi.fn();
    const first = view({ onViewAll });
    expect(screen.queryByRole('button', { name: /View all/ })).toBeNull();
    first.unmount();
    view({ moreCount: 2, onViewAll });
    fireEvent.click(screen.getByRole('button', { name: '+2 more · View all' }));
    expect(onViewAll).toHaveBeenCalledTimes(1);
  });

  it('calls onReport from a keyboard-reachable button', () => {
    const onReport = vi.fn();
    view({ onReport });
    const button = screen.getByRole('button', { name: 'Report' });
    button.focus();
    expect(button).toHaveFocus();
    fireEvent.click(button);
    expect(onReport).toHaveBeenCalledTimes(1);
  });

  it('draws skeletons while loading', () => {
    view({ loading: true });
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument();
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('has no axe violations', async () => {
    const { container } = view({ moreCount: 2, onViewAll: () => {}, onReport: () => {} });
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('package entry', () => {
  it('exports ProfileSidePanel', () => {
    expect(ui.ProfileSidePanel).toBe(ProfileSidePanel);
  });

  it('shows the profile photo lazily and falls back to the initials when it fails', () => {
    const { container } = view({ avatarUrl: 'https://img.test/a.jpg' });
    const img = container.querySelector('aside img') as HTMLImageElement;
    expect(img).toHaveAttribute('loading', 'lazy');
    fireEvent.error(img);
    expect(container.querySelector('aside img')).toBeNull();
    expect(container.querySelector('aside')).toHaveTextContent('A');
  });
});
