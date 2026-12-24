---
'@mitumba/ui': minor
---

EmptyState: the console's empty and all-done panels. The new `card` variant is a white 18 px card (padding 48 x 32 px, `cardPadding` 'snug' 44 x 32 px or 'phone' 28 x 20 px) and `plain` is the same content without a card. Both take a decorative `media` (a 64 px green tile with an icon, or up to three fanned photos), a 20 or 21 px Manrope title that is a heading (h2 unless `titleLevel` says otherwise), one 13 px line and up to two actions: `action` (the existing object, or the caller's button) and an opt-in `secondaryAction`, in that order, wrapping with a 10 px gap. The standard, compact and elevated variants are unchanged. ui-request: empty-state-actions
