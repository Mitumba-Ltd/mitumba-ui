export interface SegmentedTab {
  value: string
  label: string
  /** A leading Material Symbols icon name, drawn 17 px. */
  icon?: string
  /** A number after the label ("Needs you 5"). 0 is shown. */
  count?: number
  disabled?: boolean
}

export interface SegmentedTabsProps {
  tabs: SegmentedTab[]
  value: string
  onChange: (value: string) => void
  /** The accessible name of the control, for example "Period". */
  label: string
  /** 'pill' is the small sort pill: a rounded light track, 32 px segments in the heading font, the chosen one white with green text. 'track' (a sunken track with a raised white thumb) or 'ink' (the default: a white bordered track with an ink thumb). */
  appearance?: 'track' | 'ink' | 'pill'
  /** The segment height in px: 28, 30 (default) or 34. */
  size?: 28 | 30 | 34
  /** Segments share the width. With `appearance="track"` this is the phone look: a flat track and a lighter thumb shadow. */
  fullWidth?: boolean
  /** Show the count only on the selected tab, in the warning text colour. Default false: shown on every tab. */
  countOnSelectedOnly?: boolean
  /** 'tabs': a tablist whose tabs control panels (see `panelId`). 'switch' (default): a radio group with no panels. */
  mode?: 'tabs' | 'switch'
  /** With `mode="tabs"`, the id of the panel each tab controls. Defaults to `${value}-panel`. */
  panelId?: (value: string) => string
  /** The ink look without the white bordered track: segments sit on the page, unchosen ones on the page background. */
  trackless?: boolean
}
