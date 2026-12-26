export interface PersonChipProps {
  /** The other person's name. */
  name: string;
  /** Initials drawn in the chip's avatar. */
  initials: string;
  /** Opens the caller's sheet about the person. */
  onClick: () => void;
  /** Whether that sheet is open. @default false */
  expanded?: boolean;
  /** Accessible name. @default `About ${name}` */
  ariaLabel?: string;
  /** The text shown after the avatar. @default the first word of `name` */
  label?: string;
}
