import type { ReactNode } from 'react';
import type { HeadingLevel } from '../../../types/semantic';

export interface EmptyStateActionConfig {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'earth' | 'outline';
}

/** The picture of the console looks: a tinted tile with an icon, or up to three fanned photos. Decorative. */
export type EmptyStateMedia =
  | { kind: 'tile'; icon: string; tone?: 'brand' }
  | { kind: 'photos'; srcs: string[] };

export interface EmptyStateProps {
  /** Icon or illustration element displayed above/beside the text */
  illustration?: ReactNode;
  /** Legacy alias for illustration */
  icon?: ReactNode;
  /** Primary headline: short, human, contextual */
  title: string;
  /** Supporting description: explains why it's empty and what to do */
  subtitle: string;
  /**
   * The CTA. An object renders the library button (the original API: one path forward).
   * In the `card` and `plain` looks, pass the caller's own button element.
   */
  action?: EmptyStateActionConfig | ReactNode;
  /** A second, outline action after the first (opt-in). The caller's button element. */
  secondaryAction?: ReactNode;
  /** The `card` and `plain` looks: the picture above the title. */
  media?: EmptyStateMedia;
  /**
   * Layout variant: standard (centered), compact (inline row), elevated (card with shadow),
   * card (the console's white card) or plain (the console look without a card, inside another panel).
   */
  variant?: 'standard' | 'compact' | 'elevated' | 'card' | 'plain';
  /** The card padding: 'regular' 48 x 32 px (default), 'snug' 44 x 32 px, 'phone' 28 x 20 px (and smaller photos). */
  cardPadding?: 'regular' | 'snug' | 'phone';
  /** The `card` and `plain` looks: 'md' a 20 px heading (default) or 'lg' 21 px. */
  titleSize?: 'md' | 'lg';
  /** The `card` and `plain` looks: the line's maximum width in px. Default 440. */
  lineMaxWidth?: number;
  /**
   * Emits an h1-h6 element for the title when provided. When omitted the title
   * keeps its current non-heading paragraph element in the standard, compact and
   * elevated variants; the card and plain variants default to h2.
   */
  titleLevel?: HeadingLevel;
}
