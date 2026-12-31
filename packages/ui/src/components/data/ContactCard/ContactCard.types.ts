export interface ContactCardProps {
  /** The card's title, for example "Buyer and delivery" or "Buyer". */
  title: string
  /** The person's or business's name. */
  name: string
  /** A line under the name, for example "Lakeside, buying since 2024". Never a phone number unless the caller passes it here. */
  line?: string
  /** One or two letters for the avatar. */
  initials?: string
  /** 'circle' (a person) or 'square' (a business), and its tint: 'sunken' (grey) or 'info' (blue). Defaults to a grey circle. */
  avatar?: { shape?: 'circle' | 'square'; tone?: 'sunken' | 'info' }
  /** The Message control: a link when `href` is set, otherwise a button. The card never opens a chat itself. */
  message?: { label?: string; href?: string; onClick?: () => void }
  /** Where the parcel goes: an icon, the place's name and an address. Left out when absent. */
  place?: { icon: string; name: string; address?: string }
  /** The title's heading level. Defaults to 2. */
  titleLevel?: 2 | 3
  /**
   * `details` draws the chosen buyer delivery card: the title, then `name` in bold with `lines` under it (an address, opening hours);
   * no avatar, no Message control, no place box. `initials` and `avatar` are ignored. Default `contact` unchanged.
   * @default 'contact'
   */
  look?: 'contact' | 'details'
  /** `details`: lines under the name. The last one is drawn in `textSecondary`. */
  lines?: string[]
}
