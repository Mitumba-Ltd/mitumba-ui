import type React from 'react'

export interface SettingsHubCard {
  id: string
  title: string
  /** One line of state, for example "2 addresses". */
  summary?: string
  /** A Material Symbol name. */
  icon: string
  href: string
  /** For example "Add a phone". Text, so it is read with the card. */
  badge?: string
  /** Opens elsewhere: marked with an arrow and `rel`. */
  external?: boolean
}

export interface SettingsHubProps {
  groups: Array<{ id: string; title: string; cards: SettingsHubCard[] }>
  linkComponent?: React.ElementType
  /** The accessible name of the external-link mark, for example "Opens in a new tab". */
  externalLabel?: string
}
