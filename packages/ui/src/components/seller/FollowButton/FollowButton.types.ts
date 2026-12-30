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
  /** `sm`: 36 px. `md`: 44 px. @default 'md' */
  size?: 'sm' | 'md'
  /** The shop's name, added to the accessible name ("Follow Wanjiru Vintage"). */
  shopName?: string
  labels: { follow: string; following: string; unfollow: string }
}
