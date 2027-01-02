# @mitumba/tokens

## 0.11.0

### Minor Changes

- dfd87d1: `sizes.actionTall` (48), `sizes.emptyIconHolder` (80) and `sizes.emptyBodyMax` (420) for the signed-out and no-match states.

## 0.10.0

### Minor Changes

- c9f3638: `sizes.chipHeight`, `sizes.chipHeightLg` and `sizes.categoryTileMin` for the search page and empty cart.

## 0.9.0

### Minor Changes

- cf804e6: `colors.scrim` (the dim behind a sign-in card) and `typography.fontSizes.mdPlus` (17 px) and `sizes`: the fixed dimensions the search, follow and sign-in designs use (`tapTarget`, `avatarMd`, `avatarLg`, `suggestionThumb`, `searchField`, `searchBodyMax`, `followCompactMinWidth`, `followCompactHeight`, `signInCardWidth`, `signInCardIcon`, `tagHeight`, `tagPadX`).

## 0.8.0

### Minor Changes

- 5f0238c: Three colours the status page drew as plain values: `statusBarBadDark` (`#E5554A`, an outage day on dark), `statusBarInfoDark` (`#4A9AD4`, a maintenance day on dark) and `textOnActionPrimaryDark` (`#0E1A11`, text on the dark theme's primary button).

## 0.7.0

### Minor Changes

- 88b85c9: AA semantic action colours. `@mitumba/tokens` adds `actionPrimary` (`#2C7A3E`, 5.3:1 with white), `actionPrimaryHover` (7.2:1), `actionPrimaryActive` (9.8:1) and `textOnActionPrimary`, with a contrast test over every pair. `MitumbaPrimaryButton` variants `primary` and `success` now draw them by default instead of brand `green` (3.5:1 with white text). The disabled label stays the documented exception. Issue #269. ui-request: action-colours

## 0.6.0

### Minor Changes

- 20c7219: The dark theme colour set: `sunkenDark`, `textOnDark`, `textSecondaryOnDark`, `dividerDark`, `borderDark`, `accentOnDark`, `accentBgDark`, `errorOnDark`, `errorBgDark`, `warningOnDark`, `checkCardDark`, the status page set (`statusTextDark`, `statusTextSecondaryDark`, `statusBorderDark`, `statusOkDark`, `statusWarnDark`, `statusBadDark`, `statusInfoDark`, `statusOkBgDark`, `statusWarnBgDark`, `statusBadBgDark`, `statusInfoBgDark`, `statusMuteBgDark`) and the hero bands (`heroMute`, `heroOkDark`, `heroWarnDark`, `heroBadDark`, `heroMuteDark`). `accentBgDark` and `errorBgDark` are 8-digit hex with alpha. Issue #633. ui-request: dark-theme-tokens

## 0.5.0

### Minor Changes

- 81eea0c: Add `typography.fontSizes.smPlus` (13) and `basePlus` (15), the half-steps the marketplace shell designs use for captions and row labels.
- 57f17b4: Add `radius.thumb` (10), the corner of the 56 px thumbnails in the shell's saved and mini-cart lists.

## 0.4.0

### Minor Changes

- e97640a: Add the seller console colours (`errorBorder`, `overdueBorder`, `chipSold`, `chipRemoved`, `segmentTrack`) and shadows (`thumb`, `thumbPhone`, `cardSoft`, `currentStep`, `dialogConsole`, `drawer`).

## 0.3.0

### Minor Changes

- ab4ba00: Add tokens for the onboarding and console designs. All additions; nothing existing changes.
  - `typography.fontFamilies`: `heading` (Manrope) and `body` (Open Sans). Apps load both fonts. `typography.fontFamily` (Nunito) is unchanged.
  - `typography.textStyles`: complete text styles (family, size, weight, line height, letter spacing): `display`, `headline`, `headlineSm`, `title`, `titleSm`, `bodyLg`, `input`, `button`, `body`, `label`, `buttonSm`, `bodySm`, `caption`, `eyebrow`, `micro`. Exports the `TextStyle` type.
  - `radius`: `control` (14), `card` (18), `cardLg` (20), `dialog` (26), `frame` (28).
  - `spacing`: `mdPlus` (10), `basePlus` (14), `lgPlus` (18), `xxlPlus` (28), `xxxlPlus` (40).
  - `colors`: `greenDeep`, `backgroundSunken`, `textTertiary` (decoration only, below AA for text) `warningText` (AA on white and `warningLight`), `greenTint`, `successBorder`, `warningBorder`, `infoSoft`, `controlBorder` (3:1 on white), `disabledText` and `shimmer`.
  - `shadows`: `hairline`, `frame`, `frameCompact`, `dialog`, `actionBar`, `fab`, `raised`, `popover`.

## 0.2.1

### Patch Changes

- 5ef87fd: chore: add repository, homepage, and bugs metadata to package manifests so npm OIDC trusted publishing can generate and validate sigstore provenance.

## 0.2.0

### Minor Changes

- 00ad03c: feat(tokens): add dark mode colors, z-index scale, motion tokens
  - Add backgroundDark and surfaceDark color tokens
  - Add zIndex scale (base → max)
  - Add motion tokens (durations, easings, transitions)
  - Comprehensive test rewrite
  - AuthPage + SellerOnboardingPage use new dark mode tokens
  - Fix CONTRIBUTING.md breakpoints table

## 0.1.4

### Patch Changes

- Extraordinary Lead Engineer overhaul of the VAZI (AI Stylist) suite.
  - Redesigned VAZIOutfitCard with high-depth collage architecture and tactile physics.
  - Overhauled VAZIBadge with glassmorphism and AI-inspired animations.
  - Engineered systematic grid logic for VAZIFeedSection and Recommendation panels.
  - Fixed Chromatic CI build path and NPM publish settings.

## 0.1.3

### Patch Changes

- Fix Chromatic CI build path and script resolution for monorepo compatibility.
  - Switched to direct npm workspace build for Storybook to ensure artifact isolation.
  - Updated GitHub workflow to target the specific build-storybook task.

## 0.1.2

### Patch Changes

- Premium Lead Engineer overhaul of the Banner & Notification suite.
  - Engineered MitumbaBanner high-fidelity primitive with status-aware top borders.
  - Refactored OfflineBanner with automated connection detection logic.
  - Redefined EscrowStatusBanner for absolute marketplace benchmark parity.

## 0.1.1

### Patch Changes

- Initial Lead Engineer overhaul including:
  - Premium 'Extraordinary' redesign of Foundation, Layout, Navigation, Feedback, and Selection suites.
  - High-fidelity Pinterest-level Listing and Glass components.
  - Automated Visual Regression (Chromatic) and CI/CD pipelines.
  - Standardized 'Lead Engineer' Storybook documentation.
