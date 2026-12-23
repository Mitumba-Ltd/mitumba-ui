// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { axe, toHaveNoViolations } from 'jest-axe';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { MitumbaThemeProvider, mitumbaTheme } from '../../../theme';
import { MitumbaFormatProvider } from '../../../format';
import { BuyerOnboardingPage } from './BuyerOnboardingPage';
import type { HeadingLevel } from '../../../types/semantic';

expect.extend(toHaveNoViolations);

const HOST_FONT = '"Comic Sans MS", cursive';

afterEach(() => { cleanup(); });


describe('BuyerOnboardingPage', () => {
  it('renders the welcome heading', () => {
    render(<MitumbaThemeProvider><BuyerOnboardingPage onComplete={vi.fn()} /></MitumbaThemeProvider>);
    expect(screen.getAllByText(/Welcome to Mitumba/i)[0]).toBeInTheDocument();
  });

  it('shows a neutral tagline by default', () => {
    render(<MitumbaThemeProvider><BuyerOnboardingPage onComplete={vi.fn()} /></MitumbaThemeProvider>);
    expect(screen.getByText('A trusted marketplace')).toBeInTheDocument();
  });

  it('shows a custom tagline', () => {
    render(<MitumbaThemeProvider><BuyerOnboardingPage onComplete={vi.fn()} tagline="Secondhand fashion you can trust" /></MitumbaThemeProvider>);
    expect(screen.getByText('Secondhand fashion you can trust')).toBeInTheDocument();
    expect(screen.queryByText('A trusted marketplace')).not.toBeInTheDocument();
  });

  it('renders all form fields', () => {
    render(<MitumbaThemeProvider><BuyerOnboardingPage onComplete={vi.fn()} /></MitumbaThemeProvider>);
    expect(screen.getByLabelText(/Display name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Phone number/i)).toBeInTheDocument();
    expect(screen.getByText('County')).toBeInTheDocument();
  });

  it('calls onComplete with form data on submit', () => {
    const onComplete = vi.fn();
    render(<MitumbaThemeProvider><BuyerOnboardingPage onComplete={onComplete} initialData={{ display_name: 'Test', county: 'Nairobi', phone: '712345678' }} /></MitumbaThemeProvider>);
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    expect(onComplete).toHaveBeenCalledWith({ display_name: 'Test', county: 'Nairobi', phone: '712345678' });
  });

  it('shows error message when error prop provided', () => {
    render(<MitumbaThemeProvider><BuyerOnboardingPage onComplete={vi.fn()} error="Something went wrong" /></MitumbaThemeProvider>);
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('shows loading state', () => {
    render(<MitumbaThemeProvider><BuyerOnboardingPage onComplete={vi.fn()} loading /></MitumbaThemeProvider>);
    expect(screen.getByRole('button', { name: /Setting up/i })).toBeInTheDocument();
  });

  it('associates label, helper text, and error for each field', () => {
    render(<MitumbaThemeProvider><BuyerOnboardingPage onComplete={vi.fn()} /></MitumbaThemeProvider>);
    // Labels resolve to real form controls
    expect(screen.getByLabelText(/Display name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Phone number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/County/i)).toBeInTheDocument();
    // Helper text present
    expect(screen.getByText('This is how sellers will see you')).toBeInTheDocument();
    expect(screen.getByText('Where should sellers ship to?')).toBeInTheDocument();
    expect(screen.getByText('For delivery updates and M-Pesa payments')).toBeInTheDocument();
  });

  it('keeps the page and section headings at their current levels by default', () => {
    render(<MitumbaThemeProvider><BuyerOnboardingPage onComplete={vi.fn()} /></MitumbaThemeProvider>);
    // hero + mobile section both "Welcome to Mitumba" are h4; desktop section is h5
    expect(screen.getAllByRole('heading', { name: 'Welcome to Mitumba', level: 4 })).toHaveLength(2);
    expect(screen.getByRole('heading', { name: 'Complete your profile', level: 5 })).toBeInTheDocument();
  });

  it.each([1, 2, 3, 4, 5, 6] as HeadingLevel[])('applies titleLevel=%s to both responsive page titles', (level) => {
    render(<MitumbaThemeProvider><BuyerOnboardingPage onComplete={vi.fn()} titleLevel={level} /></MitumbaThemeProvider>);
    const responsiveTitles = screen.getAllByRole('heading', { name: 'Welcome to Mitumba', level });
    expect(responsiveTitles).toHaveLength(2);
  });

  it('keeps the primary title ahead of the subordinate form heading in both responsive branches', () => {
    render(
      <MitumbaThemeProvider>
        <BuyerOnboardingPage onComplete={vi.fn()} titleLevel={1} sectionTitleLevel={2} />
      </MitumbaThemeProvider>,
    );
    expect(screen.getAllByRole('heading', { name: 'Welcome to Mitumba', level: 1 })).toHaveLength(2);
    expect(screen.getAllByRole('heading', { name: 'Complete your profile', level: 2 })).toHaveLength(2);
  });

  it.each([1, 2, 3, 4, 5, 6] as HeadingLevel[])('applies sectionTitleLevel=%s to the form section headings', (level) => {
    render(<MitumbaThemeProvider><BuyerOnboardingPage onComplete={vi.fn()} sectionTitleLevel={level} /></MitumbaThemeProvider>);
    expect(screen.getByRole('heading', { name: 'Complete your profile', level })).toBeInTheDocument();
  });

  it('inherits the host theme typography.fontFamily on headings (no inline override)', () => {
    const hostTheme = createTheme(mitumbaTheme, { typography: { fontFamily: HOST_FONT } });
    render(
      <ThemeProvider theme={hostTheme}>
        <BuyerOnboardingPage onComplete={vi.fn()} titleLevel={1} sectionTitleLevel={2} />
      </ThemeProvider>,
    );
    screen.getAllByRole('heading', { name: 'Complete your profile' }).forEach((heading) => {
      expect(heading).toHaveStyle({ fontFamily: '' });
    });
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <BuyerOnboardingPage onComplete={vi.fn()} titleLevel={1} sectionTitleLevel={2} />
      </MitumbaThemeProvider>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('keeps the default +254 prefix and placeholder', () => {
    render(<MitumbaThemeProvider><BuyerOnboardingPage onComplete={vi.fn()} /></MitumbaThemeProvider>);
    expect(screen.getByText('+254')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('712 345 678')).toBeInTheDocument();
  });

  it('uses the provider region label and phone plan', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaFormatProvider
          region={{ label: 'District', options: ['Kampala', 'Wakiso'] }}
          phone={{ callingCode: '+256', nationalLength: [9], example: '+256712345678' }}
        >
          <BuyerOnboardingPage onComplete={vi.fn()} />
        </MitumbaFormatProvider>
      </MitumbaThemeProvider>,
    );
    expect(screen.getByText('District')).toBeInTheDocument();
    expect(screen.queryByText('County')).not.toBeInTheDocument();
    expect(screen.getByText('+256')).toBeInTheDocument();
    expect(screen.queryByText('+254')).not.toBeInTheDocument();
  });

  it('lets the legacy counties prop override the provider list', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaFormatProvider region={{ label: 'District', options: ['Kampala'] }}>
          <BuyerOnboardingPage onComplete={vi.fn()} counties={['Nairobi']} />
        </MitumbaFormatProvider>
      </MitumbaThemeProvider>,
    );
    fireEvent.mouseDown(screen.getByRole('combobox'));
    expect(screen.getByRole('option', { name: 'Nairobi' })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Kampala' })).not.toBeInTheDocument();
  });
});
