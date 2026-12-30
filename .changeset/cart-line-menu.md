---
'@mitumba/ui': minor
---

Extend `CartItem` for the chosen cart line: `menu` and `onMenuSelect` (a three-dot menu in place of the close button), `estimateLabel`, `quantityControl="stepper"` capped at `maxQuantity` with `atLimitLabel`, `state` (`removed` or `saved` with `stateLabel`, `onUndo`, `undoLabel`) and `dimmed`. Without them the card is unchanged. ui-request: cart-line-menu
