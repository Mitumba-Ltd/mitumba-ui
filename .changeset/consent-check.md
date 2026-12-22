---
'@mitumba/ui': minor
---

Extend `MitumbaCheckbox` with `appearance="card"`: a label as a bordered card for a separate, explicit consent. Padding `basePlus` x `lg`, radius `xl`, a 24 px box with a white 18 px `check`; checked draws a 2 px `greenDark` border on `greenTint`, unchecked a 1 px `border` on white with a 2 px `controlBorder` box, `error` a 2 px `errorDark` border with the message under the card. The label is now a `ReactNode` (a string still works); links inside it do not toggle it. New props `appearance` (default `plain`, today's look), `error` and `id`. The paragraph is 14 px / 600 / 1.45 and the box radius 7, as in the chosen design. ui-request: consent-check
