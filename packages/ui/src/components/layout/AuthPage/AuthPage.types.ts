import React from 'react';
import type { HeadingLevel } from '../../../types/semantic';
import type { LegalLink } from '../../navigation/LegalLinks/LegalLinks.types';

/** Every visible string and accessible name of the phone path. Defaults are English. */
export interface AuthPagePhoneLabels {
  /** Link that switches from email to phone entry. */
  usePhone: string;
  /** Link that switches from phone back to email entry. */
  useEmail: string;
  /** Label of the phone field. */
  phoneLabel: string;
  /** Submit button on the number step. */
  sendCode: string;
  /** Submit button text while loading. */
  sending: string;
  /** Accessible name of the six-box code field. */
  codeAriaLabel: string;
  /** Line above the code boxes; {phone} is replaced by the number. */
  codeHelp: string;
  /** Resend countdown; {time} is replaced by m:ss. */
  resendCountdown: string;
  /** Resend link. */
  resend: string;
  /** Change-number link. */
  changeNumber: string;
}

export interface AuthPageProps {
  /** Current active view/mode */
  view?: 'signin' | 'signup' | 'forgot' | 'reset';

  /**
   * Emits an h1-h6 element for the active view heading when provided. Inactive
   * views are unmounted. When omitted, the active heading keeps its existing
   * `<h4>` element and unchanged visual size.
   */
  titleLevel?: HeadingLevel;
  
  /** Handler for login submission */
  onLogin?: (email: string, password: string, remember: boolean) => void;
  
  /** Handler for sign up submission */
  onSignUp?: (email: string, password: string) => void;
  
  /** Handler for forgot password submission */
  onForgotPassword?: (email: string) => void;
  
  /** Handler for reset password submission */
  onResetPassword?: (password: string, confirmPassword: string) => void;
  
  /** Handler for social authentication */
  onSocialAuth?: (provider: string, mode: 'login' | 'signup', data?: unknown) => void;
  
  /** Handler when the user attempts to switch views */
  onViewChange?: (view: 'signin' | 'signup' | 'forgot' | 'reset') => void;
  
  /** Whether an authentication request is in progress */
  loading?: boolean;
  
  /** Error message to display */
  error?: string;
  
  /** Success message to display */
  success?: string;
  
  /** Info message to display */
  info?: string;
  
  /** Warning message to display */
  warning?: string;
  
  /** Array of social providers to render buttons for */
  socialProviders?: Array<{ name: string; icon: React.ReactNode }>;
  
  /** Optional theme variation */
  theme?: 'mitumba-light' | 'mitumba-dark';
  
  /** URL for the main illustration image shown on desktop */
  illustrationUrl?: string;

  /** URL for a full-bleed hero photo behind the gradient panel (desktop only) */
  heroImageUrl?: string;
  
  /** Additional actions to render in the footer area */
  footerActions?: React.ReactNode;

  /** Adds a phone sign-in / sign-up path to the sign-in and sign-up views. Off by default. */
  phoneAuth?: boolean;

  /**
   * Calling code shown in the phone field, for example `"+254"`. Defaults to the calling code of the
   * nearest `MitumbaFormatProvider` phone format.
   */
  dialCode?: string;

  /** Step of the phone path. Controlled: set `'code'` once the code has been sent. Defaults to `'number'`. */
  phoneStep?: 'number' | 'code';

  /** Called with the national digits and the calling code when the number step is submitted. */
  onPhoneSubmit?: (phone: string, dialCode: string, mode: 'signin' | 'signup') => void;

  /** Called with the national digits and the six-digit code when the code is complete. */
  onPhoneVerify?: (phone: string, code: string, mode: 'signin' | 'signup') => void;

  /** Seconds before a new code can be asked for. 0 or omitted shows the resend link. */
  phoneResendIn?: number;

  /** Called when the resend link is pressed. */
  onPhoneResend?: () => void;

  /** Called when the change-number link is pressed; the consumer sets `phoneStep` back to `'number'`. */
  onPhoneChangeNumber?: () => void;

  /** Overrides for the strings of the phone path. */
  phoneLabels?: Partial<AuthPagePhoneLabels>;

  /** Legal links rendered under the sign-in and sign-up forms with `LegalLinks`. Nothing renders when empty. */
  legalLinks?: LegalLink[];

  /** Accessible name of the legal links nav. Defaults to `"Legal"`. */
  legalLinksLabel?: string;
}
