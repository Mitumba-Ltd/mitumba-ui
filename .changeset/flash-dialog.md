---
'@mitumba/ui': minor
---

Add `FlashDialog`: a pop-up alert over the page. A centred card up to 480px wide, a bottom sheet under 600px, or the console dialog style (`variant="console"`). Props: `flash` (`kind`, `title`, `body`, `meta`, `image`, up to 2 `actions`, `numbers` with `expiresAt` for number matching, `dismissible`), `queue`, `onAction`, `onPickNumber`, `onDismiss`, `busy`, `titleLevel`, `kindLabels`. Alerts that are not dismissible ignore Esc, backdrop clicks and swipes.
