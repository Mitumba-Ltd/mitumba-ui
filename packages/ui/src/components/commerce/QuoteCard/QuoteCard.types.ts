import type { ReactNode } from 'react';

export interface QuoteCardProps {
  /** `StatusChip`s such as "Cheapest" or "Best rated". Read first. */
  tags?: ReactNode;
  /** How long the offer is valid, already worded: "Valid for 18 h". `urgent` (under 24 hours) draws it in the warning text colour. */
  validity: { text: string; urgent?: boolean };
  /** The seller. `meta` is a short line such as "4.8 · 230 orders". */
  seller: { name: string; verified?: boolean; meta?: string };
  /** The price per unit, already formatted. The card never formats money. */
  price: string;
  /** The unit after the price, for example "a bale". */
  unit: string;
  /** The total line, already worded and formatted: "Total for 2: 36,000". */
  total?: string;
  /** A few label and value rows, for example Bale and Getting them. */
  facts?: { label: string; value: string }[];
  /** A note from the seller. */
  note?: string;
  /** The 2 px green border of the best offer. */
  highlight?: boolean;
  /** A solid Accept button; otherwise an outline one. */
  primary?: boolean;
  onAccept: () => void;
  /** Called from the Message link. The link is left out when absent. */
  onMessage?: () => void;
  /** The Accept button is busy. The caller disables the other cards' Accept. */
  accepting?: boolean;
  /** Disables Accept without a spinner, for the other cards while one is accepting. */
  acceptDisabled?: boolean;
  /** Button texts. Defaults "Accept and order" and "Message". */
  labels?: { accept?: string; message?: string; verified?: string };
  /** Accessible name of Accept with `{name}`. @default "Accept {name}’s quote" */
  acceptAriaLabel?: string;
  /** Width of the card: a number in px or any CSS width. Fills the column when absent. */
  width?: number | string;
}

export interface QuoteColumnsProps {
  /** `QuoteCard`s. */
  children: ReactNode;
  /** Accessible name of the group, for example "Quotes". */
  label: string;
}
