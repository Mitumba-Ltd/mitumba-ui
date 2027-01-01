---
'@mitumba/ui': patch
---

MegaMenuHeader: the laptop menu wraps its columns into rows instead of running off the screen (a tree of 13 columns was 3,568 px wide, so most were unreachable), never grows taller than the screen (it scrolls inside itself), shows no empty panel while there are no categories, closes when keyboard focus leaves the header, and the keyboard focus ring hugs the link text instead of the whole 200 px column.
