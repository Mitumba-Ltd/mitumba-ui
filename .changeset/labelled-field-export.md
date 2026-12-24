---
'@mitumba/ui': minor
---

LabelledField: the label-above wrapper that MitumbaTextField uses, exported for other controls (a select, a phone input, a code input). A label, a help line (hidden while there is an error) and an error line in an always-rendered polite live region, with the same look as the text field. Ids for the help and error lines default to `<htmlFor>-help` and `<htmlFor>-error` so a control can point its aria-describedby at them. `density` is default, compact or cell. MitumbaTextField is unchanged. ui-request: labelled-field-export
