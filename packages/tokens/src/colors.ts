export const colors = {
  // Brand
  green: '#3D9A52',
  greenLight: '#EAF5EC',
  greenDark: '#2C7A3E',
  earth: '#A06235',
  earthLight: '#F5EDE5',
  earthDark: '#7D4A24',

  // Neutrals
  white: '#FFFFFF',
  background: '#F7F7F5',
  backgroundDark: '#121210',
  surface: '#FFFFFF',
  surfaceDark: '#1E1E1C',
  divider: '#EAEAE7',
  border: '#D9D9D5',

  // Text
  textPrimary: '#1A1A18',
  textSecondary: '#6B6B65',
  textDisabled: '#ADADA8',
  textOnGreen: '#FFFFFF',
  textOnEarth: '#FFFFFF',

  // Semantic
  success: '#3D9A52',
  successLight: '#EAF5EC',
  successDark: '#2C7A3E',
  error: '#D93025',
  errorLight: '#FCECEB',
  errorDark: '#A52714',
  warning: '#E67E22',
  warningLight: '#FEF3E2',
  warningDark: '#D35400',
  info: '#2E86C1',
  infoLight: '#E8F4FD',
  infoDark: '#1B4F72',

  // STI Score
  stiTrusted: '#3D9A52',
  stiGood: '#2E86C1',
  stiAtRisk: '#E67E22',
  stiFlagged: '#D93025',
  stiSuspended: '#6B6B65',

  // Onboarding and console designs
  /** A deeper brand green for pressed states and dark bands. */
  greenDeep: '#23633A',
  /** A sunken neutral below `background`: skeletons, track fills, quiet chips. */
  backgroundSunken: '#EFEFEA',
  /** Icons, dividers' marks and decoration only. 2.8:1 on white, so never body text. */
  textTertiary: '#9A9A93',
  /** Warning text on `warningLight` or white (AA). `warningDark` is for icons and fills. */
  warningText: '#A04A06',
  /** The fill of a chosen option card. */
  greenTint: '#F6FBF7',
  /** The border of a finished tile. */
  successBorder: '#BFE0C7',
  /** The border of a warning notice. */
  warningBorder: '#F6D3A8',
  /** A waiting step in a progress meter. */
  infoSoft: '#8CC0E3',
  /** Unchecked radio and checkbox outlines (3:1 on white, as controls need). */
  controlBorder: '#8E8E86',
  /** Text on a disabled filled button. */
  disabledText: '#77776F',
  /** The light stop of a skeleton shimmer. */
  shimmer: '#F4F4F1',

  // Seller console designs
  /** The border of a danger outline button, an urgent strip and a danger card. */
  errorBorder: '#F2B8B2',
  /** The border of an overdue card on a board (one step warmer than `errorBorder`). */
  overdueBorder: '#F3B8B2',
  /** The fill of a Sold chip. */
  chipSold: '#ECECE8',
  /** The fill of a Removed chip. */
  chipRemoved: '#F1F1ED',
  /** The track of the phone segmented control. */
  segmentTrack: '#EAEAE5',
} as const
