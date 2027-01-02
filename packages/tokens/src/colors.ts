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

  // Dark theme set (the account console and the status page)
  /** Sunken surface on dark, below `surfaceDark`. */
  sunkenDark: '#181816',
  /** Primary text on dark surfaces. */
  textOnDark: '#F4F4F1',
  /** Secondary text on dark surfaces. */
  textSecondaryOnDark: '#A8A8A2',
  /** Divider on dark surfaces. */
  dividerDark: '#2E2E2B',
  /** Border on dark surfaces. */
  borderDark: '#46463F',
  /** Brand accent (links, selected marks) on dark surfaces. */
  accentOnDark: '#5CBF72',
  /** The tint behind an accent on dark surfaces (18% alpha). */
  accentBgDark: '#3D9A522E',
  /** Error text and icons on dark surfaces. */
  errorOnDark: '#FF8A80',
  /** The tint behind an error on dark surfaces (16% alpha). */
  errorBgDark: '#D9302529',
  /** Warning text and icons on dark surfaces. */
  warningOnDark: '#F2A65A',
  /** A finished-check card on dark surfaces. */
  checkCardDark: '#1F3A27',

  // Status page, dark tints and hero bands
  /** Status text on dark: primary, secondary and border for the status page. */
  statusTextDark: '#F2F2EE',
  statusTextSecondaryDark: '#A9A9A2',
  statusBorderDark: '#3A3A36',
  /** Status colours on dark: operational, degraded, outage, information. */
  statusOkDark: '#5FBF75',
  statusWarnDark: '#F0A050',
  statusBadDark: '#F2766B',
  statusInfoDark: '#6FB4E6',
  /** Status tints behind those colours on dark: operational, degraded, outage, information, unknown. */
  statusOkBgDark: '#1C2B20',
  statusWarnBgDark: '#33261A',
  statusBadBgDark: '#3A1E1B',
  statusInfoBgDark: '#18283A',
  statusMuteBgDark: '#262623',
  /** Bar colours on dark for the outage and maintenance days of an uptime bar (the light bars use `error` and `info`; `green` and `warning` serve both themes). */
  statusBarBadDark: '#E5554A',
  statusBarInfoDark: '#4A9AD4',
  /** Text and icons on the dark theme's primary button (`statusOkDark` or `accentOnDark` fill). */
  textOnActionPrimaryDark: '#0E1A11',
  /** The grey hero band (light theme) for an unknown or maintenance state. */
  heroMute: '#55554F',
  /** Hero bands on dark: operational, degraded, outage, unknown. */
  heroOkDark: '#1F4A2B',
  heroWarnDark: '#6B3A0C',
  heroBadDark: '#6E1F17',
  heroMuteDark: '#3A3A36',
  // Semantic action roles (WCAG AA: every text and fill pair below is at least 4.5:1)
  /** The fill of a primary action. White text on it is 5.3:1. Brand `green` (3.5:1) stays for icons, large text and accents. */
  actionPrimary: '#2C7A3E',
  /** The fill of a primary action under the pointer. White text on it is 7.2:1. */
  actionPrimaryHover: '#23633A',
  /** The fill of a primary action while pressed. White text on it is 9.8:1. */
  actionPrimaryActive: '#1A4D2D',
  /** Text and icons on an action fill. */
  textOnActionPrimary: '#FFFFFF',
  /** The dim laid over a page behind a sign-in card or dialog (35% of the text black). */
  scrim: '#12121259',
} as const
