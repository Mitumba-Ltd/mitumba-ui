export interface HeldMoneyNoticeProps {
  /** Whole major units. Shown with the money format of the nearest `MitumbaFormatProvider` (currency code and locale); the component takes no currency. */
  amount: number
  /** A sentence with an `{amount}` marker, for example "{amount} is waiting. Verify your identity to get paid." The amount is drawn bold. */
  heading: string
  /** The second line. Example: "Your money is held safely until then, never lost. It takes about 2 minutes." */
  description: string
  /** Text of the action. Example: "Verify my identity". */
  actionLabel: string
  /** Called when the action is pressed. The notice is not dismissable; the app stops rendering it. */
  onAction: () => void
  /** Phone layout: stacked, with a full-width action. Defaults to following the `md` breakpoint (900 px). */
  compact?: boolean
}
