const heading = '"Manrope", "Helvetica Neue", Arial, sans-serif'
const body = '"Open Sans", "Helvetica Neue", Arial, sans-serif'

/** A complete text style: use all five together. Sizes in px; letterSpacing in em. */
export interface TextStyle {
  fontFamily: string
  fontSize: number
  fontWeight: number
  lineHeight: number
  letterSpacing: string
  textTransform?: 'uppercase'
}
const style = (fontFamily: string, fontSize: number, fontWeight: number, lineHeight: number, letterSpacing = '0em', textTransform?: 'uppercase'): TextStyle =>
  (textTransform ? { fontFamily, fontSize, fontWeight, lineHeight, letterSpacing, textTransform } : { fontFamily, fontSize, fontWeight, lineHeight, letterSpacing })

export const typography = {
  fontFamily: '"Nunito", "Helvetica Neue", Arial, sans-serif',
  /** The onboarding and console designs: Manrope for headings, Open Sans for text. Apps load both. */
  fontFamilies: { heading, body },
  fontWeights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  fontSizes: {
    xs: 11,
    sm: 12,
    /** Half-steps the marketplace shell designs use, named after the step below. */
    smPlus: 13,
    base: 14,
    basePlus: 15,
    md: 16,
    /** Initials in a 44 px avatar. */
    mdPlus: 17,
    lg: 18,
    xl: 20,
    xxl: 22,
    xxxl: 26,
    display: 32,
  },
  lineHeights: {
    tight: 1.2,
    snug: 1.35,
    normal: 1.5,
    relaxed: 1.6,
  },
  letterSpacings: {
    tight: '-0.5px',
    normal: '0px',
    wide: '0.1px',
    wider: '0.3px',
    /** Small uppercase section headings of a menu. */
    sectionLabel: '0.06em',
  },
  /** The type scale of the onboarding and console designs, largest first. */
  textStyles: {
    display: style(heading, 36, 800, 1.15, '-0.02em'),
    headline: style(heading, 28, 800, 1.15, '-0.02em'),
    headlineSm: style(heading, 24, 800, 1.15, '-0.02em'),
    title: style(heading, 20, 800, 1.2, '-0.01em'),
    titleSm: style(heading, 17, 800, 1.2),
    bodyLg: style(body, 15, 500, 1.5),
    input: style(body, 15.5, 500, 1.2),
    button: style(body, 16, 700, 1),
    body: style(body, 14.5, 500, 1.45),
    label: style(body, 14, 700, 1.2),
    buttonSm: style(body, 14, 700, 1),
    bodySm: style(body, 13.5, 500, 1.45),
    caption: style(body, 13, 500, 1.4),
    eyebrow: style(heading, 12, 800, 1, '0.08em', 'uppercase'),
    micro: style(body, 11.5, 700, 1),
  },
} as const
