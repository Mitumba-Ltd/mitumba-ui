export interface AccountChipProps {
  /** The person's display name. */
  name: string
  /** One letter for the avatar when there is no image. */
  initial: string
  /** An image for the avatar. Without it the avatar shows `initial`. */
  imageUrl?: string
  /** `onGreen` for the band: translucent white fill and border, white text. */
  tone?: 'default' | 'onGreen'
  /** Called when the chip is pressed; the app opens its menu. */
  onClick?: () => void
  /** `aria-expanded` of the menu the chip opens. */
  expanded?: boolean
  /** The accessible name, for example "Account menu". Required. */
  ariaLabel: string
}
