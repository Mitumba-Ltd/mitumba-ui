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
  /**
   * `bubble` is the quote inside a message thread: a green card with the validity as a small heading, the price and unit large, one summary line,
   * the Accept button and a quiet Ask button. It uses `validity`, `price`, `unit`, `summary`, `onAccept` and `onMessage` only. @default 'card'
   */
  look?: 'card' | 'bubble';
  /** `bubble`: one line under the price, for example "20 bales · KSh 1,760,000 · Pickup only". */
  summary?: string;
  /** Width of the card: a number in px or any CSS width. Fills the column when absent. */
  width?: number | string;
}

export interface QuoteTableColumn {
  id: string;
  /** The letter in the round mark. */
  initial: string;
  name: string;
  /** A `StatusChip` such as "Cheapest" (`tone="solid"`) or "Best rated" (`tone="info"`). */
  tag?: ReactNode;
  /** The green card behind the best offer. */
  highlight?: boolean;
  /** One cell per row label. The table never formats money. */
  cells: ReactNode[];
  /** Under the cells: a solid Choose pill (40 px). */
  choose?: { label: string; onClick: () => void; disabled?: boolean };
  /** Under Choose: an outlined Ask pill (36 px). */
  ask?: { label: string; onClick: () => void };
  /** Anything else under the cells, after Choose and Ask. */
  actions?: ReactNode;
}

export interface QuoteColumnsProps {
  /** `table`: one column per wholesaler and a row per fact, from `table`. */
  look?: 'columns' | 'table';
  table?: { rowLabels: string[]; columns: QuoteTableColumn[] };
  /** `QuoteCard`s. */
  children?: ReactNode;
  /** Accessible name of the group, for example "Quotes". */
  label: string;
}
