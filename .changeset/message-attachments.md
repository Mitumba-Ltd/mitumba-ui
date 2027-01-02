---
'@mitumba/ui': minor
---

Messaging attachment UI, the presentation layer for the SDK attachment lifecycle. `AttachmentBubble` draws a message attachment by `state` (`uploading` with determinate progress and Cancel, `processing` "Checking this file…", `ready` as an image thumbnail that opens the viewer or a file chip with a download link, `blocked` and `expired` as calm terminal states, `failed` with Try again), with an image fallback to the file chip. `AttachmentComposerControl` is the composer's attach button: it checks the content type and size (`accept`, `maxBytes`, `maxLabel`), shows the chosen file with a remove button, and draws nothing when `enabled` is false (the capability flag). `AttachmentViewer` shows the full image in a dialog that Escape and a close button dismiss. Every text is a label with an English default. Issue #276. ui-request: message-attachments
