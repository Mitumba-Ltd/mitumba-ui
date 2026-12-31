export interface DeviceCardProps {
  name: string
  placeLabel?: string
  lastActiveLabel: string
  /** This device: marked in text, and without a Sign out button. */
  current?: boolean
  /** A Material Symbol name. @default 'devices' */
  icon?: string
  onSignOut?: () => void
  busy?: boolean
  /**
   * `default` is today's card (the current device in a green frame). `marketplace` is the chosen Security devices list: every card is
   * white, the current device has a light green icon tile and a light green "This device" chip, and Sign out is a 36 px outlined pill.
   * @default 'default'
   */
  appearance?: 'default' | 'marketplace'
  labels: { thisDevice: string; signOut: string }
}

export interface LinkedAccountRowProps {
  /** The provider's name, from the app's data. */
  provider: string
  markUrl?: string
  state: 'connected' | 'available' | 'soon'
  detail?: string
  onConnect?: () => void
  /** Omitted on a connected row: Disconnect is not offered (the last way in). `blockedReason` then says why. */
  onDisconnect?: () => void
  /** For a connected row that cannot be disconnected, for example "This is your only way to sign in." */
  blockedReason?: string
  busy?: boolean
  /** `marketplace` look: the provider's letter in the tile (for example "G") when there is no `markUrl`. */
  mark?: string
  /**
   * `default` is a bordered card per provider. `marketplace` is a bare row for one shared card (put the rows in a bordered card and
   * they are divided by lines): a letter tile, Disconnect drawn in the error colour, and a "Coming soon" chip.
   * @default 'default'
   */
  appearance?: 'default' | 'marketplace'
  labels: { connect: string; disconnect: string; soon: string; connected: string }
}
