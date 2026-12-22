---
'@mitumba/ui': minor
---

Add `PayoutMethodPicker`: a radio list of ways to be paid (`radiogroup` named by `aria-label`, one tab stop, arrows move and choose, Space chooses). Each row shows a 44 px `mark` with an optional tint, a `title` and a `description` line and a 22 px radio; the chosen row has a 2px `greenDark` border, a `greenTint` fill and an 11 px dot, and shows its `children` (for example a phone field) under it. An optional `more` row (a dashed button with a 48 px hit area) and a `note` drawn as an info notice with a `badge` icon sit under the list. The component holds no provider, country or name. ui-request: payout-method-picker
