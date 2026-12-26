import type { RefObject } from 'react';

export interface SavedReply {
  id: string;
  name: string;
  /** Plain text with `{token}` placeholders, for example "Hi {first name}, ...". */
  body: string;
  /** How often it has been used. Shown in the manager as "42×". */
  uses?: number;
}

export interface KbdProps {
  /** The key text, for example "Alt 1". */
  children: string;
}

export interface SavedReplyPickerLabels {
  /** The button's text. @default 'Replies' */
  button?: string;
  /** The search field's name and placeholder. @default 'Search replies' */
  search?: string;
  /** The line in the footer. @default 'Fills the reply box; you can edit it before sending.' */
  footer?: string;
  /** The Manage link. @default 'Manage' */
  manage?: string;
  /** The line when there are no replies. @default 'You have no saved replies yet.' */
  empty?: string;
  /** The line when the search finds nothing, with `{query}`. @default 'No reply matches “{query}”' */
  noMatch?: string;
  /** The sheet's title on a phone. @default 'Saved replies' */
  title?: string;
}

export interface SavedReplyPickerProps {
  replies: SavedReply[];
  /** Fills the placeholders for this conversation; the picker shows the result. */
  fill: (body: string) => string;
  /** Called with the filled text. It fills the reply box for editing and never sends. */
  onChoose: (filledText: string, reply: SavedReply) => void;
  /** Called from the Manage link. The link is left out when absent. */
  onManage?: () => void;
  /** `popover` on a laptop, `sheet` on a phone. @default 'popover' */
  presentation?: 'popover' | 'sheet';
  /** Alt+1 to Alt+4 choose the first four replies (Ctrl+1 to Ctrl+4 on macOS). @default true on a popover, always off on a sheet */
  shortcuts?: boolean;
  /** The modifier of the shortcuts. Detected from the platform by default. */
  shortcutModifier?: 'alt' | 'ctrl';
  labels?: SavedReplyPickerLabels;
  /** Draws three skeleton rows. */
  loading?: boolean;
  /** The reply box. Choosing a reply, or Escape, moves focus there when given. Otherwise focus returns to the button. */
  composerRef?: RefObject<HTMLElement>;
}

export interface SavedReplyPlaceholder {
  /** The text inserted, with braces: "{first name}". */
  token: string;
  /** The insert button's text: "first name". */
  label: string;
}

export interface SavedReplyManagerLabels {
  newReply?: string;
  limitReached?: string;
  name?: string;
  message?: string;
  save?: string;
  delete?: string;
  insert?: string;
  /** The list's accessible name. @default 'Saved replies' */
  list?: string;
  /** Said when a reply is moved by keyboard, with `{position}`. @default 'Moved to position {position}' */
  moved?: string;
  /** The word for placeholders, with `{label}`. @default 'placeholder: {label}' */
  placeholder?: string;
  /** The uses text, with `{count}`. @default '{count}×' */
  uses?: string;
  empty?: string;
}

export interface SavedReplyManagerProps {
  replies: SavedReply[];
  /** The reply being edited. Absent: a new reply. */
  selectedId?: string;
  onSelect: (id: string) => void;
  /** Called once per drop or keyboard move with the new order of IDs. */
  onReorder: (ids: string[]) => void;
  onNew: () => void;
  onSave: (reply: { id?: string; name: string; body: string }) => void;
  onDelete?: (id: string) => void;
  /** The buttons that insert placeholders. */
  placeholders: SavedReplyPlaceholder[];
  /** Fills the message with sample data for the preview. */
  preview: (body: string) => string;
  /** The preview's label, for example "Preview for Achieng". */
  previewLabel?: string;
  /** The most characters of a name and a message, and the most replies. Defaults 40, 1000 and 50. */
  limits?: { name: number; body: number; count: number };
  saving?: boolean;
  error?: string;
  labels?: SavedReplyManagerLabels;
}
