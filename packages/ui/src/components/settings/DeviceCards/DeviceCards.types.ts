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
  labels: { connect: string; disconnect: string; soon: string; connected: string }
}
