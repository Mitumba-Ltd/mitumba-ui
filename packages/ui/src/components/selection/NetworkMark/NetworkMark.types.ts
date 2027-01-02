export interface NetworkMarkProps {
  /** The network's display name (for example `Market.payments.networks[].label`). The mark text is derived from it. */
  label: string
  /** The brand id the network lists (`Market.payments.networks[].mark`). It picks the tone: the same id always gets the same one. Omit to use the label. */
  mark?: string
  /** Tile side in px. Default 44, the size `PayoutMethodPicker` gives a mark. */
  size?: number
}
