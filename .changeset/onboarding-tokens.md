---
'@mitumba/tokens': minor
---

Add tokens for the onboarding and console designs. All additions; nothing existing changes.

- `typography.fontFamilies`: `heading` (Manrope) and `body` (Open Sans). Apps load both fonts. `typography.fontFamily` (Nunito) is unchanged.
- `typography.textStyles`: complete text styles (family, size, weight, line height, letter spacing): `display`, `headline`, `headlineSm`, `title`, `titleSm`, `bodyLg`, `input`, `button`, `body`, `label`, `buttonSm`, `bodySm`, `caption`, `eyebrow`, `micro`. Exports the `TextStyle` type.
- `radius`: `control` (14), `card` (18), `cardLg` (20), `dialog` (26), `frame` (28).
- `spacing`: `mdPlus` (10), `basePlus` (14), `lgPlus` (18), `xxlPlus` (28), `xxxlPlus` (40).
- `colors`: `greenDeep`, `backgroundSunken`, `textTertiary` (decoration only, below AA for text) `warningText` (AA on white and `warningLight`), `greenTint`, `successBorder`, `warningBorder`, `infoSoft`, `controlBorder` (3:1 on white), `disabledText` and `shimmer`.
- `shadows`: `hairline`, `frame`, `frameCompact`, `dialog`, `actionBar`, `fab`, `raised`, `popover`.
