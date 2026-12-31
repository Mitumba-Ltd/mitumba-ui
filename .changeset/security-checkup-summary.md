---
"@mitumba/ui": minor
---

`SecurityCheckup` now draws the chosen "Security checkup": a white summary card (a round shield tile, the title, a line of text) with one next step inside it (`nextStep`: a warning tile, title, text and a chevron), then a separate list of rows with icon tiles (`icon`), the state under the title and a chevron; a row is a link (`href`) or a button (`onClick`). Rows with `children` still open as disclosures. The older `action` is used for the row's `href` or `onClick` and its label is no longer drawn; the summary is a labelled region with `data-tone`, no longer a green status banner. The list follows the chosen drawing exactly, with the rows flush to the card edge.

ui-request: security-checkup
