---
'@mitumba/ui': minor
---

Add `StatusPanel`: a centred result or wait. A round status icon (68 px, 60 px under `md`, or `iconSize`) tinted by `tone` (`done` = `greenLight` + `greenDark`, `info` = `infoLight` + `infoDark`, `warn` = `warningLight` + `warningText`, `error` = `errorLight` + `errorDark`, `earth` = `earthLight` + `earthDark`) with a Material Symbols glyph at 52% of the circle (`verified` is filled), or `icon="spinner"` for a ring at 55% of the circle; `shape="rounded"` draws a 64 px square with radius `cardLg`. Then the title (`textStyles.headline`, `textStyles.headlineSm` under `md`, `mdPlus` under the icon, level set by `titleLevel`, default 2), a `textStyles.bodyLg` description in `textSecondary`, optional `children`, and `actions` stacked full width with gap `base`. It is `role="status"` (polite) or `role="alert"`, the icon is `aria-hidden`, and focus moves to the title when the panel appears. ui-request: status-panel
