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
  groups: Array<{ id: string; title?: string; cards: SettingsHubCard[] }>
  /**
   * `default` is the grouped list of round-icon cards. `marketplace` is the chosen settings hub: a 12 px icon tile, a 15 px title and a
   * 13.5 px line; one column of cards on a phone, three columns of tiles with the icon above the text from 900 px. A group
   * without a `title` has no heading.
   * @default 'default'
   */
  appearance?: 'default' | 'marketplace'
  linkComponent?: React.ElementType
  /** The accessible name of the external-link mark, for example "Opens in a new tab". */
  externalLabel?: string
}
