---
'@mitumba/ui': minor
---

Add the strip look to `MitumbaBanner` with `appearance="strip"` (the default, `'banner'`, is unchanged), and make `title` optional. The strip: a row, items at the top, gap `mdPlus`, padding `base` x `basePlus`, radius `control`, with a filled 20 px icon 1 px low, the text (`children`, Open Sans 600 14 px at line-height 1.45, `flex: 1`) and an optional underlined action (`actionLabel`, `onAction`; 700 14 px, 3 px underline offset, no wrap, a 48 px hit area). Tones: `error` (`errorLight`, `errorDark`, `error`), `info` (`infoLight`, `infoDark`, `info`), `success` (`greenLight`, `greenDark`, `check_circle`), `warning` (`warningLight`, `warningText`, `schedule`); `icon` may be a Material Symbols name such as `link_off`. The error strip is `role="alert"`, the others `role="status"`; the strip has no title and no close button. ui-request: inline-notice
