import type { SxProps, Theme } from '@mui/material/styles'

export type SocialNetwork = 'instagram' | 'facebook' | 'x' | 'whatsapp' | 'tiktok'

export interface SocialLinkProps {
  /** The network whose official mark is drawn. */
  network: SocialNetwork
  /** The profile or page address. Rendered as a plain anchor, so it works with JavaScript off. */
  href: string
  /** The accessible name, for example "Mitumba on Instagram". The mark itself is hidden from assistive technology. */
  label: string
  /** `default` is a 44 px target with a 24 px mark. `compact` is a 36 px target with a 20 px mark. @default 'default' */
  size?: 'default' | 'compact'
  /** `neutral` draws the mark in body text colour. `brand` draws it in the action green. Both hold 4.5:1 on white. @default 'neutral' */
  tone?: 'neutral' | 'brand'
  /** Opens in a new tab. Adds `rel="noopener noreferrer"`. @default true */
  external?: boolean
  sx?: SxProps<Theme>
}

/** The props of a per-network link: the network is fixed by the component. */
export type NetworkLinkProps = Omit<SocialLinkProps, 'network'>
