import GlobalStyles from '@mui/material/GlobalStyles'
import type { Theme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'

/** The thumb colours, at rest, under the pointer and while dragged. The track is always transparent. */
export interface ScrollbarColors {
  thumb: string
  thumbHover: string
  thumbActive: string
}

/** Light surfaces: the border, disabled-text and secondary-text tokens. */
export const scrollbarColorsLight: ScrollbarColors = {
  thumb: tokens.colors.border,
  thumbHover: tokens.colors.textDisabled,
  thumbActive: tokens.colors.textSecondary,
}

/** Dark surfaces: the same three tokens in the opposite order, so the thumb stays readable. */
export const scrollbarColorsDark: ScrollbarColors = {
  thumb: tokens.colors.textSecondary,
  thumbHover: tokens.colors.textDisabled,
  thumbActive: tokens.colors.border,
}

export interface ScrollbarStylesOptions {
  /**
   * Selectors that keep the browser's own scrollbar, besides `html` and `body` (the page scroll), for example an app's
   * main scroll element (`'#console-main'`).
   */
  exclude?: readonly string[]
  /** `'dark'` uses the dark thumb colours. Default `'light'`. */
  mode?: 'light' | 'dark'
  /**
   * `'native'` (default) styles only for a fine pointer that can hover (a mouse or trackpad), so phones and tablets keep
   * their own overlay scrollbars. `'all'` styles every device.
   */
  touch?: 'native' | 'all'
}

/** The media query that keeps touch devices on their own scrollbars. */
export const FINE_POINTER_QUERY = '@media (hover: hover) and (pointer: fine)'

/**
 * Thin, token-coloured scrollbars for every inner scroll area (menus, drawers, sheets, docks, lists, shelves). The page
 * itself keeps the browser's scrollbar: `html`, `body` and every `exclude` selector are left alone. Firefox, and Chromium
 * from 121, read `scrollbar-width` and `scrollbar-color`; Safari, which has no `scrollbar-color`, gets the
 * `::-webkit-scrollbar` rules instead. Colours only change on hover (no transition, so reduced motion has nothing to
 * respect), the bar never changes size (no layout shift), and scrolling and focus are untouched.
 *
 * Returns a style object for MUI `GlobalStyles` or a `MuiCssBaseline` style override.
 */
export function scrollbarStyles(options: ScrollbarStylesOptions = {}): Record<string, unknown> {
  const { exclude = [], mode = 'light', touch = 'native' } = options
  const colors = mode === 'dark' ? scrollbarColorsDark : scrollbarColorsLight
  const scope = `*:not(html):not(body)${exclude.map((selector) => `:not(${selector})`).join('')}`
  const rules: Record<string, unknown> = {
    ':root': {
      '--scroll-thumb': colors.thumb,
      '--scroll-thumb-hover': colors.thumbHover,
      '--scroll-thumb-active': colors.thumbActive,
    },
    [scope]: {
      scrollbarWidth: 'thin',
      scrollbarColor: 'var(--scroll-thumb) transparent',
    },
    '@supports not (scrollbar-color: auto)': {
      [`${scope}::-webkit-scrollbar`]: { width: 8, height: 8 },
      [`${scope}::-webkit-scrollbar-track`]: { background: 'transparent' },
      [`${scope}::-webkit-scrollbar-thumb`]: {
        background: 'var(--scroll-thumb)',
        borderRadius: 9999,
        border: '2px solid transparent',
        backgroundClip: 'content-box',
      },
      [`${scope}::-webkit-scrollbar-thumb:hover`]: { background: 'var(--scroll-thumb-hover)', backgroundClip: 'content-box' },
      [`${scope}::-webkit-scrollbar-thumb:active`]: { background: 'var(--scroll-thumb-active)', backgroundClip: 'content-box' },
    },
    [`${scope}:hover`]: {
      scrollbarColor: 'var(--scroll-thumb-hover) transparent',
    },
  }
  return touch === 'all' ? rules : { [FINE_POINTER_QUERY]: rules }
}

export type MitumbaScrollbarsProps = Omit<ScrollbarStylesOptions, 'mode'> & {
  /** Overrides the theme's `palette.mode`. */
  mode?: 'light' | 'dark'
}

/**
 * The shared scrollbar look as a global style. Render it once, inside the theme provider. The colour mode follows
 * `theme.palette.mode` unless `mode` is given.
 */
export function MitumbaScrollbars({ mode, ...options }: MitumbaScrollbarsProps) {
  return <GlobalStyles styles={(theme: Theme) => scrollbarStyles({ ...options, mode: mode ?? theme.palette.mode })} />
}
