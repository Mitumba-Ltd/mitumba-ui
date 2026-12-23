import type { Meta, StoryObj } from '@storybook/react';
import { AuthPage } from './AuthPage';

const meta: Meta<typeof AuthPage> = {
  title: 'Layout/AuthPage',
  component: AuthPage,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    onLogin: { action: 'onLogin' },
    onSignUp: { action: 'onSignUp' },
    onForgotPassword: { action: 'onForgotPassword' },
    onResetPassword: { action: 'onResetPassword' },
    onSocialAuth: { action: 'onSocialAuth' },
    onViewChange: { action: 'onViewChange' },
  },
};

export default meta;
type Story = StoryObj<typeof AuthPage>;

export const SignIn: Story = {
  args: {
    view: 'signin',
    theme: 'mitumba-light',
  },
};

export const SignUp: Story = {
  args: {
    view: 'signup',
    theme: 'mitumba-light',
  },
};

export const ForgotPassword: Story = {
  args: {
    view: 'forgot',
    theme: 'mitumba-light',
  },
};

export const ResetPassword: Story = {
  args: {
    view: 'reset',
    theme: 'mitumba-light',
  },
};

export const DarkMode: Story = {
  args: {
    view: 'signin',
    theme: 'mitumba-dark',
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};

export const WithIllustration: Story = {
  args: {
    view: 'signin',
    theme: 'mitumba-light',
    illustrationUrl: 'https://placehold.co/400x200/png?text=Mitumba+Illustration',
  },
};

export const WithHeroImage: Story = {
  args: {
    view: 'signin',
    theme: 'mitumba-light',
    heroImageUrl: 'https://mitumba.stanl.ink/hero-aspect.png',
  },
};

export const LoadingState: Story = {
  args: {
    view: 'signin',
    loading: true,
  },
};

export const WithError: Story = {
  args: {
    view: 'signin',
    error: 'Invalid email or password.',
  },
};

export const MobileSignIn: Story = {
  args: {
    view: 'signin',
    titleLevel: 1,
  },
  parameters: { viewport: { defaultViewport: 'mobile' } },
};

export const DesktopSignInWithHeading: Story = {
  args: {
    view: 'signin',
    titleLevel: 1,
  },
  parameters: { viewport: { defaultViewport: 'desktop' } },
};

/**
 * A view with far more content than fits in 600px. The card grows with it, so there is no inner
 * scrollbar at 375px or 1280px. Regression guard for the old fixed-height card.
 */
export const TallContent: Story = {
  args: {
    view: 'signin',
    theme: 'mitumba-light',
    footerActions: (
      <div>
        {['Sign in with your phone instead', 'Choose an account on this device', 'Use a passkey', 'Recover your account', 'Help and support', 'Privacy', 'Terms'].map((label) => (
          <p key={label}><a href="#tall">{label}</a></p>
        ))}
      </div>
    ),
  },
};
const legalLinks = [{ label: 'Terms', href: '/terms' }, { label: 'Privacy', href: '/privacy' }];

export const PhoneNumberStep: Story = {
  args: {
    view: 'signin',
    phoneAuth: true,
    dialCode: '+44',
  },
  play: async ({ canvasElement }) => {
    Array.from(canvasElement.querySelectorAll('button')).find((b) => b.textContent === 'Use phone number instead')?.click();
  },
};

export const PhoneCodeStep: Story = {
  args: {
    view: 'signin',
    phoneAuth: true,
    phoneStep: 'code',
    phoneResendIn: 45,
  },
  play: async ({ canvasElement }) => {
    Array.from(canvasElement.querySelectorAll('button')).find((b) => b.textContent === 'Use phone number instead')?.click();
  },
};

export const WithLegalLinks: Story = {
  args: {
    view: 'signup',
    legalLinks,
  },
};

export const PhoneSignUpWithLegalLinks: Story = {
  args: {
    view: 'signup',
    phoneAuth: true,
    legalLinks,
  },
  play: async ({ canvasElement }) => {
    Array.from(canvasElement.querySelectorAll('button')).find((b) => b.textContent === 'Use phone number instead')?.click();
  },
};