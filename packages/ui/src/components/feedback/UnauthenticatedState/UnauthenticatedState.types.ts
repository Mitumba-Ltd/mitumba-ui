import type { ReactNode } from 'react';
import type { HeadingLevel } from '../../../types/semantic';

export interface UnauthenticatedStateProps {
  /** Page-specific title, e.g. "Sign in to view your orders" */
  title: string;
  /** Brief description */
  subtitle: string;
  /** Optional icon/illustration — defaults to a lock icon */
  icon?: ReactNode;
  /** Label for the sign-in button. Defaults to "Sign In" */
  signInLabel?: string;
  /** Called when sign-in button is clicked. Not needed when `primary` is set. */
  onSignIn?: () => void;
  /** Optional secondary action (e.g. "Create Account") */
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  /**
   * Emits an h1-h6 element for the title when provided. When omitted the title
   * keeps its current non-heading paragraph element and unchanged visual size.
   */
  titleLevel?: HeadingLevel;
  /** A short list of what signing in gives, one line each, with an optional Material Symbol name. */
  benefits?: Array<{ icon?: string; text: string }>;
  /** The main action. Overrides `signInLabel` and `onSignIn`. A `href` makes it a link. */
  primary?: { label: string; onClick?: () => void; href?: string };
  /** The second action, for example "Create an account". Overrides `secondaryAction`. A `href` makes it a link. */
  secondary?: { label: string; onClick?: () => void; href?: string };
  /**
   * `page`: centred on the page (today's look, the default). `card`: a bordered card for a sign-in prompt inside a page
   * (the Following card). `inline`: a compact card meant to sit over a dimmed page.
   * `banner`: the chosen Following prompt, a green band with a white round icon, the title and line, and both actions as pills (a row on a laptop; the actions drop below on a phone). `benefits` are not drawn.
   * @default 'page'
   */
  variant?: 'page' | 'card' | 'inline' | 'banner';
  /**
   * `marketplace` is the chosen signed-out page of the marketplace (cart, checkout, orders, review, notifications): a 96 px soft green icon circle, a 30 px title, green tick benefits and the two actions as full pills 280 px wide, one above the other. Applies to `variant="page"` only. Default keeps today's look.
   * @default 'default'
   */
  look?: 'default' | 'marketplace';
}
