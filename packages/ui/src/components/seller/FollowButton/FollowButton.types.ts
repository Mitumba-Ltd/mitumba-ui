export interface FollowMenuItem {
  id: string
  label: string
  selected?: boolean
}

export interface FollowButtonProps {
  following: boolean
  onFollow: () => void
  onUnfollow: () => void
  /** Options in the Following menu, for example the alert level. Omitted: Following unfollows on a click. */
  menu?: FollowMenuItem[]
  onMenuSelect?: (id: string) => void
  /** When set, Follow calls this instead of `onFollow` (the app opens sign in). */
  signedOutPrompt?: () => void
  /** The change is on its way: the button is busy and ignores clicks. */
  pending?: boolean
  /**
   * `sm`: 36 px high, 96 px wide at least, 14 px text. `md`: 44 px. `compact`: the chosen shop-card button, 36 px high, 73 px wide
   * at least with 16 px padding and 13 px text; Following is a white pill with a 1.5 px grey outline and no tick (`sm` is unchanged).
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'compact'
  /** The shop's name, added to the accessible name ("Follow Wanjiru Vintage"). */
  shopName?: string
  labels: { follow: string; following: string; unfollow: string }
}
