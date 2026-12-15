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
} as const
