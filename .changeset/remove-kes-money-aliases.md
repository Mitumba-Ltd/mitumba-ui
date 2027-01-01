---
'@mitumba/ui': minor
---

Breaking (0.x minor): the deprecated currency-named money props are removed; use the neutral names, which are now required where one of the two was. `PriceTag` and `CartItem` `priceKes` → `price`; `DeliveryBadge` `feeKes` → `fee`; `EscrowStatusBanner` `amountKes` → `amount`; `OrderCard` `totalKes` → `total`, `deliveryFeeKes` → `deliveryFee`; `OrderSummaryCard` `items[].amountKes` → `items[].amount`, `totalKes` → `total`; `VAZIOutfitCard`, `VAZIShowcase`, `VAZIFeedSection` and `CompleteThisLookPanel` `items[].priceKes` → `items[].price`, `totalPriceKes` → `totalPrice`. Amounts are still whole major units of the `MitumbaFormatProvider` currency, and output is unchanged for the neutral names. A test guards that no prop is named for a currency. ui-request: remove-kes-money-aliases
