---
'@mitumba/ui': minor
---

Add `HeldMoneyNotice`: a `role="status"` card saying money is held until something is done. A 24 px `account_balance_wallet` icon in `warningText`, the `heading` in `textStyles.bodyLg` at weight 700 with its `{amount}` marker replaced by the amount in bold, in the money format of the nearest `MitumbaFormatProvider` (the component takes no currency), the `description` in `textStyles.bodySm` and `warningText`, and a 44 px `actionLabel` pill that calls `onAction`. Laptop: a row on `warningLight` with a 1px `warningBorder` border, radius `card`, padding `lg` x `lgPlus`, gap `basePlus`. `compact` (default: follows the `md` breakpoint) stacks it with a full-width action. The heading's line height is 1.35 and the description's 1.4, as in the chosen design. ui-request: held-money-notice
