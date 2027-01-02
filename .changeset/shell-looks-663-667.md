---
'@mitumba/ui': minor
---

feat(ui): four opt-in shell looks, nothing changes unless a prop is set. ui-request: shell-market-note, shell-categories-sections, shell-notifications-leads, search-suggest-panel.

- `MarketChooser` `notePlacement="header"` draws the note under the title (and moves the close control into the title row on the sheet); the dialog is described by the note in both placements (#663).
- `MegaMenuHeader` `menuLayout="sections"`, `featured` (two photo cards), and `MegaMenuCategory.subtitle` / `icon` for the phone drawer (#664).
- `NotificationItem look="panel"`: story and tests for `lead` photo, initials and icon with `timeLabel`; panel initials are 14 px, 700 (#665).
- `SearchPanel` `typedLook="rows"` draws the typed state as the same rows as `SearchSuggest` (#667).
