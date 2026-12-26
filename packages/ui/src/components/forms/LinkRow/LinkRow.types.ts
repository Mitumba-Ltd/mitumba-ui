export interface LinkRowProps {
  /** The link, shown without the scheme. */
  url: string;
  /** Called when Copy is pressed. Copying itself is the caller's. */
  onCopy: () => void;
  /** The action text. @default 'Copy link' */
  copyLabel?: string;
  /** The text for 2 seconds after copying, announced politely. @default 'Copied' */
  copiedLabel?: string;
}
