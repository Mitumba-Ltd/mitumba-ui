---
'@mitumba/ui': minor
---

MediaRow, MediaTable and MediaRowMenuButton: a divided list row with a leading photo, initials avatar, icon tile, custom mark or dashed add box, a title with an optional tag, a meta line, a chip row, trailing content and a chevron. The whole row can be one link (`href`, `linkComponent`) or one button (`onClick`) without nesting the buttons and selects inside it; those stay their own tab stops. Rows can be selected, compact, or drawn as separate cards. MediaTable puts rows in a card with an uppercase column head and optional selection with a select-all checkbox that shows a mixed state. It is a real table on a laptop and stacks to rows below 900 px, keeping the cells marked `keepOnPhone`. ui-request: media-row
