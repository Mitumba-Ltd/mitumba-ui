import { useTheme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'

const { colors } = tokens

/** The colours the status components draw in the light and the dark theme (the dark theme follows `theme.palette.mode`). */
export interface StatusPalette {
  dark: boolean
  text: string
  textSecondary: string
  surface: string
  page: string
  sunken: string
  divider: string
  border: string
  okText: string
  okBg: string
  warnText: string
  warnBg: string
  badText: string
  badBg: string
  muteBg: string
  barOk: string
  barWarn: string
  barBad: string
  barInfo: string
  barNone: string
}

const light: StatusPalette = {
  dark: false,
  text: colors.textPrimary,
  textSecondary: colors.textSecondary,
  surface: colors.surface,
  page: colors.background,
  sunken: colors.backgroundSunken,
  divider: colors.divider,
  border: colors.border,
  okText: colors.successDark,
  okBg: colors.successLight,
  warnText: colors.warningText,
  warnBg: colors.warningLight,
  badText: colors.errorDark,
  badBg: colors.errorLight,
  muteBg: colors.chipSold,
  barOk: colors.green,
  barWarn: colors.warning,
  barBad: colors.error,
  barInfo: colors.info,
  barNone: colors.border,
}

const dark: StatusPalette = {
  dark: true,
  text: colors.statusTextDark,
  textSecondary: colors.statusTextSecondaryDark,
  surface: colors.surfaceDark,
  page: colors.backgroundDark,
  sunken: colors.sunkenDark,
  divider: colors.statusBorderDark,
  border: colors.statusBorderDark,
  okText: colors.statusOkDark,
  okBg: colors.statusOkBgDark,
  warnText: colors.statusWarnDark,
  warnBg: colors.statusWarnBgDark,
  badText: colors.statusBadDark,
  badBg: colors.statusBadBgDark,
  muteBg: colors.statusMuteBgDark,
  barOk: colors.green,
  barWarn: colors.warning,
  barBad: colors.statusBarBadDark,
  barInfo: colors.statusBarInfoDark,
  barNone: colors.statusBorderDark,
}

export function useStatusPalette(): StatusPalette {
  return useTheme().palette.mode === 'dark' ? dark : light
}
