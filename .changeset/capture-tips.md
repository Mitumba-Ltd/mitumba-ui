---
'@mitumba/ui': minor
---

Add `CaptureTips`: a box shown before a selfie, with a 64 x 78 oval holding a 36 px `face` icon in `greenDark` on a 3 px dashed `green` border, and a `ul` of short `tips`, each with an 18 px `check` in `greenDark` and its text in `textPrimary`. The box is `background`, radius `card`, padding `lg` x `lgPlus`, gap `lg`; the tips have gap `sm` and a `md` gap to their tick. The oval and icons are `aria-hidden` and the box takes an `aria-label`. The tips are 14 px at line height 1.3, as in the chosen design. Display only: it never touches the camera. ui-request: capture-tips
