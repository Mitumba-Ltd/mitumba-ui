export interface IconProps {
  /** Material Symbols Rounded ligature name, for example `refresh`. The app loads the font. */
  name: string
  /** Size in px. Defaults to 20. */
  size?: number
  /** Accessible name. When set, the icon is announced as an image with this name; when omitted it is decorative (hidden from assistive tech). */
  label?: string
  /** Draw the filled glyph. Defaults to the outlined glyph. */
  filled?: boolean
}