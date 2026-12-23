---
'@mitumba/ui': minor
---

Add `ChipMultiSelect`: a labelled set of pill chips that each toggle on or off, for choosing several from a short list, with an optional `other` chip that reveals a labelled text field. A `group` named by `label`; each chip a `button` with `aria-pressed` and a 48 px hit area. A chip is 38 px high, padded 0 `basePlus`, radius `full`; off has a 1px `border` on white, on has a 2px `greenDark` border, a `greenLight` fill, `greenDark` text and a 17 px `check`. Chips wrap with gap `md`. `onChange` gets the new list in option order, with `other` (exported as `CHIP_MULTI_SELECT_OTHER`) last; `max` disables the chips that are off once reached; `helperText` and `error` sit under the chips as in the labelled field. The chip text is weight 600 at line height 1, as in the chosen design. ui-request: chip-multi-select
