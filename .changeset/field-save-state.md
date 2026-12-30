---
'@mitumba/ui': minor
---

Extend `LabelledField` with save feedback beside the field: `status` (`saving`, `saved` which fades after 3 seconds, `error`), `statusLabel`, `statusId` for the control's `aria-describedby`, and `knownValue` (a value filled from the account, drawn quietly). The status is a polite live region and never moves the field; without the props nothing changes. ui-request: field-save-state
