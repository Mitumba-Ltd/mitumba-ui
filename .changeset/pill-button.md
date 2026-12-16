---
'@mitumba/ui': minor
---

`MitumbaPrimaryButton`: add the pill look. New `variant="greenDark"` (greenDark fill, white `textStyles.button` text, 52 px by default) and new optional props `height` (44, 48 or 52; radius is half the height, padding 0 `xxl`, 20 px icons `mdPlus` from the text, a 48 px hit area), `type` (default `'button'`) and `href` (renders an anchor). `variant="outline"` with a `height` is the white second pill (1px `border`, `textPrimary`). In the pill look `disabled` keeps the button focusable with `aria-disabled` (fill `backgroundSunken`, text `disabledText`), `loading` shows a 20 px spinner before the text and keeps the label, focus shows a 2 px `greenDark` outline at a 2 px offset, and the spinner stops under `prefers-reduced-motion`. Existing variants and sizes are unchanged. Storybook now loads Manrope and Open Sans for `tokens.typography.fontFamilies`. ui-request: pill-button
