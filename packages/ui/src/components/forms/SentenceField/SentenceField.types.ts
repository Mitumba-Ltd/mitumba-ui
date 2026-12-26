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
  /** The whole sentence's accessible name (a visually hidden legend), for example "Your request". */
  label: string;
}
