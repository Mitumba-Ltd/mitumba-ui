export interface ShareLinkBoxProps {
  /** Small label above the link. Example: "Your shop's link". */
  label: string
  /** The full address, shown as selectable text. The component never builds it. */
  url: string
  /** Text of the copy button. Example: "Copy". */
  copyLabel: string
  /** Text of the share button. Example: "Share". */
  shareLabel: string
  /** Announced politely after a copy. Example: "Link copied". */
  copiedAnnouncement: string
  /** Called after the address is copied to the clipboard. */
  onCopy?: () => void
  /** Called on Share (the app uses the system share sheet). When omitted and `navigator.share` is missing, the Share button is hidden. */
  onShare?: () => void
}