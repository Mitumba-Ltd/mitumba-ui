---
'@mitumba/ui': minor
---

MegaMenuHeader: `signedOut.signIn` takes `onClick`, `aria-haspopup`, `aria-expanded` and `anchorRef`, so the visitor's Sign in control can open a panel while it stays a link to `href` (modified clicks still navigate). SectionTabsFooter and its types are exported from the package entry. MobileBottomNav: an item with `onClick` and no `href` is a button with `aria-haspopup="dialog"` and an optional `aria-expanded`, for a tab that opens a sheet.
