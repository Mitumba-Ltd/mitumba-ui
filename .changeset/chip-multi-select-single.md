---
'@mitumba/ui': minor
---

ChipMultiSelect: a single-choice mode. `selection="single"` makes the chips a radio group (`role="radiogroup"`, `role="radio"` with `aria-checked`, arrow keys move and choose, one tab stop) where picking a chip clears the other and picking the chosen chip does nothing; `value` can be a string or a one-item array and `onChange` gets a one-item array. `rounding="rounded"` draws 12 px corners instead of pills and `textSize="sm"` draws 13.5 px text, weight 700 when on, with a 16 px check. An option can be `disabled`: in a single choice it draws quietly, for a value that is locked out. The default multi-select is unchanged. ui-request: chip-multi-select-single
