---
"@mitumba/ui": minor
---

`ReturnRequestForm` now draws the chosen "One page" return: one piece as a card at the top (several pieces become a numbered step with checkbox cards), numbered step cards with a green frame for the reason (radio cards instead of a select), the photos (64 px thumbnails and a dashed add tile; `photoPreviews` or object URLs) and, with the new `methods` prop and `value.method`, how the piece gets back. The new `refund` card lists the refund rows and the bold total with the full-width submit button. Migration: the reason is a radio group, not a select; `nextSteps` is now optional and shows in the refund card; the note box shows only when `labels.note` is given; submit also waits for a handover choice when `methods` are given. New item field `detail`; new type `ReturnRequestItem`.

ui-request: return-request-form
