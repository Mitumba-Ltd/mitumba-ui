---
'@mitumba/ui': minor
---

Packaging: both published bundles start with `'use client'` (a tsup `banner`, checked by a test that reads `dist`), so a Next server component can import a component directly (#264). Peer ranges now accept React 18 and 19 and Next 15 and 16, with `next` optional; a clean install in a React 19 and Next 16 app resolves and renders (#265). `sideEffects: false` is declared, the library has no import-time side effects (no stylesheet imports, no global statements); a one-button bundle measures the same 99.6 KB before and after because the package ships as one file (#266). `SectionHeader` accepts `titleLevel` (h1 to h6); omitting it keeps the h2 (#268). ui-request: ui-packaging
