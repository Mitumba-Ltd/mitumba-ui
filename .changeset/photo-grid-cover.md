---
'@mitumba/ui': minor
---

ImageUploader: a new `cover` variant for listing photos. A drop zone before any photo, then a grid whose first photo carries a Cover badge, with a light remove button on each photo, a dashed Add tile, uploading and failed tiles, and a tips line. Photos reorder by pointer drag, touch long-press or keyboard (Space to lift, arrows to move, Space to drop, Escape to cancel) with spoken announcements. New props: `tileHeight`, `dropZone`, `tip`, `coverLabel`, `onReject` and `announceLabels`; the existing `columns`, `maxImages` (8 for `cover`), `onReorder`, `onRetry`, `addLabel` and `removeLabel` apply. The `grid`, `plain`, `single` and `files` variants are unchanged. ui-request: photo-grid-cover
