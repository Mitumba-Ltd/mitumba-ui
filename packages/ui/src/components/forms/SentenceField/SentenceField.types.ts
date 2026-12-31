import type { ReactNode } from 'react';

export interface SentenceTextPart {
  kind: 'text';
  text: string;
}

export interface SentenceBlankPart {
  kind: 'blank';
  /** Stable identifier of the blank. */
  id: string;
  /** The blank's accessible name, for example "How many". */
  label: string;
  /** The shown value, for example "1 bale". Empty shows `label` in a quiet colour. */
  display: string;
  /** Opens the caller's picker anchored to the pill: a menu, a number field or a date picker. Call `close` when a choice is made. */
  renderPicker: (close: () => void) => ReactNode;
  /** An error for this blank, shown under the sentence and tied to the pill. */
  error?: string;
}

export type SentencePart = SentenceTextPart | SentenceBlankPart;

export interface SentenceFieldProps {
  parts: SentencePart[];
  /** `phone` draws the sentence at 20 px. @default 'laptop' */
  size?: 'laptop' | 'phone';
  /**
   * `underline` (the default) is the 28 px sentence with 44 px pills, an underline and a chevron. `tint` is the marketplace look:
   * 26 px (21 on a phone) at weight 600 with each blank a tinted word at weight 800, radius 8, no chevron.
   * @default 'underline'
   */
  appearance?: 'underline' | 'tint';
  /** The whole sentence's accessible name (a visually hidden legend), for example "Your request". */
  label: string;
}
