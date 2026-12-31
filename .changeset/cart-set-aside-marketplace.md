---
"@mitumba/ui": minor
---

Cart set-aside parts match the chosen `cart-saved` C and `cart-issues` C. `FoldedRow` gets `look="marketplace"` with `icon` and `photos`: a white 16 px card, a leading filled icon, the title and count, a stack of the saved pieces' photos while folded (64 px closed), and a chevron. `SetAsideList` gets `look="marketplace"` with `onSaveAll` and `saveAllLabel` ("Save all for later"): a dashed group with a block icon and the count in the title, and each `SetAsideItem` can draw its own row from `line` (photo, struck title and price when the tone is `error`, the reason as a pill, a message and an outlined action button); `node` is now optional. `CartItem` with `dimmed` set now hides the quantity control and the remove or menu control in both looks, because a piece that cannot be ordered has nothing to change; a line dimmed only because it is unpicked keeps them. `AddAddressModal` takes `initialValues` to start from an existing address, plus `title`, `subtitle` and `saveLabel` for an edit use. The defaults of the folded row, the list and the modal are unchanged.

ui-request: cart-set-aside
ui-request: add-address-modal
