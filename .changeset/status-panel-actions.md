---
'@mitumba/ui': minor
---

Add `actionsLayout` to `StatusPanel` (default `'stack'`, unchanged). `'inline'` puts the actions in a centred row from 600 px, the first (primary) at its own width and the rest as links beside it, gap `lgPlus` (18 px); under 600 px it is the full-width button with the link centred under it, gap 16 px. DOM order is screen order. ui-request: status-panel-actions
