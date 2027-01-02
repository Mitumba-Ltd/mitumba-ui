---
'@mitumba/ui': patch
---

fix(ui): `SignInOverPage` makes the dimmed page behind the card truly inert under React 19. The `inert` attribute is set on the wrapper through the DOM, so keyboard focus and screen readers no longer reach it, and React 18 and 19 both log no error.
