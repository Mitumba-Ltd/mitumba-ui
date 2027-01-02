---
'@mitumba/ui': minor
---

Status page components for React, matching the look of the status site: `UptimeBar` (a strip of day cells with one tab stop, a tooltip that follows the pointer and the arrow keys, and a group label with the uptime and the days with problems), `StatusBanner` (the overall state as a card with a 6 px left border, for operational, degraded, outage, maintenance, stale, loading and failed), `IncidentTimeline` (timestamped updates, newest first) and `ResponseGraph` (one or two response-time lines in an SVG, with a legend, the largest value and the first and last time). All four follow `theme.palette.mode` and use the dark status colours on dark. ui-request: uptime-bar, ui-request: status-banner, ui-request: incident-timeline, ui-request: response-graph
