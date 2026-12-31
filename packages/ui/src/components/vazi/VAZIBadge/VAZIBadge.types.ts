export interface VAZIBadgeProps {
  /** Size of the badge. Defaults to 'medium'. */
  size?: 'small' | 'medium'
  /**
   * `chip` (the default) is the peach chip with a sparkle. `flag` is the marketplace look: a white 24 px pill with a soft shadow
   * and the word VAZI spaced at 1.5 px, no sparkle, for the corner of a photo or a page title.
   * @default 'chip'
   */
  appearance?: 'chip' | 'flag'
}
