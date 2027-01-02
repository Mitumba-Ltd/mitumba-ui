// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { axe, toHaveNoViolations } from 'jest-axe';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { MitumbaThemeProvider, mitumbaTheme } from '../../../theme';
import { UnauthenticatedState } from './UnauthenticatedState';
import type { HeadingLevel } from '../../../types/semantic';

expect.extend(toHaveNoViolations);

const HOST_FONT = '"Comic Sans MS", cursive';

afterEach(() => { cleanup(); });

describe('UnauthenticatedState', () => {
  it('renders title and subtitle', () => {
    render(<MitumbaThemeProvider><UnauthenticatedState title="Sign in to view orders" subtitle="Track your purchases" onSignIn={vi.fn()} /></MitumbaThemeProvider>);
    expect(screen.getByText('Sign in to view orders')).toBeInTheDocument();
    expect(screen.getByText('Track your purchases')).toBeInTheDocument();
  });

  it('renders sign in button with default label', () => {
    render(<MitumbaThemeProvider><UnauthenticatedState title="Sign in" subtitle="Please log in" onSignIn={vi.fn()} /></MitumbaThemeProvider>);
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
  });

  it('calls onSignIn when button clicked', () => {
    const onSignIn = vi.fn();
    render(<MitumbaThemeProvider><UnauthenticatedState title="Sign in" subtitle="Please" onSignIn={onSignIn} /></MitumbaThemeProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));
    expect(onSignIn).toHaveBeenCalledTimes(1);
  });

  it('renders custom sign in label', () => {
    render(<MitumbaThemeProvider><UnauthenticatedState title="Login" subtitle="Please" onSignIn={vi.fn()} signInLabel="Log In" /></MitumbaThemeProvider>);
    expect(screen.getByRole('button', { name: 'Log In' })).toBeInTheDocument();
  });

  it('renders secondary action when provided', () => {
    const onClick = vi.fn();
    render(<MitumbaThemeProvider><UnauthenticatedState title="Sign in" subtitle="Please" onSignIn={vi.fn()} secondaryAction={{ label: 'Create Account', onClick }} /></MitumbaThemeProvider>);
    fireEvent.click(screen.getByText('Create Account'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('omits titleLevel by default, rendering a non-heading title element', () => {
    render(<MitumbaThemeProvider><UnauthenticatedState title="Sign in" subtitle="Please" onSignIn={vi.fn()} /></MitumbaThemeProvider>);
    expect(screen.getByText('Sign in').tagName).toBe('P');
  });

  it.each([1, 2, 3, 4, 5, 6] as HeadingLevel[])('emits an h%s element when titleLevel is set', (level) => {
    render(<MitumbaThemeProvider><UnauthenticatedState title="Sign in" subtitle="Please" onSignIn={vi.fn()} titleLevel={level} /></MitumbaThemeProvider>);
    const title = screen.getByText('Sign in');
    expect(title.tagName).toBe(`H${level}`);
    expect(title).toHaveStyle({ fontWeight: '800' });
  });

  it('inherits the host theme typography.fontFamily on the title (no inline override)', () => {
    const hostTheme = createTheme(mitumbaTheme, { typography: { fontFamily: HOST_FONT } });
    render(
      <ThemeProvider theme={hostTheme}>
        <UnauthenticatedState title="Sign in" subtitle="Please" onSignIn={vi.fn()} titleLevel={2} />
      </ThemeProvider>,
    );
    expect(screen.getByText('Sign in').style.fontFamily).toBe('');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <UnauthenticatedState title="Sign in to view orders" subtitle="Track your purchases" onSignIn={vi.fn()} titleLevel={1} secondaryAction={{ label: 'Create Account', onClick: vi.fn() }} />
      </MitumbaThemeProvider>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});

describe('UnauthenticatedState, sign-in gate', () => {
  const show = (props: Partial<React.ComponentProps<typeof UnauthenticatedState>> = {}) => render(
    <MitumbaThemeProvider><UnauthenticatedState title="Sign in to see your cart" subtitle="Your cart is saved to your account." {...props} /></MitumbaThemeProvider>,
  );

  it('lists the benefits and uses primary and secondary actions', () => {
    const onPrimary = vi.fn();
    show({ benefits: [{ text: 'Save pieces' }, { icon: 'local_shipping', text: 'Track orders' }], primary: { label: 'Sign in', onClick: onPrimary }, secondary: { label: 'Create an account', href: '/join' } });
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(onPrimary).toHaveBeenCalled();
    expect(screen.getByRole('link', { name: 'Create an account' })).toHaveAttribute('href', '/join');
  });

  it('makes the primary action a link when it has an href', () => {
    show({ primary: { label: 'Sign in', href: '/sign-in' } });
    expect(screen.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/sign-in');
  });

  it('has no list without benefits, and keeps onSignIn working', () => {
    const onSignIn = vi.fn();
    show({ onSignIn });
    expect(screen.queryByRole('list')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));
    expect(onSignIn).toHaveBeenCalled();
  });

  it.each(['page', 'card', 'inline'] as const)('has no axe violations as %s', async (variant) => {
    const { container } = show({ variant, titleLevel: 2, benefits: [{ text: 'Save pieces' }], primary: { label: 'Sign in', onClick: () => {} }, secondary: { label: 'Create an account', onClick: () => {} } });
    expect(await axe(container)).toHaveNoViolations();
  });

  it('variant="banner" shows the title, the line and both actions as links', () => {
    render(<MitumbaThemeProvider><UnauthenticatedState variant="banner" titleLevel={2} title="Follow shops" subtitle="Sign in to follow" primary={{ label: 'Sign in', href: '/in' }} secondary={{ label: 'Create account', href: '/up' }} /></MitumbaThemeProvider>)
    expect(screen.getByRole('heading', { level: 2, name: 'Follow shops' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/in')
    expect(screen.getByRole('link', { name: 'Create account' })).toHaveAttribute('href', '/up')
  })
});

describe('UnauthenticatedState look="marketplace"', () => {
  const props = { title: 'Sign in to view your cart', subtitle: 'Add items.', benefits: [{ text: 'Your cart waits for you' }], primary: { label: 'Sign in', href: '/sign-in' }, secondary: { label: 'Create account', href: '/sign-up' } };

  it('draws the benefits with a tick and both actions as links, the second one outlined', () => {
    render(<MitumbaThemeProvider><UnauthenticatedState {...props} look="marketplace" /></MitumbaThemeProvider>);
    expect(screen.getByText('Your cart waits for you')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/sign-in');
    const second = screen.getByRole('link', { name: 'Create account' });
    expect(second).toHaveAttribute('href', '/sign-up');
    expect(getComputedStyle(second).borderTopWidth).toBe('1.5px');
  });

  it('leaves the default look with a text-link second action', () => {
    render(<MitumbaThemeProvider><UnauthenticatedState {...props} /></MitumbaThemeProvider>);
    expect(getComputedStyle(screen.getByRole('link', { name: 'Create account' })).borderTopWidth).not.toBe('1.5px');
  });
});
