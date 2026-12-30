---
'@mitumba/ui': minor
---

Add `AccountMenuPanel` (signed in and signed out), `NotificationsPanel`, `SavedPanel` and `SearchPanel` for the shell header. The first three are popovers on a laptop and bottom sheets on a phone, with loading, error and empty states. `SearchPanel` is a non-modal listbox that keeps focus in the field and works with `aria-activedescendant`. ui-request: header-panels
