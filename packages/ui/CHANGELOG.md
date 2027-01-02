# @mitumba/ui

## 0.97.0

### Minor Changes

- a717214: ui-request: signin-gate. Three new exports for chosen signed-out and empty states: `SignInOverPage` (`ac-st-out`: the page dimmed and inert with one sign-in card over it, a sheet on a phone), `SavedOnDevice` (`saved-signedout`: the pieces saved on this device, a note, and Sign in to keep them) and `NoMatchState` (`wb-st-a`: page heading, the filters in force as chips, and an empty block with two actions).

### Patch Changes

- Updated dependencies [dfd87d1]
  - @mitumba/tokens@0.11.0

## 0.96.0

### Minor Changes

- 67d6b00: New `NetworkMark`: a small tile that marks a payment or payout network from data. The text comes from the network's `label` and the tone from its brand id (`mark`), so an app draws any market's networks without naming one; it is decorative and works as the `mark` of `PayoutMethodPicker`. ui-request: network-mark
- c9f3638: ui-request: search-hero. Three new exports for the chosen search and cart pages: `SearchSuggest` (`search-suggest`: the green-bordered field with a clear button and one suggestions panel of queries with the typed part in bold, categories with counts and shops; a combobox with arrow keys), `SearchDiscover` (`search-discover`: heading, who-for tabs, a shelf under its heading, recent searches with Clear) and `CartEmpty` (`cart-empty`: heading, recent-search chips, category photo tiles).

### Patch Changes

- Updated dependencies [c9f3638]
  - @mitumba/tokens@0.10.0

## 0.95.0

### Minor Changes

- ce0a6ed: ui-request: shop-follow-card. `FollowButton size="compact"` (36 px high, 73 px wide for "Follow", 13 px text; Following is a white pill with a grey outline and no tick; `sm` is unchanged). `StoreCard look="inset"` (the shop directory card: three inset rounded photos, the shop line with Follow, a footer line) and `look="latest"` (the Following card: shop line with a `badge` and `menuSlot`, then up to six newest pieces, three on a phone).

### Patch Changes

- Updated dependencies [cf804e6]
  - @mitumba/tokens@0.9.0

## 0.94.0

### Minor Changes

- df05b4d: `MitumbaSearchBar` takes `variant="hero"` (and `submitLabel`): the marketplace Home hero field, a 56 px white pill, 640 px at most, with a 2 px dark green border, a search icon and a Search button inside it (an icon-only button on a phone). ui-request: search-field

## 0.93.0

### Minor Changes

- 1693929: Status page components for React, matching the look of the status site: `UptimeBar` (a strip of day cells with one tab stop, a tooltip that follows the pointer and the arrow keys, and a group label with the uptime and the days with problems), `StatusBanner` (the overall state as a card with a 6 px left border, for operational, degraded, outage, maintenance, stale, loading and failed), `IncidentTimeline` (timestamped updates, newest first) and `ResponseGraph` (one or two response-time lines in an SVG, with a legend, the largest value and the first and last time). All four follow `theme.palette.mode` and use the dark status colours on dark. ui-request: uptime-bar, ui-request: status-banner, ui-request: incident-timeline, ui-request: response-graph

## 0.92.0

### Minor Changes

- 171c1e3: `AddAddressModal` takes `look="panel"`: a 480 px panel from the right edge on a laptop and a full screen with a fixed Save bar on a phone (below 600 px), the chosen add-address form (label and full name side by side, help lines, Cancel and Save address, a default checkbox) with its texts in `labels`. The default `look="dialog"` is unchanged. `MitumbaTextField` and `MitumbaSelect` take `size="form"`: a 48 px field at radius 12 with a 14 px label and a 13 px help line. ui-request: add-address-modal
- b288c8f: ui-request: shop-follow-card, signin-gate, search-hero. Closer to the chosen mockups at 375 and 1280 px: `StoreCard look="marketplace"` (a 96 px strip on a phone, no shadow, 44 px avatar, 13 px lines), `UnauthenticatedState variant="banner"` (20 px padding, 15 px pills, 1.5 px outline) and `SearchHero look="marketplace"` (36/26 px headline, 640 px field, left-aligned wrapping category pills). `UnauthenticatedState` takes `look="marketplace"` for the chosen signed-out page (96 px soft green icon, tick benefits, two full pills).
- bf6f3ba: ui-request: inline-button-field. New `InlineButtonField`: a pill text field with its button inside it (the "Notify me" email box of an empty market).
- bf6f3ba: ui-request: listing-card-badges. `ListingCard` takes `look="plain"`: no border or cart, a square photo, the price first and one line each for the title and the meta line (the Home "Recently viewed" and followed-shop cards). `ListingCardSkeleton` takes `variant="text"`: the photo square stays empty and three text lines shimmer.
- bf6f3ba: ui-request: shelf-row. `Shelf` takes `action` (a quiet "Clear" at the end of the heading), `shop` (initials tile and shop line in place of the title block), `gap`, and a CSS or responsive `cardWidth`.
- c518729: `OfflineBanner variant="toast"` takes `look="marketplace"`, with `message` and `retryLabel`: one 14 px message line, a plain Try again action, no border, and on a phone the toast sits 96 px from the bottom so it clears the bottom bar. `MegaMenuHeader` on a phone with `signedOut` keeps menu, logo, bell and cart in the bar and draws Sign in and Start selling in a 48 px strip under the search field. ui-request: offline-toast, ui-request: mega-menu-header
- 172235a: `CategoryTabsHeader` matches the chosen scrolled header: a tab can carry `hasMenu` (a chevron after its label), the row can end with a green `trailingLink` such as "New today", and the divider sits under the row instead of above it. ui-request: category-tabs-header

### Patch Changes

- Updated dependencies [5f0238c]
  - @mitumba/tokens@0.8.0

## 0.91.0

### Minor Changes

- 995ae7f: Messaging attachment UI, the presentation layer for the SDK attachment lifecycle. `AttachmentBubble` draws a message attachment by `state` (`uploading` with determinate progress and Cancel, `processing` "Checking this file…", `ready` as an image thumbnail that opens the viewer or a file chip with a download link, `blocked` and `expired` as calm terminal states, `failed` with Try again), with an image fallback to the file chip. `AttachmentComposerControl` is the composer's attach button: it checks the content type and size (`accept`, `maxBytes`, `maxLabel`), shows the chosen file with a remove button, and draws nothing when `enabled` is false (the capability flag). `AttachmentViewer` shows the full image in a dialog that Escape and a close button dismiss. Every text is a label with an English default. Issue #276. ui-request: message-attachments

## 0.90.0

### Minor Changes

- 88b85c9: AA semantic action colours. `@mitumba/tokens` adds `actionPrimary` (`#2C7A3E`, 5.3:1 with white), `actionPrimaryHover` (7.2:1), `actionPrimaryActive` (9.8:1) and `textOnActionPrimary`, with a contrast test over every pair. `MitumbaPrimaryButton` variants `primary` and `success` now draw them by default instead of brand `green` (3.5:1 with white text). The disabled label stays the documented exception. Issue #269. ui-request: action-colours
- 88b85c9: Packaging: both published bundles start with `'use client'` (a tsup `banner`, checked by a test that reads `dist`), so a Next server component can import a component directly (#264). Peer ranges now accept React 18 and 19 and Next 15 and 16, with `next` optional; a clean install in a React 19 and Next 16 app resolves and renders (#265). `sideEffects: false` is declared, the library has no import-time side effects (no stylesheet imports, no global statements); a one-button bundle measures the same 99.6 KB before and after because the package ships as one file (#266). `SectionHeader` accepts `titleLevel` (h1 to h6); omitting it keeps the h2 (#268). ui-request: ui-packaging
- 330ded5: `SocialLink` and per-network `InstagramLink`, `FacebookLink`, `XLink`, `WhatsAppLink`, `TikTokLink`: plain anchors (they render on the server and work with JavaScript off) with the networks' current marks (Simple Icons, CC0; X is the current X mark), an accessible name from `label`, a visible focus ring, a 44 px target (`size="compact"` is 36 px) and `neutral` or `brand` tone. One path constant per network, so a bundler keeps only the marks it imports. Issue #271. ui-request: social-links
- 45079a0: `StepLayout`, `StepOption` and `StepStatusRow`: a single-task step screen on the `AuthPage` shell. `StepLayout` takes `stepKey` (content cross-fades and focus moves to the heading when it changes, not with reduced motion), a brand `aside` (hidden below 900 px), an `account` chip with a Sign out menu, an optional `stage` ("Step n of N"), `title` (h1 by default, `titleLevel`), `subtitle`, and `primary` and `secondary` footer buttons. `StepOption` is a radio-semantics choice card (`role="radio"`, `aria-checked`) with `badge`, `disabled` and `disabledReason`. `StepStatusRow` is an icon, label, detail and trailing element with `neutral`, `locked` and `done` tones. Additive: `AuthPage` is unchanged. Issue #277. ui-request: step-layout

### Patch Changes

- 03eb661: Visually hidden text no longer widens the page. MUI read a bare `width: 1` as 100% and `margin: -1` as -8px, so the clipped status text in `StepList` (and the same style in `RaiseDisputeModal`, `SellerDisputeResponseCard`, `ShareLinkBox`, `TaskHub`, both onboarding pages and `VAZIShowcase`) was as wide as its container. They now use `1px` and `-1px`; a test scans the sources for the bare values. Issue #611. ui-request: seller-steplist-sr-width
- Updated dependencies [88b85c9]
  - @mitumba/tokens@0.7.0

## 0.89.0

### Minor Changes

- 6c1c909: The home exports compared 1:1 with the chosen mockups at 375 and 1280, and the differences fixed. `SearchHero look="marketplace"` draws the chosen visitor hero: no tinted band, a 40 px (28 px on a phone) headline, small popular chips and outlined category pills with round photos. ui-request: search-hero

  `StoreCard look="marketplace"` draws the chosen home shop card: a joined 120 px photo strip, a soft green initials avatar, a bold 16 px name and the new `footerLabel` line (pieces and reply time). ui-request: shop-follow-card

  `UnauthenticatedState variant="banner"` is the chosen Following prompt: a green band with a round icon, the line and both actions as pills, in one row on a laptop and stacked on a phone. ui-request: signin-gate

  `Shelf showArrows={false}` draws the row without the previous and next arrows, as the chosen home rows do. ui-request: shelf-row

  `ImageUploader variant="grid" plain round` draws the chosen review and return photo row: 72 px round photos with a dark remove badge, a percent and bar tile while a photo uploads, and a dashed icon-only Add tile named by `addLabel`. ui-request: orders-reuse-verify

  `ActionBar` draws a `message` on the light laptop bar too: the change summary at the left and `start` and `end` together at the right, the chosen profile save bar. Phone light bars are unchanged. ui-request: checkout-reuse-verify

### Patch Changes

- Updated dependencies [20c7219]
  - @mitumba/tokens@0.6.0

## 0.88.0

### Minor Changes

- c860375: `MitumbaScrollbars` and `scrollbarStyles`: the shared thin, token-coloured scrollbars for inner scroll areas (menus, drawers, sheets, docks, lists), with the page scroll left native, Safari covered through `::-webkit-scrollbar`, and touch devices kept on their own overlay scrollbars. `exclude` keeps an app's own scroll element native; the colours follow `theme.palette.mode` (#630). ui-request: scrollbar-styles

## 0.87.0

### Minor Changes

- e56eb41: Chosen delete-account, your-data and shop about looks. `DestructiveConfirmDialog look="inline"` puts two children side by side on a laptop, draws the keep button as a neutral pill and caps the page at 736 px. `FactList look="tiles"` is the two-column shop facts grid (value over label). `ProfileNavList appearance="data"` is the chosen "Your data" list (flush rows, 1 px action buttons, a danger row whose label keeps the text colour).

  ui-request: account-data-verify

- e56eb41: Chosen quotes table and private thread. `QuoteColumns look="table"` columns take `choose` and `ask` pills; `StatusChip` gains `tone="solid"` (white on the dark green, the Cheapest tag). `ChatThreadV2 look="marketplace"` draws the private thread card: a header with the initial, name, `counterpartyVerified` tick, `counterpartyStatus` line and `headerActions`, system lines with a send icon, a rounded composer and a round green send button. New `quickReplies` and `onQuickReply` draw question chips above the composer in any look. The bubble validity line keeps its case.

  ui-request: wholesale-quotes-verify

- e56eb41: `ShareLinkBox look="field"` draws Copy inside the field and `primaryAction` (for example Share on WhatsApp) beside Share (ui-request: share-link-box). `BaleCard` `grade` and `wholesaler` are optional, and `imageHeight` and `compact` draw the wholesaler page card; `SegmentedTabs appearance="pill"` is the small sort pill (ui-request: bale-card). `BrandIndex` gains `layout` ('letters' | 'grid'), a remembered A to Z | Grid toggle (`showViewToggle`, `onLayoutChange`, `layoutStorageKey`; default grid on a phone and letters on a laptop), tiles in both views, letter dividers in the grid, and arrow, Home and End keys on the letter bar (ui-request: brand-index). The `checkout` layout of `BaleBuyBox` draws a round photo (ui-request: bale-buy-box).
- e56eb41: Shell panels compared 1:1 with the chosen shell. `AccountMenuRow.value` draws quiet text at the right (Saved items 12, Market Kenya · KSh). `NotificationsPanel` draws no count badge unless `showUnreadCount`; `NotificationItem look="panel"` is its row. `SavedPanel` gains `countLabel`, `onAddToCart` and a per-item `status` line. `SearchPanelItem` gains `initials` and `rating` for shops. `MiniCart` draws round photos and keeps View full cart under the groups.

  ui-request: header-panels
  ui-request: mini-cart

## 0.86.0

### Minor Changes

- 2dda8bd: `DisputeAnswerCard` can decline the shop's proposal: new optional `onDecline`, `declineReasons`, `declining`, `declinedLabel`, `revisedLabel` and `labels.decline`. Decline opens a confirm step with reason chips and an optional note, and calls `onDecline` only on confirm. ui-request: dispute-answer-decline. Issue #626.
- ccc1743: Breaking (0.x minor): the deprecated currency-named money props are removed; use the neutral names, which are now required where one of the two was. `PriceTag` and `CartItem` `priceKes` → `price`; `DeliveryBadge` `feeKes` → `fee`; `EscrowStatusBanner` `amountKes` → `amount`; `OrderCard` `totalKes` → `total`, `deliveryFeeKes` → `deliveryFee`; `OrderSummaryCard` `items[].amountKes` → `items[].amount`, `totalKes` → `total`; `VAZIOutfitCard`, `VAZIShowcase`, `VAZIFeedSection` and `CompleteThisLookPanel` `items[].priceKes` → `items[].price`, `totalPriceKes` → `totalPrice`. Amounts are still whole major units of the `MitumbaFormatProvider` currency, and output is unchanged for the neutral names. A test guards that no prop is named for a currency. ui-request: remove-kes-money-aliases

## 0.85.0

### Minor Changes

- 7699e45: MegaMenuHeader: the Categories panel is capped at 70vh (560 px at most) and scrolls inside, sits in a bounded centred container with even columns, and has a 1 px divider, a soft shadow and a light scrim that closes it on click. New optional `section` on a category groups categories under a section label (Fashion, For the home). Counts of zero are no longer drawn. Arrow keys move between links and groups, Home and End jump, Escape returns focus to the button. The laptop bar pads and spaces itself by width, and the search placeholder ends in an ellipsis instead of being cut at 1024.

## 0.84.1

### Patch Changes

- a6fb4d8: MegaMenuHeader: the laptop menu wraps its columns into rows instead of running off the screen (a tree of 13 columns was 3,568 px wide, so most were unreachable), never grows taller than the screen (it scrolls inside itself), shows no empty panel while there are no categories, closes when keyboard focus leaves the header, and the keyboard focus ring hugs the link text instead of the whole 200 px column.

## 0.84.0

### Minor Changes

- f2a930d: `BaleBuyBox` gets the two chosen contracts through `layout`. `layout="two-ways"` is the bale page's "Two ways to buy" card (`wb-detail` C): a green Buy now panel with the price, a line and Order, beside an Ask for a price panel with a line and an outlined Ask; on a phone the two stack and the price sits beside "Buy now". `layout="checkout"` is the one-card checkout (`wb-order` B): the bale with its photo, line and total, edit chips that open the app's editors, a full-width pay button and a note under the card. Without `layout` the stacked box is unchanged. `BaleBuyBoxProps` is now the union of `BaleBuyBoxStackedProps`, `BaleBuyBoxTwoWaysProps` and `BaleBuyBoxCheckoutProps` (all exported, with `BaleBuyAction`). `BaleCard` is unchanged.

  ui-request: bale-buy-box

- 5a58a87: Cart set-aside parts match the chosen `cart-saved` C and `cart-issues` C. `FoldedRow` gets `look="marketplace"` with `icon` and `photos`: a white 16 px card, a leading filled icon, the title and count, a stack of the saved pieces' photos while folded (64 px closed), and a chevron. `SetAsideList` gets `look="marketplace"` with `onSaveAll` and `saveAllLabel` ("Save all for later"): a dashed group with a block icon and the count in the title, and each `SetAsideItem` can draw its own row from `line` (photo, struck title and price when the tone is `error`, the reason as a pill, a message and an outlined action button); `node` is now optional. `CartItem` with `dimmed` set now hides the quantity control and the remove or menu control in both looks, because a piece that cannot be ordered has nothing to change; a line dimmed only because it is unpicked keeps them. `AddAddressModal` takes `initialValues` to start from an existing address, plus `title`, `subtitle` and `saveLabel` for an edit use. The defaults of the folded row, the list and the modal are unchanged.

  ui-request: cart-set-aside
  ui-request: add-address-modal

- c0e8004: `NotificationItem` gets the chosen marketplace feed looks (`nf-feed` C, `nf-actions` A) as additive props. `look="feed"` draws a round photo, initials or icon lead (`lead`), the bold title, the time at the top right on a laptop and under the body on a phone, an unread dot, and the actions as pills where the first is filled while the row is unread. `look="compact"` draws the one-line row of the "Everything else" list, with a 36 px lead, the title and time, and the first action at the right on a laptop or a chevron on a phone. `timeLabel` replaces the relative time. `NotificationGroup` gets `tone="needs-you"` (a tinted block with a bolt and "Needs you (3)") and `tone="list"` (a white card with an uppercase heading). The defaults keep today's rows and groups.

  ui-request: notification-feed-rows
  ui-request: notification-feed-item

- 1a3a80a: The buyer order page parts match the chosen `or-transit` A. `JourneyTimeline` gets `look="marketplace"`: 28 px dots (a filled tick, a white dot in a 3 px ring for the current step, an empty ring to do), the detail line and the time on done and current steps, the label of the open step drawn at 17 px, and the open `content` under it. `NextStepCard` gets `look="panel"` and `foot`: a tinted panel with a 24 px icon, the title, the description, the actions and a small line under them (the tone fills it). `AmountBreakdown` gets `look="statement"` and `links`: the Money card with a title, rows, a rule, the bold total, a plain note and links. `ContactCard` gets `look="details"` and `lines`: the Delivery card with a bold name and lines, no avatar or Message control (`initials` is now optional). A story reproduces the whole page at 1280 and 375. The defaults are unchanged. The item card of the page is `MediaRow` with `separated`. `OrderSummaryCard` `look="marketplace"` was compared with the cart summary of `cart-page` and matches; a story reproduces it.

  ui-request: orders-reuse-verify
  ui-request: checkout-reuse-verify

- 1d1cd91: The buyer orders list matches the chosen `or-list` D and its phone rows. `MediaTable` fixes a fixed-layout bug: with a lead photo the lead column took half of the width left over, so the title sat far from the photo and the last column ran past the card; the lead and each column now have their own width, the first head label is left aligned, and the last column has 18 px of padding. `OrderCard` gets `look="marketplace"` with `shopName`, `dateLabel`, `statusChip`, `progress`, `nextLabel` and `nextTone`: a flat card with a 60 px photo, the title, "shop · #order · date", a seven-step track and the next line. `AccordionSteps look="cards"` now draws closed and later steps like the chosen checkout: 28 px grey number badges, 17 px titles, 14 px by 20 px padding, and the open step with 17 px title and 16 px by 20 px padding. Stories reproduce the orders table with `StatusChip`, the phone rows and the checkout steps. `StatusChip` with `icon` and `dot={false}` matches the status pills of the table.

  `MediaRow` gets `titleTagWrap` for the chosen returns list (`nr-returns` A): the tag drops under the title and the meta line wraps on a narrow row; the default is unchanged.

  ui-request: orders-reuse-verify
  ui-request: checkout-reuse-verify

- f1f5d9a: `ParcelTrack` now draws the chosen "Route and history" layout: the piece with its photo and a status tag, a route line with named stops and their times (`stops`), the history as icon tiles with the time at the right (`icon`, `detail`, `atShortLabel` per event), a collect card with the code hint, Directions and Call actions, and a help panel (`help`). On wide screens the collect and help panels sit in a column at the right. Existing props keep working: without `stops` the route shows `from`, the latest event and `to`; the collect code is now inside a tinted box, and the old `labels.from`/`labels.to` are no longer drawn.

  ui-request: parcel-track

- a777b03: `PaymentsTable` now draws the chosen "Table by month": the totals as one summary line (one value per currency, never summed), month chips (buttons with `aria-pressed`) instead of a select, and a table with uppercase headers whose columns default to date, invoice, paid with and amount (`columns` brings back shops, status and the receipt link). On a phone it is a list of rows with a round method tile (`methodIcon`), `invoice · date`, a `detail` line, the method and the amount; a row with `receiptHref` links as a whole, and a row that is not paid shows its status tag. The summary and chips are left out of the phone list unless `filterInList`. Migration: pass `columns={['number', 'date', 'shops', 'method', 'amount', 'status', 'receipt']}` for the old table.

  ui-request: payments-month-table

- 378f17e: `ReceiptSheet` now draws the chosen "A sheet" receipt: a title bar with close, then a body heading (`docTitle`) with a `subtitle` (order and invoice) and `paidLines` at the right, item rows with a photo and a `detail` line, fee rows with bold values, a bold total, a `note` in small print, and the actions in a row where a `primary` action is filled and takes the remaining width. The side sheet is 480 px with the deep shadow; on a phone it is a bottom sheet with a handle. Shop names are headings only when there is more than one shop. Existing props keep working; `paidWith` is drawn as a row only when `paidLines` is not given.

  ui-request: receipt-sheet

- a65c15e: `ReturnRequestForm` now draws the chosen "One page" return: one piece as a card at the top (several pieces become a numbered step with checkbox cards), numbered step cards with a green frame for the reason (radio cards instead of a select), the photos (64 px thumbnails and a dashed add tile; `photoPreviews` or object URLs) and, with the new `methods` prop and `value.method`, how the piece gets back. The new `refund` card lists the refund rows and the bold total with the full-width submit button. Migration: the reason is a radio group, not a select; `nextSteps` is now optional and shows in the refund card; the note box shows only when `labels.note` is given; submit also waits for a handover choice when `methods` are given. New item field `detail`; new type `ReturnRequestItem`.

  ui-request: return-request-form

- 0c5776a: `ReviewForm` is rebuilt to the chosen "Four questions" form with "Photos in the form": a piece card (`piece.subtitle`, `piece.meta`), yes or no questions as thumb pills (`questions`, `value.answers`), one overall star rating (`value.overall`), and an "Add a comment or photos" link that opens a comment box and a row of 72 px photos with remove buttons, an upload tile with its percent and bar, and an inline error with ways to fix it (`uploads[].actions`). Submit waits for the overall stars. Migration (breaking for the old value): `pieceRating`, `shopRating`, `matchedPhotos` and `onTime` are replaced by `answers` and `overall`; `shopName` is gone (put the shop in `piece.subtitle`); the labels are now `yes`, `no`, `overall`, `star`, `more`, `comment`, `commentPlaceholder`, `photosHint`, `addPhotos`, `removePhoto`, `uploading`, `submit` and `rateOverall`. New type `ReviewUpload`.

  ui-request: review-form

- 549ba3a: `SecurityCheckup` now draws the chosen "Security checkup": a white summary card (a round shield tile, the title, a line of text) with one next step inside it (`nextStep`: a warning tile, title, text and a chevron), then a separate list of rows with icon tiles (`icon`), the state under the title and a chevron; a row is a link (`href`) or a button (`onClick`). Rows with `children` still open as disclosures. The older `action` is used for the row's `href` or `onClick` and its label is no longer drawn; the summary is a labelled region with `data-tone`, no longer a green status banner. The list follows the chosen drawing exactly, with the rows flush to the card edge.

  ui-request: security-checkup

- 59ce719: `ShopHeader` gets `look="bar"`, the chosen shop bar of the store product route (`prod-routes` V1): a thin white bar with a 36 px logo, the name in one line with an ellipsis, the tabs as plain text (green when current, no underline) and the follow slot. Below 900 px the tabs are left out, so the bar fits 375 px with only the logo, the name and Follow; the compact header squeezed the first tab to "It" at that width. The default and `compact` headers are unchanged.

  ui-request: shop-summary

- d5a5453: `VAZIHeroSpotlight` gets `look="stage"`, the chosen marketplace feed (`vz-feed`): one look at a time. On a laptop, the VAZI flag with "Look 01 of 20 · name", a staggered row of up to five model photos (`outfit.photos`, the middle one largest) and a floating "This look" panel with the pieces (`item.detail`), the total and Shop this look. On a phone, a full-bleed photo with a bottom sheet (piece count and total, thumbnails, Shop this look, "swipe for next") and a progress rail. New props: `activeIndex`, `defaultIndex`, `onIndexChange`, `lookCount`, `labels`; the look changes by swipe or arrow keys. The default look is unchanged.

  ui-request: vazi-reuse-verify

## 0.83.1

### Patch Changes

- 084acb9: `StepUpProvider`: the client types it asks for now accept the platform SDK's `StepUpGrant` (the grant type no longer demands an index signature), so `<StepUpProvider client={sdk}>` type-checks.

  `OTPInput` (boxes): a code the parent cleared after a refusal can be completed again, so a second try fires `onComplete`.

## 0.83.0

### Minor Changes

- 784a179: Add `StepUpSheet` and `StepUpProvider`: the sheet that asks a signed-in person to confirm it is them without leaving the page (passkey, authenticator code, text message code or backup code), with loading, wrong code, locked, expired, offline and no-method states, and the provider that installs it as the SDK's step-up handler.

  ui-request: step-up-sheet

  Closes #606

## 0.82.0

### Minor Changes

- 7ed4525: AccordionSteps `look="cards"`: the chosen checkout steps. Done steps are white cards with a solid check and a plain Change link; the open step is a card with a 2 px green border holding its number, title and content. Rows stay the default.

  ui-request: accordion-steps

- aebd7c4: ChatThreadV2 `look="marketplace"` (and MessageBubbleV2 `look="marketplace"`): no author line, a dark green bubble for the buyer and a white bordered one for the other side, 16 px corners with a 4 px tail and the time inside. Header and composer keep the default look. Defaults unchanged.

  ui-request: chat-thread-slots

- ef4128e: PayTimerCard `look="marketplace"`: an orange-outlined minutes ring card ("N minutes to pay" via `labels.title`, `hint`), then a separate invoice card holding the invoice and the action. The clock look stays the default.

  ui-request: pay-timer-card

- d69a0cf: RequestCard, WholesalerHeader and SavedAlertCard `look="marketplace"` draw the chosen wholesale cards: the request with a status pill, meter labels and a text link (`statusIcon`); the header with a solid mark, one line of place, trust, rating and reply time, an outline action and `chips`; the alert with one grey criteria line and a new or quiet pill (`noNewLabel`). Defaults unchanged.

  ui-request: request-card
  ui-request: wholesaler-header
  ui-request: saved-alert-card

### Patch Changes

- d75b55e: Closes three marketplace verify requests with no code change. catalogue-reuse-verify: the catalogue exports were compared with the chosen mockups (variants shipped in 0.80.0); the chosen filter sheet is FilterRail, and delivery is a text line, not DeliveryBadge. account-reuse-verify: the settings and details exports were compared (variants shipped in 0.80.0, delete page in this release); the mockups draw no link-copy row, so LinkRow is not used. product-reuse-verify: the chosen product and shop mockups draw the trust score as text, not STIScoreChip.

  ui-request: catalogue-reuse-verify
  ui-request: account-reuse-verify
  ui-request: product-reuse-verify

## 0.81.0

### Minor Changes

- 9444d20: BuyBox `look="marketplace"`: dark inline price with a note, one row per delivery option with an action link (`deliveryRows`), an `ask` button, and on a phone a card in the page plus a bar whose button label carries the price (`barLabel`). The default look is unchanged. ui-request: buy-box
- 68be0e0: CartItem and OrderSummaryCard `look="marketplace"` draw the chosen cart lines and summary: a flat card, round photo, price top right with `unitPriceLabel`, a status pill, a quantity pill with the remove button or the menu; a dark total and a dark green action. The default looks are unchanged. ui-request: cart-item-quantity-options
- 2b8f802: DestructiveConfirmDialog `look="inline"` is the delete-account page (title, children, then a card with the typed phrase field, a quiet dismiss button and a grey-until-ready confirm pill; `phraseLabel`). FactList `look="icons"` draws a titled card of icon rows (`title`, item `tone`, `value` optional). Default looks unchanged.

  ui-request: destructive-confirm-dialog
  ui-request: fact-list

- db7a75f: Product page parts match the chosen mockups with `look="marketplace"`: ConditionScale (thin bars, taller current step), FlawNote (amber card with the photo left, `summary`), MeasurementsPanel (folded rows card, `sections`) and ListingImageGallery (4:5 photo, 76 px thumbnails, "Tap to zoom · 1 of 5" pill via `labels.zoomHint`; `labels` is now partial). Default looks unchanged.

  ui-request: condition-scale
  ui-request: measurements-panel
  ui-request: listing-gallery-zoom

- 9eca93b: Wholesale quotes match the chosen mockups: QuoteColumns `look="table"` (a column per wholesaler, a row per fact, actions under the cells), QuoteCard `look="bubble"` (the quote inside a thread, with `summary`), and ChatThreadV2 timeline items of `kind: 'card'` to place it in the flow. Defaults unchanged.

  ui-request: quote-card
  ui-request: wholesale-reuse-verify

## 0.80.0

### Minor Changes

- 0388970: Marketplace catalogue looks, all backwards-compatible (defaults keep today's look): `MitumbaBreadcrumb` `variant="plain"` (chevron dividers, regular links); `MitumbaChip` `appearance="filter"` (36 px filter pill with a count); `SectionHeader` `variant="page"` (26 px page title); `SortButton` `appearance="text" | "field"`; `PriceTag` sizes `card` (16 px) and `hero` (28 px) in the heading font; `MitumbaSlider` `look="filter"`; `MitumbaTabs` `font="heading"` for the console variant. This is a partial step on the catalogue verification (SearchFilterSheet, PriceTag use in the delivery row and DeliveryBadge are not matched yet).
- 025904c: Settings, details and wholesale exports compared with the chosen marketplace mockups at 1:1, with the variants that were missing added, all backwards compatible (new props default to today's look). `ProfileCard` `appearance="identity"`, `ProfileNavList` `appearance="settings"` (icon tiles, descriptions, an `action` button), `MitumbaSwitch` large label type (`titleVariant`; the quiet-hours label is now 17 px), `ChipMultiSelect` `appearance="solid"`, `FormCard` `appearance="plain"`, `TwoFactorMethodList` `appearance="rows"` (per-method `detail` and `icon`), `PhoneInput` `appearance="form"`, `SentenceField` `appearance="tint"`, `KeyValueGrid` `look="icon-tiles"`, `MitumbaProgressBar` `segments` and `segmentLabels`, `MediaRow` photo `radius` and a 13 px meta line. Also `SettingsHub` `appearance="marketplace"`, `PayWithList` `appearance="radio"` and `NetworkTilePicker` `appearance="marketplace"`, `DeviceCard` and `LinkedAccountRow` `appearance="marketplace"`, `BaleCard` `appearance="marketplace"`, `VAZIBadge` `appearance="flag"`, `NotificationPreferencesGrid` channels-first category rows that open a page (`onOpenCategory`, `channelIcons`). `VAZIOutfitCardSkeleton` `variant="plain"`. ui-request: account-reuse-verify, ui-request: wholesale-reuse-verify, ui-request: vazi-states-verify
- ccc70f5: MegaMenuHeader: `signedOut.signIn` takes `onClick`, `aria-haspopup`, `aria-expanded` and `anchorRef`, so the visitor's Sign in control can open a panel while it stays a link to `href` (modified clicks still navigate). SectionTabsFooter and its types are exported from the package entry. MobileBottomNav: an item with `onClick` and no `href` is a button with `aria-haspopup="dialog"` and an optional `aria-expanded`, for a tab that opens a sheet.

## 0.79.0

### Minor Changes

- 35d4254: Chosen marketplace state screens compared with the mockups at 1:1 and matched: MitumbaBanner `appearance="inline"` (with `actionVariant="link"`), ErrorState `variant="plain"`, ListingCardSkeleton `variant="plain"`, MitumbaPrimaryButton `greenOutline`; EmptyState (`plain` with a tile), StatusPanel and the offline toast already match, with a story for each chosen use. ui-request: state-screens-verify

## 0.78.0

### Minor Changes

- 8c5c2b2: NotificationPreferencesGrid: a `channels-first` layout with a master switch per channel (`channelEnabled`, `onChannelChange`, `channelSummary`), then one card per category. A channel master only gates delivery: it never changes the category switches, which are greyed while the channel is off. ui-request: notification-channels-first
- 907384f: QuietHoursField: preset chips as a radio group (`presets`, `presetId`, `onPreset`) before the time fields, which show for Custom. ui-request: notification-channels-first
- 523dddd: MitumbaSwitch: `size="lg"`, the 48 x 28 switch drawn in the chosen marketplace screens (22 px knob, deep green when on, half strength when disabled).
- a653346: VAZIShowcase: `interaction="tap-photo"` look page with a hotspot per piece, a card with Add, Swap and the shop, sold pieces, a list of the same pieces and an add-complete-look total. ui-request: vazi-tap-photo

### Patch Changes

- cb37258: MegaMenuHeader: on a laptop the search field takes its design width of 600 px (it shrinks only when the bar is narrower) instead of half the free space.

## 0.77.0

### Minor Changes

- 458d2b1: Add `BaleBuyBox`: the buy box of a bale with price per bale and per kg, how many are left, a capped quantity, a handover radiogroup with its cost, the totals, Order and pay into escrow, Add to cart and Ask for a price; sold-out keeps only the ask path. ui-request: bale-buy-box
- 458d2b1: Add `BaleCard`: a bale in a grid or shelf with its cover, grade as text with a dot, origin, weight, price per bale and per kg, pieces, the wholesaler with its trust score, a stock line, a save toggle and a skeleton. One link. ui-request: bale-card
- 4ec3791: Add `PayTimerCard`: the pay page of a bale checkout with a countdown above the invoice and the pay action, an urgent look under ten minutes, announcements at 10, 5 and 1 minutes only, one `onExpire` call and an expired state. ui-request: pay-timer-card
- 307cd7f: Add `RequestCard`: a bale request in the list with a progress meter (sent, answered, chosen), the quote count, the lowest price so far, a status in text and one primary link. ui-request: request-card
- 307cd7f: Add `SavedAlertCard`: a saved bale alert with what it matches, the new count since the last visit, an on or off switch named with the title, See matching, Edit and an optional Delete. ui-request: saved-alert-card
- 307cd7f: Add `WholesalerHeader`: the public wholesaler page header with a logo, one h1, a verified mark, a named trust score, rating, reply time, facts and the Ask for a price action. ui-request: wholesaler-header

## 0.76.0

### Minor Changes

- f3b2bb5: Add `DeviceCard` (a signed-in device with a "this device" marker and Sign out) and `LinkedAccountRow` (a linked provider with Connect, Disconnect, a blocked last-way-in state and a dimmed "Soon" row). ui-request: device-cards
- 20be467: Extend `LabelledField` with save feedback beside the field: `status` (`saving`, `saved` which fades after 3 seconds, `error`), `statusLabel`, `statusId` for the control's `aria-describedby`, and `knownValue` (a value filled from the account, drawn quietly). The status is a polite live region and never moves the field; without the props nothing changes. ui-request: field-save-state
- da3fe17: Add `PayWithList` (payment methods with a masked detail, a Default chip and a menu to make default or remove; no network or country is named in the library) and `NetworkTilePicker` (tiles as a radiogroup). ui-request: payment-method-tiles
- fd8636b: Add `SecurityCheckup`: a summary of how protected the account is and disclosure rows (password, second step, passkeys, devices), each with its state as text and its action. ui-request: security-checkup
- 0602dd1: Add `SettingsHub`: grouped settings cards, each one link with an icon, a title, one line of state, an optional text badge and a chevron (an external card opens safely). A list on a phone. ui-request: settings-hub-cards

## 0.75.0

### Minor Changes

- 89fbbea: Add `RaiseDisputeInline` (the report form in the page: reason, message, up to five private photos reported as files, the outcome wanted, errors tied to the fields) and `DisputeAnswerCard` (the shop answer with its proposal, Accept or Escalate, the deadline as text, and the escalated state). ui-request: dispute-buyer-journey
- 9cdc30f: Extend `NotificationItem` with `menu`, `onMenuSelect` and `emphasis="needs-you"` (marked in text), and add `NotificationGroup` (a headed group of rows) and `NotificationQuickToggles` (the gear with quick switches and a link to every setting). ui-request: notification-feed-rows
- 10557a8: Add `ParcelTrack`: the route from origin to destination with the current position, the courier and number, an ordered history of events (newest first, the current step marked), a collect panel with a selectable code, and no-events and stale states. ui-request: parcel-track
- 9c2da24: Add `PaymentsTable`: payments and refunds with a month filter, one total per currency (never summed across currencies), a real table with a caption and row headers on a laptop and a list on a phone, status in words, receipt links, and empty and loading states. ui-request: payments-month-table
- 8cc9f4c: Add `ReceiptSheet`: the receipt as a side sheet (a bottom sheet on a phone) with items by shop, a description list of fees and the total, how it was paid, and Download and Share; a `printable` body for the receipt page, and print styles that hide the actions. ui-request: receipt-sheet
- ef4b31d: Add `ReturnRequestForm`: the return request on one page with a checkbox group of pieces (a piece that cannot be returned is disabled with its reason), a reason, a note, photos, what happens next, and a policy that replaces the form when the window is closed. ui-request: return-request-form
- f97f472: Add `ReviewForm`: the piece and the shop rated apart with star radio groups, two follow-up questions, a comment and photos with labelled upload progress and a too-big error, the edit note, and a Post button that stays disabled until both ratings are set. ui-request: review-form

## 0.74.0

### Minor Changes

- 1dbc720: Add `AddressBookSheet`: the address book as a side sheet (a bottom sheet on a phone) or an inline page section, with a Default chip, Edit, Delete, Make default and Add new, a radiogroup when selecting for checkout, grouping by market, and empty, loading and error states. ui-request: address-book-sheet
- 91aa672: Extend `CartItem` for the chosen cart line: `menu` and `onMenuSelect` (a three-dot menu in place of the close button), `estimateLabel`, `quantityControl="stepper"` capped at `maxQuantity` with `atLimitLabel`, `state` (`removed` or `saved` with `stateLabel`, `onUndo`, `undoLabel`) and `dimmed`. Without them the card is unchanged. ui-request: cart-line-menu
- d2022fc: Add `FoldedRow` (the "Saved for later" disclosure row at the top of the cart) and `SetAsideList` (the block for pieces that cannot be ordered, each with its reason in text, an error or warning tone and a way on; renders nothing when empty). ui-request: cart-set-aside
- 5658f9d: Add `CheckoutResult`: the result page of a checkout as paid, invoice, expired or cancelled, with a status mark, one h1, the amount, one order per shop as a link, the next step and the actions. ui-request: checkout-result
- 0b9c4d8: Add `DeliveryOptionList` (one fieldset per shop parcel with its delivery options, fee and date, and the places to collect from for the chosen option; loading and error states) and `SummaryRail` (the sticky order summary, or a total bar with a details disclosure on a phone, announcing the total politely). ui-request: delivery-options
- b71eb3b: Add `MarketCartTabs`: the multi-market cart as tabs, one per market with its count and subtotal (never summed across markets), an issue badge with a text name, a note tied to the panel, and the market in view showing its lines, summary and one checkout button. The tabs follow the ARIA tabs pattern. ui-request: market-cart-tabs

## 0.73.0

### Minor Changes

- 2e666a2: Add `BrandIndex`: the brand page header and an A to Z index of brands with a sticky jump bar (empty letters disabled) and a section with a heading for each letter. ui-request: brand-index
- 405a9cd: Add `CollectionCover`: a collection card for the index (photo, title, count and a short line, one link) and the cover with filter chips at the top of a collection page. ui-request: collection-cover
- 3d499b6: Add `PickupPointList`: places to collect or hand over a parcel with address, hours, distance, partner and fee, an open-now mark, an optional map link that names the place, a `radiogroup` when `onSelect` is given and a plain list otherwise, and empty and loading states. ui-request: pickup-point-list
- eccad57: Add `SavedSearchList`: each saved search as a link with its filters as text, the count of new matches, an alerts switch named with the search title and a menu (open, rename, delete). Toggling and deleting only report intent; empty and loading states. ui-request: saved-search-list
- 2cfaea8: Add `SizeGuideTable` (a real table with a caption, row and column headers, a unit toggle that only reports the choice, and a scrolling region that keeps the first column in view) and `HowToMeasure` (numbered steps with an illustration slot). ui-request: size-guide-table

## 0.72.0

### Minor Changes

- bfd7ec3: Add `BuyBox`, the price, delivery and actions block of the product page: price with a hidden label and a struck earlier price, a delivery line for the buyer's market, options, Add to cart and Buy now, a Save toggle and a trust list. Sticky on a laptop and a bottom bar with the price and the primary action on a phone; an `unavailable` slot replaces the actions. ui-request: buy-box
- 058a91b: Add `ConditionScale` (a five-step condition scale with the piece's step marked in text and colour and a one-line meaning; the steps come from the app) and `FlawNote` (the shop's words with the flaw photo and a button that opens it in the gallery, or "No flaws noted"). `ConditionBadge` gains a `size` of `md` or `lg`. ui-request: condition-scale
- 5e910dd: Extend `ListingImageGallery` for the product page: `layout="strip-beside"` (a vertical thumbnail strip beside the photo on a laptop, a swipe gallery with dots on a phone), `flawIndexes` (an amber Flaw badge on those thumbnails), `showCount` ("1 of 5"), `zoomable` (a full-screen viewer with arrow keys, Escape, double-click and pinch zoom), `loading` and `labels`. Without them the gallery is unchanged. ui-request: listing-gallery-zoom
- 058a91b: Add `MeasurementsPanel`: the size and fit in one line with a disclosure that opens a measurements table (row headers, a caption), an optional unit toggle that only reports the choice, and a size guide link. ui-request: measurements-panel
- 6b983d1: Add `MessageComposerInline`, the "Message the shop" block of the product page: quick-question chips that fill the field, a text field and Send (Ctrl or Cmd with Enter also sends), sending, error and signed-out states, and a polite "sent" state that links to the conversation. ui-request: message-composer-inline
- c6c493d: Add `NotInMarketCard` ("Not in your market yet", with Notify me and a change of market) and `SoldCard` (says it sold and when, and links to similar pieces and the shop). ui-request: product-status-cards
- a15fdc0: Extend `RatingSummary` and `ReviewRow` for the redesigned reviews: the five bars become filter buttons with `onSelectRating` and `selectedRating` (choosing the chosen bar again reports `null`); a review can show `photos` that open through `onOpenPhoto`, a `boughtLabel`, a `helpful` toggle, and the shop's reply as the buyer sees it (`reply.storeName`, `reply.createdAtLabel`, drawn as a blockquote). ui-request: rating-breakdown
- bb89872: Add `ShopSummaryCard` (the shop card of the product page: avatar, name, rating, verified tick, a follow slot and a strip of up to four of the shop's pieces) and `ShopHeader` (the shop page header: a 160 px cover, logo, verified chip, numbers, follow slot, message button, tab links with `aria-current`, an away banner and a compact scrolled bar). ui-request: shop-summary

## 0.71.0

### Minor Changes

- 6b4874b: Add `FilterRail` and `ActiveFilterChips`. The rail is a facet column on a laptop (checkbox, size, swatch and range groups, counts, zero-count options disabled, show more and less, a grade dot for bales) and a bottom sheet on a phone with an Apply button that shows the result count; the rail reports every change at once and the sheet holds them until Apply. Controlled; money in ranges is formatted by the app. `SearchFilterSheet` already reports counts on its facet options. ui-request: filter-rail-sheet
- fdc79ae: Extend `ListingCard` for the redesigned browse grids with optional props: `flagText` (a flag over the photo), `wasPriceLabel` and `dropPercentLabel` (struck earlier price and a green drop tag), `metaLine`, `shop` (avatar, name, rating, link), `status` (`sold` dims the photo and adds a Sold chip, `not-orderable` mutes the price) with `statusLabel`, and `saveState` (a heart that is a toggle with `aria-pressed`, or `hidden`). Without them the card looks as before. ui-request: listing-card-badges
- 6b4874b: Add `SearchHero`, the visitor's Home hero: one `h1`, a large search field passed in, popular searches as chips and category pills that scroll sideways on a phone. ui-request: search-hero
- 6b4874b: Add `Shelf`, a titled row of cards that scrolls sideways: a heading with an optional subtitle and See all link, arrow buttons on a laptop (hidden on touch, enabled and disabled at the ends), a focusable scroll region that answers the arrow keys, a header slot for a shop line, snap and a peek of the next card on a phone, a loading state, and no output when empty. ui-request: shelf-row
- 58adce4: Add `FollowButton` (Follow and Following as a toggle, an optional Following menu for the alert level and Unfollow, a signed-out prompt, a pending state, 36 or 44 px) and extend `StoreCard` with `coverImages` (a strip of up to three recent pieces), `cityLabel`, `ratingLabel`, `followerCountLabel`, `verified` and `followSlot`, so the Follow button sits outside the card's link. ui-request: shop-follow-card
- 7aee8eb: Extend `UnauthenticatedState` for the sign-in gate on every signed-out screen: `benefits` (a short list with optional icons), `primary` and `secondary` actions (buttons or links), and `variant` (`page` as today, `card` for a prompt inside a page, `inline` over a dimmed page). `onSignIn` is optional when `primary` is set. ui-request: signin-gate

## 0.70.0

### Minor Changes

- 28ef048: Add `SectionTabsFooter`: the shell footer as four light link columns on a laptop and accordion rows on a phone, with the market pill and the legal row beneath. Links are plain anchors. ui-request: footer-section-tabs
- a8421ad: Add `MiniCart`, the cart drawer: 420 px on the right edge of a laptop, a bottom sheet on a phone, no search field. One cart grouped by the seller's market, a tag, one checkout button per group, "View full cart", a just-added mark with a polite announcement and "Keep browsing", and loading, empty and error states. It never adds across groups and never formats money. ui-request: mini-cart

## 0.69.0

### Minor Changes

- 747a04f: Add `CategoryTabsHeader`, the shell header once the page is scrolled: a thin bar with the logo mark, search and the header slots, and a row of category tabs (chips on a phone) with arrow-key movement, edge fades and a scroll button when the row overflows. ui-request: category-tabs-header
- 27682ea: Add `AccountMenuPanel` (signed in and signed out), `NotificationsPanel`, `SavedPanel` and `SearchPanel` for the shell header. The first three are popovers on a laptop and bottom sheets on a phone, with loading, error and empty states. `SearchPanel` is a non-modal listbox that keeps focus in the field and works with `aria-activedescendant`. ui-request: header-panels
- 973b1e7: Add `MarketPill`, `MarketChooser` (a popover on a laptop and a bottom sheet on a phone, a listbox with arrow keys, optional search, a not-orderable row), `TravellingBanner` and `MarketSettingsCard`. They hold no market data and no country logic. ui-request: market-pill-chooser
- 31558da: Add `MegaMenuHeader`, the marketplace shell header: logo, a Categories button that opens a full-width menu of category columns (a drawer on a phone), a search slot, and slots for the market, saved, messages, notifications, cart and account, with a signed-out variant. Controlled open state, closes on Escape, outside click and route change, focus moves into the menu and back. ui-request: mega-menu-header
- 58fc8a4: Extend `OfflineBanner` with `variant="toast"`, a floating status card at the foot of the page that says the device is offline and what waits (`detail`), clears its bottom bar (`bottomOffset`), never blocks taps and shows `backOnlineLabel` for 3 seconds when the connection returns. Default props keep today's banner. ui-request: offline-toast
- 0f2e7ad: Compare the reused exports with the chosen shell at 1:1 and add the variants that were missing, all backwards compatible: `CountBadge` `onIcon` (2 px ring, heading font, 800), `NotificationBell` `appearance="shell"` (44 px round bell, dark green badge), `MitumbaSearchBar` `variant="shell"` (44 px round field on the page background), `MitumbaAvatar` `appearance="soft"` (light green fill, dark green initials), `FloatingChatDock` `headerStyle="inbox"` (bubble mark, unread pill, rounded all round). `MitumbaModal` sheet already matched, so it only gains a story. ui-request: shell-reuse-verify

### Patch Changes

- Updated dependencies [81eea0c]
- Updated dependencies [57f17b4]
  - @mitumba/tokens@0.5.0

## 0.68.0

### Minor Changes

- f81166d: Add `ChipCombobox`: a searchable dropdown that chooses several options, each chosen option a removable chip in the field (keyboard and screen reader accessible). ui-request: chip-combobox

## 0.67.0

### Minor Changes

- 51ce887: FloatingChatDock stacks on the MUI theme scale (one below `theme.zIndex.modal`, so above app bars and drawers and below dialogs) instead of the token scale, takes optional `zIndex` and `topInset` props, and is never taller than the room under the app's top bar, so its header cannot slide under it.

## 0.66.0

### Minor Changes

- 2f6a74a: ui-request: inbox-avatars-prefetch. `ConversationThreadCard.counterpartAvatarUrl`, `ProfileSidePanel.avatarUrl` and `PersonChip.avatarUrl` show the other person's profile photo (lazy loaded, initials when absent or broken). `ConversationThreadList` gains `onPrefetchThread` (called on row hover and focus) and moves focus between rows with ArrowUp, ArrowDown, Home and End.

## 0.65.1

### Patch Changes

- 493ce01: ConversationThreadList: `conversationId` is now optional. Omit it for a list that spans conversations (one row per buyer); the mismatch check only runs when it is given.

## 0.65.0

### Minor Changes

- 341fd7a: TaskHub: a task can carry an optional `chip` (`label`, and `tone` of `error`, `warning`, `success` or `neutral`, default `error`) drawn after the title, for example a red "Needs adding" on a row with missing parts. The chip text is part of the row's accessible name. Rows without a chip are unchanged. ui-request: taskhub-chip

## 0.64.0

### Minor Changes

- 074ad74: Add ActionTile and ActionTileGroup: square-ish tiles that each lead to a next step, an icon over a short label, the main one filled with the dark green. A group is a list of three columns on a laptop and one column on a phone. ui-request: action-tile
- 13d66ec: Add BannerCard, a shop's card: a banner, the shop's mark overlapping it, the name and a line, tags over the banner, two small tiles and an action. With `preview` it is drawn as a figure with an eyebrow and a caption and nothing in it is focusable, for the new-shop form. ui-request: banner-card
- d05a9b4: Add a quiet `line` look to LinkAvailability: one line under a shop-name field with a tick when the link is free, a spinner while it is checked (new `checking` status and `checkingLabel`), and an error mark when taken, with the suggestions on the next line. The `box` look stays the default and is unchanged. ui-request: link-availability-quiet
- 03732a4: Add a `meter` look to MitumbaSlider for setting a value against a reference: a thick track coloured below and above the reference (`zones`), a reference marker with a text label (`reference`), a ring thumb, and `valueText` for the words a screen reader hears. Page Up and Page Down move by 10 steps. The default look is unchanged. ui-request: price-meter
- c4bf951: Add QuoteCard and QuoteColumns, one offer in a side-by-side comparison: tags, how long it is valid (in warning text when urgent), the seller with a verified mark and rating, the price per unit and total, a few facts, an optional note, and Accept and Message. The best offer has a green border. It formats nothing. ui-request: quote-card
- c8544c9: Add SentenceField, a form written as one sentence: words with inline blanks, each blank a pill that shows its value and opens the caller's picker (a list, a number or a date), with an empty state, an error state and a phone size. It is a fieldset named by its label and each blank is a button named "label: value". ui-request: sentence-field

## 0.63.0

### Minor Changes

- 217cda8: Add `banner` and `logo` variants to ImageUploader for a store page's pictures: the banner with a "Change banner" overlay button, its recommended size and uploading and failed states, and the logo with initials until an image exists and a "Change logo" link. Add LinkRow, a link with a Copy action that says "Copied" for two seconds. The square MitumbaAvatar mark now takes a one-word name as its initials (first two letters). ui-request: banner-logo-editor
- 79d8275: Add SavedReplyPicker, SavedReplyManager and Kbd. The picker is a "Replies" button that opens a searchable list of saved replies already filled in for the conversation, as a popover or a phone sheet; the first four have Alt 1 to Alt 4 shortcuts (Ctrl on macOS), and choosing one fills the reply box without sending. The manager lists the replies (drag or Alt+Up and Alt+Down to reorder, with use counts) beside an editor with a name, a message with highlighted placeholders, insert buttons and a preview. ui-request: saved-replies

## 0.62.0

### Minor Changes

- 4cba958: Extend MitumbaAvatar with a `square` shape for a shop's mark: a rounded square with the initials or the logo at any size in px, four tones (`earth`, `green`, `info`, `ink`), and an optional 3 px white ring for a mark that overlaps a banner. It is decorative unless it has `alt`. The circle is unchanged. ui-request: avatar-mark
- 9d3a5f1: Extend ChatThreadV2 with `composerStart` (before the attach button), `headerActions`, a read-only preview (`readOnly`, `previewCount`), `composerRef` (focus the field after filling it), and a `console` look with laptop and phone headers. ThreadSubjectHeader gains a bordered `card` look with a pill action. Add PersonChip, the phone header's chip that opens a sheet about the other person. Defaults are unchanged. ui-request: chat-thread-slots
- 5ea95af: Add InvitationCard, an invitation to join a team: the team's mark and name with a tag, who invited you and when it expires, a strip saying what the role allows, Decline and Accept, and a step-up inside the card when accepting needs a second factor first (Accept is disabled and focus moves to its button). Regular and compact densities, busy and error states. ui-request: invitation-card
- e394d34: Add ProfileSidePanel, the column beside a conversation about the other person: avatar, name and a line, a verified badge, up to three figures, the current subject, up to three other threads with "+N more · View all", and a Report button. It has a loading state and never fetches. ui-request: profile-side-panel
- f3e4d9c: Add StarRating, RatingSummary and ReviewRow, a shop's reviews: the average, the count and five bars, and each review with the buyer, stars, date, piece and text, then either the shop's reply (editable for a while) or a box to reply that submits from the button or Ctrl or Cmd with Enter. ui-request: review-components
- 7797ec6: Extend ProfileNavList with `groups`: an eyebrow over a card of rows for each group, rows with an icon, label, an optional count badge (with `badgeLabel` words in the row's name), a chevron, and a `danger` tone for a destructive row. The ungrouped list is unchanged. ui-request: settings-nav-list
- 7d12749: Add a `numbered` variant to SetupChecklist: a head with a meter and progress text, numbered steps, the step to do next tinted with a solid action, done steps struck through, and a locked step that says why. New item fields `main` and `lockedReason`, a `locked` status, and a `progress` prop. The other variants are unchanged. ui-request: setup-checklist-numbered
- e034bf6: Add photo-led row looks to ConversationThreadList: `rowLook` of `list` (inbox), `mini` (side panel) or `history` (all threads), each led by the subject's photo with the other person's initial on it, then the subject, time, person, last message and unread count. History rows can be grouped with `sections` and mark the thread being read with `currentId`. New thread card fields: `photoUrl`, `counterpartInitial`, `counterpartName`, `lastMessagePreview`, `lastActivityLabel`, `stateChip`. The default look is unchanged. ui-request: thread-list-row
- 8e21656: Add ViewMenuButton and LayoutPicker, a page's view switch. The button names the current view with an Auto tag while the page picks for itself and a "Back to auto" link once a view is kept. It opens a picker with a switch, a rule line and the layouts as small pictures (a radio group), as a popover under the button or a bottom sheet on a phone. ui-request: view-menu

## 0.61.0

### Minor Changes

- f3010e1: Extend DestructiveConfirmDialog with a console look (a 22 px card on a laptop, a sheet on a phone), content between the description and the buttons, a dismiss label, confirmDisabled, an error line, a width, and blockers as objects; add BlockerList, the list of what stops an action. The classic dialog is unchanged by default. ui-request: destructive-confirm-content
- 8c51e07: Extend MitumbaModal with three presentations: drawer (a panel from the right edge, a sheet below 600 px), tallSheet (a tall bottom sheet on the page background with a draggable handle and an actions slot) and split (a fixed-size dialog with two panes, full screen below 900 px). The dialog, sheet and auto presentations are unchanged. ui-request: modal-presentations

## 0.60.0

### Minor Changes

- 023a295: AgendaList: the day as a list by time. Tasks for the seller and things that happen without them each show a time, a coloured rail (overdue, task or event), a photo or icon, a title and a line, grouped by day, with a Now line between past and future and an optional footer. Each group is a section with a heading and a list; a row reads its time, its kind in words and its title; the Now line is a named separator; a row with an href is one link and its action stays a separate control. Times and the position of the Now line come from the caller. A phone density drops the actions. ui-request: agenda-list

## 0.59.0

### Minor Changes

- 332a184: Extend MitumbaBanner: an urgent strip with a 32 px photo, a bold lead-in, a tone border and a solid action, and a new notice appearance with a white icon tile, a title, a line and an outline action (a text link under the body on a phone). Existing looks are unchanged. ui-request: banner-strip-media
- 3240185: DestinationCard and AddTile: where a seller is paid, as cards. The default destination is deep green with a pill tag; a new destination waiting out its hold is white with a tag, a progress bar filled by the hours gone and the words for the hold; other destinations are white with the caller's actions. AddTile is the dashed tile that adds one, as a button or a link; disabled it stays focusable and its hint says why. The card never counts down by itself and shows only the digits it is given. ui-request: destination-card
- bf3b816: Extend SellerDisputeResponseCard with an inline layout: no card chrome, the buyer's claim with photos, a Your side text box with a photo picker, and Send my side and Accept and refund shown together. The card layout is unchanged. ui-request: dispute-response-inline
- aeb1210: EditableTable: a bordered table whose rows are edited in place. A row label or tag, number fields with an optional prefix or suffix, and an on-sale switch per row sit under a shaded head, with an add-row action area below. A real table with a visually hidden caption and column and row headers; every field and switch is named by its column and row. Numbers accept digits only and step with the arrow keys; Enter moves to the same column of the next row. A zero in the zeroOffKey column shows the row off and turns its switch off and disables it. A cell error draws a 2 px error border and the message under the row, tied with aria-describedby. Regular and compact density, and a card per row below 600 px. ui-request: editable-table
- 67d5395: HighlightBand and HighlightBandAction: the band that leads a money page. The positive tone shows the next amount, its date and a line in white on the deep green, with a chip naming where it goes and a decorative circle hidden from assistive technology; it is a section named by its label. The failed tone is a light red band with an icon, a title that states the failure in words, a line and an action, announced as an alert. HighlightBandAction is the 38 px pill for that action, as a button or a link, with a 48 px hit area. The band never formats money. ui-request: highlight-band
- 22a5260: Add KeyValueGrid: facts as a label above its value, in equal columns or tinted tiles, with a code emphasis for values read out. ui-request: key-value-grid
- ba2a4ea: MediaTile and MediaTileMenuButton: a photo tile for a grid. The photo carries chips at three corners, then a path or title, a price, a quiet stat or the seller, and an optional action. It draws a seller's own stock (radius 18, a 190 px photo, a menu, views) and stock to buy (radius 16, a 110 px photo, a path, a price note, the seller with a verified tick, an action). With href the whole tile is one link named by its title, price and chips; the menu and the action stay separate controls. It never formats prices or units. ui-request: media-tile
- 7776386: ShareSplitEditor: shares of a whole as a stacked colour bar over a legend with an editable whole-number percentage per row, and a line that says whether they add up to 100%. The bar shows a gap as a sunken segment and clips past 100%. The total is stated in words and an icon, and a status region announces it only when the shares start or stop adding up. Optional add and remove actions and a most-rows limit; rows are never rebalanced. ui-request: share-split-editor
- 8270432: StateFlow: the states money moves through, side by side in one card and joined by chevrons, each with a coloured dot and a state name, an amount and a count; a failed cell has a light red fill and a state with nothing in it is muted. On a phone the same data is a list with a colour bar per state, whose rows are links when they have an href. An ordered list that reads each state as its name, amount and count. It never formats amounts. ui-request: state-flow
- d796af9: StepList: a blocked status (a red error mark and a dark red title, read as blocks publishing), a description line under the label in both looks, and a compact checklist look (look=checklist: 20 px marks, rows 7 px apart, a bold title with a grey line under it) for the publish checklist. The default look is unchanged. ui-request: step-list-blocked
- 3a089da: Extend MitumbaStepper with a compact look (26 px circles with the label beside, short connectors, optional clickable done steps) and a mini look (16 px icons with live labels). The default look is unchanged. ui-request: stepper-bar
- f4d6a8b: SwipeRow: a horizontal row of cards the seller swipes through on a phone, snapping card by card, with dots that show the position. The row runs to the screen edge by the page padding, takes a card width and a gap, and can be controlled. A carousel region with a named group per card (2 of 3); the row is focusable and the arrow keys move a card; a dot tap scrolls to its card and the active dot follows the scroll; the position is announced politely after a move; scrolling jumps under reduced motion. One card draws no dots and no snapping. ui-request: swipe-row

## 0.58.0

### Minor Changes

- dcd12e4: Add AmountBreakdown: the item price, each deduction and the total of a sale, as a card or bare rows with a ruled total, with an optional note and an estimate tag. ui-request: amount-breakdown
- c380fed: Add BoardColumn, BoardCard and Board: lanes of small linked cards with a count, for an orders board. ui-request: board-column
- 412e9ab: Add ContactCard: the person on the other side of an order with a Message control and, when there is one, the place the parcel goes. ui-request: contact-card
- e7ed59b: Add JourneyTimeline: a vertical list of steps joined by a line, with finished steps ticked and timed, an open slot under the current step, and compact and plan sizes. ui-request: journey-timeline
- 17b1320: ListingCard: a read-only preview mode (preview) that shows how a piece looks to buyers beside the form that edits it. It is a figure with a visually hidden caption, with no swipe, save toggle, cart or link and nothing in the tab order. It takes a width (a 1.15 times taller photo), a meta line, a shop row with an initials tile and a verified tick, and a missingPriceLabel that is shown in words in place of the price. The interactive card is unchanged. ui-request: listing-card-preview
- 9e78025: Add NextStepCard: the card for the one step a seller acts on now, with a tinted icon tile, the step's name and deadline, a body, an info row and actions, in laptop and phone densities. ui-request: next-step-card
- 30106d1: Extend SegmentedChoice with stacked and grid layouts, a radio dot or icon marker, a right-hand amount, the greenLight chosen fill, compact padding and per-option disabling. The side-by-side default is unchanged. ui-request: segmented-choice-radio
- e1e0c9d: MitumbaSwitch: a compact size (size="sm", 40 x 24 with an 18 px knob, deep green when on, an outlined off track and a 2 px focus outline), a description line under the label, and a placement of start (switch before the text) or end (switch at the right of a full-width row). The title names the switch and the line describes it; the whole row is the click target, at least 48 px tall. The default 44 x 24 switch is unchanged. ui-request: switch-row

## 0.57.2

### Patch Changes

- 52315e3: Export the seller console components from the package entry: FilterChips, SegmentedTabs, MetricTile, MetricTileGroup, Sparkline and SegmentMeter, with their prop types, and the EmptyState `EmptyStateMedia` and `EmptyStateActionConfig` and MitumbaTabs `MitumbaTabOption` types. 0.57.0 shipped them only from their folders, so consumers could not import them. ui-request: filter-chips ui-request: segmented-tabs ui-request: metric-tile ui-request: segment-meter

## 0.57.1

### Patch Changes

- ea17bb9: SetupChecklist: no more sideways scroll on a phone. The spoken status after each item's title (", done", ", checking") was drawn as an absolutely positioned span whose `width` and `height` were the number 1, which MUI reads as 100%, and no ancestor was positioned, so the span was as wide as the page. The span is now 1 x 1 px and each item that holds one (`tiles`, `list` and `accordion`) is `position: relative`. At 320 and 375 px no variant is wider than its parent; the look at widths that already fit is unchanged. ui-request: setup-checklist-overflow

## 0.57.0

### Minor Changes

- 945daa6: ActionBar: a bar fixed to the bottom of a page or a sheet that holds the page's actions. The light bar has a start group and an end group on a laptop (76 px high) and shares the width between two buttons on a phone (1 to 1.4 by default, or one full-width button). The dark bar shows a one-line summary of unsaved changes with Discard and Save changes, and announces the summary politely once when it opens. It publishes its height as `--action-bar-height` on the document, stays above the on-screen keyboard and the safe area, slides away when `open` is false and leaves the tab order. It never saves by itself: the buttons are the caller's. ui-request: action-bar
- 21a20ca: EmptyState: the console's empty and all-done panels. The new `card` variant is a white 18 px card (padding 48 x 32 px, `cardPadding` 'snug' 44 x 32 px or 'phone' 28 x 20 px) and `plain` is the same content without a card. Both take a decorative `media` (a 64 px green tile with an icon, or up to three fanned photos), a 20 or 21 px Manrope title that is a heading (h2 unless `titleLevel` says otherwise), one 13 px line and up to two actions: `action` (the existing object, or the caller's button) and an opt-in `secondaryAction`, in that order, wrapping with a 10 px gap. The standard, compact and elevated variants are unchanged. ui-request: empty-state-actions
- 579df1f: FilterChips: a row of pill chips for filtering or choosing, where the chosen chip is filled with the primary text colour. Single choice is a radio group that always keeps one chip chosen (arrow keys, Home and End move and choose); multiple is a group of toggle buttons. Chips come in 30, 32 and 34 px heights and a pill or a 10 px rounded shape, can carry a count (part of the accessible name) or a 16 px icon, can show a check when chosen, can collapse behind a "+N more" button that moves focus to the first new chip, can offer Select all and Clear, and can scroll sideways on one line with the chosen chip kept in view. ui-request: filter-chips
- 1190c0f: HeldOrderRow: a row for one order whose money is held. The item's 48 px photo (decorative, falling back to `fallbackIcon`, default "image", in `earthDark` on `earthLight` when it is missing or fails to load), the title and a second line (`buyer` and `deliveredText` joined by " · "), each on one line with an ellipsis, then the amount, formatted with the nearest `MitumbaFormatProvider` money format, over a chip (`heldLabel`) in `warningText` on `warningLight`. A white card with a 1 px `divider` border, radius 18, padding 14 by 20 (16 with `compact`, or under the `md` breakpoint when `compact` is unset). With `onPress` the whole row is a native button with a hover fill and a 2 px focus ring; without it the row is static. ui-request: held-order-row
- 3c94a37: Icon: a public Material Symbols Rounded icon. It takes its colour from the surrounding text, draws 20 px by default (`size`), the outlined glyph or the filled one (`filled`), and is hidden from assistive tech unless `label` is set, which makes it an image with that name. It replaces local icon spans in apps. ui-request: icon-element
- f7a0d05: LabelledField: the label-above wrapper that MitumbaTextField uses, exported for other controls (a select, a phone input, a code input). A label, a help line (hidden while there is an error) and an error line in an always-rendered polite live region, with the same look as the text field. Ids for the help and error lines default to `<htmlFor>-help` and `<htmlFor>-error` so a control can point its aria-describedby at them. `density` is default, compact or cell. MitumbaTextField is unchanged. ui-request: labelled-field-export
- e7ca934: MediaRow, MediaTable and MediaRowMenuButton: a divided list row with a leading photo, initials avatar, icon tile, custom mark or dashed add box, a title with an optional tag, a meta line, a chip row, trailing content and a chevron. The whole row can be one link (`href`, `linkComponent`) or one button (`onClick`) without nesting the buttons and selects inside it; those stay their own tab stops. Rows can be selected, compact, or drawn as separate cards. MediaTable puts rows in a card with an uppercase column head and optional selection with a select-all checkbox that shows a mixed state. It is a real table on a laptop and stacks to rows below 900 px, keeping the cells marked `keepOnPhone`. ui-request: media-row
- 6beb8ee: MetricTile and MetricTileGroup: a formatted number with its label and a short note, in six looks: a card with an icon and a sparkline, a compact card, a flat tile (or a small centred one with the value above the label), a strip cell, a selectable tab that drives a chart, and a swipe tile. The note takes a tone (up and down add an arrow, so a trend is never colour only), the value can be coloured for held or failed figures and sized per screen, and the tile never formats numbers. Each tile is a description list and the sparkline is hidden from assistive tech. MetricTileGroup lays tiles out as a grid, a strip in one card with divided cells, or a tablist (click, Enter, Space, arrow keys, Home and End) whose tiles control a chart panel. Also exports Sparkline. ui-request: metric-tile
- e4079a4: OTPInput (`variant="boxes"`): a code panel. `label` puts text above the boxes and names the field (aria-labelledby); `errorText` shows an error line under the boxes (role="alert", id `errorId` or a generated one, in aria-describedby) and draws the boxes in the error state; `surface="panel"` draws a grey panel (padding 14 16 16, radius 16, 1 px divider) around the label, boxes, footer and error; `footerLayout="row"` puts the countdown, or the resend link once it reaches 0:00, on the left and the change-number link on the right of one 13.5 px row under the boxes. Without these props the field looks and behaves as before. ui-request: otp-boxes-panel
- 4d29767: SegmentMeter: a row of short bars that shows how far along something is or how a whole splits up. Equal mode draws `total` segments with `filled` of them green, an optional current segment in warning or error, fixed (16 x 6, 22 x 8) or shared widths, and a caption before, after or below; it is a progressbar, or a meter with `kind="usage"`, with values clamped to the range and the caption as the value text. Proportional mode draws parts as percentages of their sum on a 14 px bar named by its parts, skips a zero part and keeps it in the legend. ui-request: segment-meter
- f386ce7: SegmentedTabs: a compact segmented control that switches a view. The `ink` look is a white bordered track with a primary-text thumb (or, with `trackless`, segments on the page background); the `track` look is a sunken track with a raised white thumb, and with `fullWidth` the flat phone track with a lighter shadow. Segments are 28, 30 or 34 px, can carry a 17 px icon and a count (part of the accessible name, optionally on the selected tab only), and the thumb slides between them except under reduced motion. `mode="switch"` is a radio group and `mode="tabs"` a tablist whose tabs control panels; arrow keys, Home and End move and choose, skipping disabled segments. ui-request: segmented-tabs
- 9b0e896: SummaryCard: a photo mark and two appearances. A row's `photo` (`src`, `size`, `fallbackIcon`) draws a decorative rounded-square photo (`object-fit: cover`, `alt=""`, fixed width and height so nothing moves while it loads) in place of `leading`; when `src` is missing or fails to load it draws the fallback icon (default "image") in `earthDark` on `earthLight` in the same box. `appearance="strip"` is a grey strip (padding 10 12, radius 14, photo radius 10, title 14 px) and `appearance="card"` a white card (padding 12, radius 16, photo radius 12, title 15 px); both keep the one-line second line with an ellipsis. `leading` is now optional. The default look is unchanged. New type: `SummaryPhoto`. ui-request: summary-card-photo
- f165ca4: MitumbaTabs: a `console` variant (underline tabs over a list or a form) and an optional `count` on each tab. Console tabs are 44 px high with 14 px labels, bold in green-dark when selected and 600 in the secondary text colour otherwise, a 3 px green indicator inset 10 px from each side over a full-width rule, no hover lift and a 48 px tall hit area. A count follows the label, is part of the accessible name ("Drafts, 3") and shows 0; a missing count shows nothing. The `primary` and `secondary` looks are unchanged. ui-request: tabs-counts

## 0.56.0

### Minor Changes

- a2b9dfc: MitumbaTextField and MitumbaSelect: two console sizes. `size="compact"` draws the labelled look with a 44 px field at radius 12, a 12.5 px label 6 px above it and 12 px help and error lines. `size="cell"` draws a 36 px field at radius 10 for a table cell. MitumbaTextField also gains `minHeight` and `minRows` for multiline fields, an `aria-label` for fields without a visible label, and a `counter` (`max`, `min`, `placement: 'suffix' | 'below'`) that counts grapheme clusters, only colours past `max`, never blocks typing and announces politely when the count crosses `min` or `max`. The default sizes and the 52 px labelled look are unchanged. ui-request: field-size-44
- 1063a21: MitumbaPrimaryButton: the pill look gains heights 34, 36, 38, 40 (with the existing 42, 44, 48 and 52), five more kinds and a leading icon by name. `variant` adds `destructive` (solid `error`), `dangerOutline` (white, `errorBorder` outline, `error` text), `onDark` and `onDarkSubtle` (for a dark bar), and `ghost` now draws a transparent pill when it has a `height`. `startIcon` draws a Material Symbols glyph before the label (19 px, 17 px at 34 to 38 px high). The new heights, the new kinds and `startIcon` use 14 px text (13 px at 34 to 38), a 7 px gap and 18 px side padding; `density="console"` gives the same to 42 to 52 px. Today's pills keep their type and padding. Every height keeps a 48 px high hit area. ui-request: pill-button-sizes
- 2dedf94: Add SearchField and SortButton. SearchField is an inline filter pill (36, 38, 40 or 42 px high, white or on the page background) that filters a list on the page: a `searchbox` named by its label, a clear button that keeps focus in the field, Escape to clear, no submit and no keyboard hint, with an optional `debounceMs`. SortButton is a 40 px pill that shows the current sort and opens a menu of radio items with the chosen one checked, with `aria-haspopup="menu"` and a name that includes the current sort. ui-request: search-field
- b85b77d: Add StatusChip, DeadlineChip and CountBadge: three read-only labels. StatusChip names a state, role or kind in three sizes (24, 22 and 20 px), as a pill or a tag, with an optional dot or leading icon, and over a photo if needed. Its tones are done, info, warn, earth, muted, error and neutral, plus `sold` and `removed`, which use the `chipSold` and `chipRemoved` tokens. DeadlineChip draws a worded time as overdue, urgent, calm or quiet. CountBadge draws a small round number in warn, soft or unread tones, hides itself at 0, caps at `max` and reads an optional label to screen readers. None of them has a role, a tab stop or a click. ui-request: status-chip

## 0.55.0

### Minor Changes

- f1aeb7c: ChipMultiSelect: a single-choice mode. `selection="single"` makes the chips a radio group (`role="radiogroup"`, `role="radio"` with `aria-checked`, arrow keys move and choose, one tab stop) where picking a chip clears the other and picking the chosen chip does nothing; `value` can be a string or a one-item array and `onChange` gets a one-item array. `rounding="rounded"` draws 12 px corners instead of pills and `textSize="sm"` draws 13.5 px text, weight 700 when on, with a 16 px check. An option can be `disabled`: in a single choice it draws quietly, for a value that is locked out. The default multi-select is unchanged. ui-request: chip-multi-select-single
- c0ee3b8: ImageUploader: a new `cover` variant for listing photos. A drop zone before any photo, then a grid whose first photo carries a Cover badge, with a light remove button on each photo, a dashed Add tile, uploading and failed tiles, and a tips line. Photos reorder by pointer drag, touch long-press or keyboard (Space to lift, arrows to move, Space to drop, Escape to cancel) with spoken announcements. New props: `tileHeight`, `dropZone`, `tip`, `coverLabel`, `onReject` and `announceLabels`; the existing `columns`, `maxImages` (8 for `cover`), `onReorder`, `onRetry`, `addLabel` and `removeLabel` apply. The `grid`, `plain`, `single` and `files` variants are unchanged. ui-request: photo-grid-cover

### Patch Changes

- Updated dependencies [e97640a]
  - @mitumba/tokens@0.4.0

## 0.54.0

### Minor Changes

- 83fae61: Add an optional phone path and optional legal links to `AuthPage`, both off by default so existing consumers are unchanged. `phoneAuth` adds a link on the sign-in and sign-up views that switches to a phone number step (a labelled `PhoneInput`, calling code from `dialCode` or the format context, `onPhoneSubmit`) and then, when the consumer sets `phoneStep="code"`, a six-box `OTPInput` code step (`onPhoneVerify`, `phoneResendIn`, `onPhoneResend`, `onPhoneChangeNumber`). All strings of the path can be replaced with `phoneLabels` (type `AuthPagePhoneLabels`). `legalLinks` and `legalLinksLabel` render `LegalLinks` under the sign-in and sign-up forms. ui-request: auth-page-phone-legal

## 0.53.0

### Minor Changes

- 50d8667: Add a `tagline` prop to `BuyerOnboardingPage`: the sentence under the hero title on the desktop side panel. The default is now "A trusted marketplace"; the component no longer names a market, so a consumer that wants a different sentence passes it. ui-request: buyer-onboarding-tagline

## 0.52.0

### Minor Changes

- a9fa902: Add `AccordionSteps`: a long form in numbered parts on one page. Done parts fold to a one-line row (a filled `check_circle` in `greenDark`, the title, the summary on one line with an ellipsis, and an underlined Edit); three or more done parts fold into one "N more done" line above the last done one (`collapseDoneAt`, `moreDoneLabel`). A done part with a `problem` shows the error mark and the problem in `errorDark` with Add, and is never folded. The open part is a 28 px `greenDark` number and a heading (`headingLevel`, default 2) that takes focus when a different part opens, then its `children`. To-do parts are grey rows with a 1px `divider` border and a numbered ring. The parts are an ordered list; the links are named with their part ("Edit Depot"); each row says its status in hidden text (`statusLabels`). Rows are padded 11 px x `basePlus`, the title is 14.5 px at line height 1.2, the summary 13 px at 1.3, and the open part's number and title are Manrope 800 at 14 px and 19 px, as in the chosen design. ui-request: accordion-steps
- 9d2ef09: Add `ChipMultiSelect`: a labelled set of pill chips that each toggle on or off, for choosing several from a short list, with an optional `other` chip that reveals a labelled text field. A `group` named by `label`; each chip a `button` with `aria-pressed` and a 48 px hit area. A chip is 38 px high, padded 0 `basePlus`, radius `full`; off has a 1px `border` on white, on has a 2px `greenDark` border, a `greenLight` fill, `greenDark` text and a 17 px `check`. Chips wrap with gap `md`. `onChange` gets the new list in option order, with `other` (exported as `CHIP_MULTI_SELECT_OTHER`) last; `max` disables the chips that are off once reached; `helperText` and `error` sit under the chips as in the labelled field. The chip text is weight 600 at line height 1, as in the chosen design. ui-request: chip-multi-select
- 9c64bc0: Extend `ImageUploader` `variant="grid"` with `plain`: the grid of the chosen onboarding design, without the cover badge or reordering. Square photo tiles (radius `control`, `backgroundSunken` while loading, the photo `cover`), each with a 30 px round remove button (`backgroundDark` at 66%, a white 18 px `close`, 6 px from the top and right, 48 px hit area, named "Remove photo N"; while a photo uploads the tile shows progress and the button cancels), one dashed Add tile (2px `border`, a 24 px `add_a_photo` and the `addLabel`, default "Add", in `greenDark`; a button that opens the picker and takes drops, gone at `maxImages`) and a `countLabel` line in `textStyles.bodySm` weight 700, `greenDark` once `min` is met, `warningText` below it and `errorDark` below it once `submitted`, announced politely. `columns` is a number or `{ base, md }` (default 3, and 5 from 600 px), gap `mdPlus`. The Add label is 13 px at weight 700 and line height 1.2, as in the chosen design. The existing grid is unchanged. ui-request: photo-grid
- 11b25eb: Add `ReviewReasons`: the reasons a reviewer gave for sending an application back, one card per part. A `ul` of cards on `warningLight` with a 1px `warningBorder` border (the chosen design's #F6D3A8), radius `xl`, padding `basePlus` x `lg`, gap `md`, `mdPlus` apart. Each card has the part's `title` as a heading (`headingLevel`, default 3), an underlined `fixLabel` link named with its part ("Fix Proof of stock", 48 px hit area) that calls `onFix(id)`, and the `reason` as plain text in `warningText`. A reason in `fixedIds` shows a 20 px filled `check_circle` in `greenDark` and `fixedLabel` instead of the link. The title is Manrope 800 15 px, the reason 14 px at line height 1.45 and Fix 14 px at 1.2, as in the chosen design. ui-request: review-reasons
- 3c9622c: Add `SegmentedChoice`: two or three choices side by side, each a box with a `title` and one `description` line; one is chosen. A radio group (`role="radiogroup"` named by `label`, shown above when `showLabel`; each option a `role="radio"` button with `aria-checked`), one tab stop, arrow keys move and choose. The grid has one column per option with gap `md` at every width. An option is padded `base` x `basePlus`, radius `control`, 1px `border` on white, at least 48 px high; the chosen one has a 2px `greenDark` border and a `greenTint` fill (the chosen design's #F6FBF7; the contract named `greenLight`). The title is 14.5 px at weight 700 and line height 1.2, the description 12.5 px at 1.3 with a 3 px gap, as in the chosen design. ui-request: segmented-choice

## 0.51.0

### Minor Changes

- bbe58d3: Add `CaptureTips`: a box shown before a selfie, with a 64 x 78 oval holding a 36 px `face` icon in `greenDark` on a 3 px dashed `green` border, and a `ul` of short `tips`, each with an 18 px `check` in `greenDark` and its text in `textPrimary`. The box is `background`, radius `card`, padding `lg` x `lgPlus`, gap `lg`; the tips have gap `sm` and a `md` gap to their tick. The oval and icons are `aria-hidden` and the box takes an `aria-label`. The tips are 14 px at line height 1.3, as in the chosen design. Display only: it never touches the camera. ui-request: capture-tips
- a0a738e: Extend `MitumbaCheckbox` with `appearance="card"`: a label as a bordered card for a separate, explicit consent. Padding `basePlus` x `lg`, radius `xl`, a 24 px box with a white 18 px `check`; checked draws a 2 px `greenDark` border on `greenTint`, unchecked a 1 px `border` on white with a 2 px `controlBorder` box, `error` a 2 px `errorDark` border with the message under the card. The label is now a `ReactNode` (a string still works); links inside it do not toggle it. New props `appearance` (default `plain`, today's look), `error` and `id`. The paragraph is 14 px / 600 / 1.45 and the box radius 7, as in the chosen design. ui-request: consent-check
- 2fa4eef: Extend `MitumbaDatePicker` with `labelPlacement="above"`: the labelled date field. The label sits above a 52 px field (radius `control`, 1px `border`, 2px `greenDark` on focus, 2px `errorDark` on error) holding a typeable date in the order and with the separator of the locale of `useMitumbaFormat().money.locale` (for example "14 / 03 / 1994") and a 21 px `calendar_month` button in `textSecondary` (48 px hit area, named by `chooseLabel`, default "Choose date"). The calendar opens from the button and from Alt+Down as a labelled dialog with arrow-key, Home, End and PageUp/PageDown navigation, month and year buttons, a locale first day of the week and day names. New optional props: `help`, `error`, `minDate`, `maxDate`, `id`, `placeholder`, `chooseLabel`, `previousMonthLabel`, `nextMonthLabel`, `previousYearLabel`, `nextYearLabel`. The default `inside` look is unchanged. ui-request: date-field
- 742e8c9: Extend `ImageUploader` with `variant="files"`: a `ul` of file rows and a dashed add row. A row is white with a 1px `divider` border, radius `control`, padding `mdPlus` x `base`, a 40 px square on `background` with a 22 px `image` or `picture_as_pdf` icon, the `name`, the `sizeLabel` in `textSecondary` and a 21 px `delete` remove button (48 px hit area, named "Remove {name}"). An uploading row shows a 6 px `progressbar` (`backgroundSunken` track, `green` fill, named by the file) and the percentage; a failed row has a 2px `errorDark` border, the `errorMessage` and a Retry (`onRetry`) beside remove; a finished upload is announced politely. The add row is a 56 px dashed `border` button in `greenDark` that opens the picker and takes drops; `maxImages` is enforced and `maxReachedMessage` replaces the add row. New optional props: `accept`, `addLabel`, `removeLabel`, `retryLabel`, `onRetry`, `uploadedLabel`, `maxReachedMessage`, and on `UploadedImage` `name`, `sizeLabel`, `progress`, `mimeType`, `errorMessage`. `onReorder` is now optional. The name is weight 600, the size and percentage 12.5 px, the add label 14.5 px and the file square radius 10, as in the chosen design. ui-request: document-uploader

## 0.50.0

### Minor Changes

- 2cade0f: Add `FactList`: rows of a label and a value, each with a 21 px icon, in a grey box (radius `card`, `background` fill, 1px `divider`), drawn as a description list (`dl` with `dt` and `dd`, icons hidden from assistive tech). A long value wraps under its label instead of being cut. Display only. ui-request: fact-list
- 9e60639: Add `HeldMoneyNotice`: a `role="status"` card saying money is held until something is done. A 24 px `account_balance_wallet` icon in `warningText`, the `heading` in `textStyles.bodyLg` at weight 700 with its `{amount}` marker replaced by the amount in bold, in the money format of the nearest `MitumbaFormatProvider` (the component takes no currency), the `description` in `textStyles.bodySm` and `warningText`, and a 44 px `actionLabel` pill that calls `onAction`. Laptop: a row on `warningLight` with a 1px `warningBorder` border, radius `card`, padding `lg` x `lgPlus`, gap `basePlus`. `compact` (default: follows the `md` breakpoint) stacks it with a full-width action. The heading's line height is 1.35 and the description's 1.4, as in the chosen design. ui-request: held-money-notice
- 20262a1: Add `PayoutMethodPicker`: a radio list of ways to be paid (`radiogroup` named by `aria-label`, one tab stop, arrows move and choose, Space chooses). Each row shows a 44 px `mark` with an optional tint, a `title` and a `description` line and a 22 px radio; the chosen row has a 2px `greenDark` border, a `greenTint` fill and an 11 px dot, and shows its `children` (for example a phone field) under it. An optional `more` row (a dashed button with a 48 px hit area) and a `note` drawn as an info notice with a `badge` icon sit under the list. The component holds no provider, country or name. ui-request: payout-method-picker

## 0.49.0

### Minor Changes

- 19aa7be: Extend MitumbaModal with a bottom sheet: presentation dialog, sheet or auto (sheet below 900 px, decided on open), closeLabel for the close button, and roomy and scrimOpacity for the payout, identity and Home-dimmed sheets. The dialog is unchanged. ui-request: modal-sheet
- d912fc0: Match the chosen designs in OnboardingFrame, as plain dimensions with the existing families, weights, line heights and letter spacing: the `band` title is 38 px on a laptop and 26 px on a phone (was 36 / 24); the split form title is 30 px on a laptop and 26 px on a phone (was 28 / 24); the split photo headline is 38 px on a laptop and 22 px on a phone (was 36 / 24) and its supporting line is 16 px (was 15). ui-request: onboarding-frame
- 6baca4c: Add SetupChecklist: the get-ready-to-sell list drawn five ways from the same items (tiles, list, next, folded, accordion), with read-only mode, loading, error and all-done states. All texts are props. ui-request: setup-checklist
- 228c695: Add ShareLinkBox: a box that shows an address as selectable text with Copy and Share buttons, a polite live region announcing the copy, and a text fallback when the clipboard is blocked. MitumbaPrimaryButton accepts height 42. ui-request: share-link-box
- 9e73288: Add ShopPreviewStrip: a display-only strip showing a shop's mark, name, link line and a small label, with placeholders while the name is empty. ui-request: shop-preview-strip
- 16f96b1: Add TaskHub: the hub for opening a shop on a phone, a green band with a progress ring and a list of tasks that each call onOpenTask, and a main action disabled until all tasks are done. MitumbaPrimaryButton accepts an optional aria-describedby. ui-request: task-hub

## 0.48.0

### Minor Changes

- b49072e: Add `AccountChip`: the signed-in person's chip at the top of a page, with an avatar (initial or image), the name and a chevron. A button with `aria-haspopup="menu"`, `aria-expanded` and a required `ariaLabel`; the app opens its menu from `onClick`. `tone` `onGreen` for the band. The name truncates at 180 px, and under 480 px the avatar stands alone. ui-request: account-chip
- d8e607b: Add `InfoLine`: a short rule or note under a form or a choice, with a small info icon beside the first line and no background. `icon` (Material Symbols name, default `info`) and `centered` (centres the row; the text stays left-aligned). The icon is `aria-hidden` and the text is a plain paragraph. ui-request: info-line
- e70e02b: In the `card` look of `OnboardingFrame`, draw the title at 30 px on a laptop and 26 px under 600 px, as plain dimensions with the `headline` style's family, weight 800, line height 1.15 and letter spacing -0.02em (was 28 / 24 px). The `band` and `split` looks are unchanged. ui-request: onboarding-frame-card-title
- bdbdd89: Add `actionsLayout` to `StatusPanel` (default `'stack'`, unchanged). `'inline'` puts the actions in a centred row from 600 px, the first (primary) at its own width and the rest as links beside it, gap `lgPlus` (18 px); under 600 px it is the full-width button with the link centred under it, gap 16 px. DOM order is screen order. ui-request: status-panel-actions
- af9c39d: Add `TextLink`: an inline underlined text link in the brand colour, for a quiet second action beside or under a button. Renders an anchor with `href` and a button with `onClick`. `size` `md` (15 px, weight 700) or `sm` (14 px), `tone` `onGreen` for the band, `disabled` (a disabled anchor loses its `href`). The underline thickens on hover, the focus ring is 2 px, and the hit area is 48 px high. ui-request: text-link

## 0.47.0

### Minor Changes

- ebe4175: Add `IconPointList`: a `ul` of points, each a tinted icon square (`greenLight` with a `greenDark` Material Symbols glyph, `aria-hidden`), then a title (Open Sans 700 14.5 px, `textPrimary`) and one line (13.5 px, weight 500, line-height 1.4, `textSecondary`) 3 px under it, `base` from the square. `size="sm"` (default): 36 px squares with radius 11 and 20 px glyphs, rows `base` apart. `size="md"`: 38 px squares with radius `lg` and 21 px glyphs, rows `basePlus` apart. Optional `aria-label` names the list. ui-request: icon-point-list
- fa3fd87: Add the strip look to `MitumbaBanner` with `appearance="strip"` (the default, `'banner'`, is unchanged), and make `title` optional. The strip: a row, items at the top, gap `mdPlus`, padding `base` x `basePlus`, radius `control`, with a filled 20 px icon 1 px low, the text (`children`, Open Sans 600 14 px at line-height 1.45, `flex: 1`) and an optional underlined action (`actionLabel`, `onAction`; 700 14 px, 3 px underline offset, no wrap, a 48 px hit area). Tones: `error` (`errorLight`, `errorDark`, `error`), `info` (`infoLight`, `infoDark`, `info`), `success` (`greenLight`, `greenDark`, `check_circle`), `warning` (`warningLight`, `warningText`, `schedule`); `icon` may be a Material Symbols name such as `link_off`. The error strip is `role="alert"`, the others `role="status"`; the strip has no title and no close button. ui-request: inline-notice
- 9491fe6: Add the labelled look to `MitumbaTextField` with `labelPlacement="above"` (the default, `'inside'`, is unchanged). A real `label` above (Open Sans 700 14 px, `textPrimary`), 7 px to a 52 px field with radius `control`, padding 0 `basePlus`, gap `mdPlus` between the slots and the text, white with a 1px `border`; the text in `textStyles.input` cut with an ellipsis, the placeholder in `textSecondary`. Focus draws a 2 px `greenDark` border and an error a 2 px `errorDark` border without changing the field's size. Under the field, 7 px down: the help line (13.5 px, weight 500, line-height 1.4, `textSecondary`) or, replacing it, the error line (a filled 17 px `error` icon 1 px low, `sm` gap, 13.5 px at weight 600 in `errorDark`) in a polite live region. The input gets `aria-invalid` and `aria-describedby` for the line shown. A password is spaced 0.18em and has a 21 px `visibility` toggle button with a 48 px hit area and `aria-pressed`. Disabled is `backgroundSunken` with `disabledText`; read-only stays focusable. New optional props on both looks: `id`, `autoComplete`, `inputMode`. ui-request: labelled-field
- f13f7b1: Add `LinkAvailability`: the line under a name field that says whether the address `base` + `slug` is free (`short` shows only the path of `base`, for example "/s/<slug>"). Free: a `greenLight` row (radius `control`, padding 11 x `basePlus`, gap `md`) with a filled 19 px `check_circle` and "<link> <freeLabel>" in Open Sans 600 14 px `greenDark`, one line with an ellipsis. Taken: a `warningLight` box (radius `control`, padding `base` x `basePlus`, gap `mdPlus`) with an 18 px `link_off` and "<link> <takenLabel>" in `warningText`, then the `suggestions` as chip buttons in a wrapping row (gap `md`): 36 px high, padding 0 13 px, radius `card`, 600 13.5 px, white with a 1px `border`, or for `selected` a 2 px `greenDark` border, `greenLight` fill, `greenDark` text and a 16 px `check`; `aria-pressed`, a 48 px hit area, `onSelect(slug)`. The box is a polite `role="status"`, the chips are a group named by the sentence, and `pending` sets `aria-busy` while keeping the last result. ui-request: link-availability
- 8d4a5ff: Add `OptionalSection`: a dashed row (radius `control`, white, 1px dashed `border`) that is one button toggling a region of optional fields. The row: padding `basePlus` x `lg`, gap `base`, a 22 px `greenDark` icon, the title (Open Sans 700 14.5 px, `textPrimary`) and the description (13 px, weight 500, line-height 1.3, `textSecondary`) 3 px apart, and a 22 px `expand_more` chevron in `textSecondary` that turns to `expand_less` when open. The button has `aria-expanded` and `aria-controls`, its name includes the description, and focus stays on it when it opens. The children show under the row inside the same border (gap `lg`, padding `lg`) and stay mounted while closed, so their values are kept. Controlled (`open`, `onOpenChange`) or uncontrolled (`defaultOpen`). ui-request: optional-section
- 8562f97: Add `variant="boxes"` to `OTPInput` (the default, `'classic'`, is unchanged): one real input (`autocomplete="one-time-code"`, `inputMode="numeric"`, `pattern="[0-9]*"`, named by `aria-label`) drawn as six `aria-hidden` boxes. Each box is `size` wide (default 52, 40 to 58) and `size` x 1.15 high, radius `control`, white with a 1px `border`, the digit in Manrope 800 at 46% of the width. While focused, the next empty box has a 2 px `greenDark` border and a 2 px blinking caret half the box width high (still under `prefers-reduced-motion`). `error` draws all six with a 2 px `errorDark` border and no caret, keeps the digits, sets `aria-invalid` and adds `errorId` to `aria-describedby`. Boxes are `gap` apart (default `mdPlus`, `md` under the `md` breakpoint). Digits only, at most six; a paste fills all boxes; `onComplete` fires once at the sixth digit and again only after a digit was removed and added. Optional lines, 18 px apart (16 px on a phone): a "Change number" link above (`changeNumberLabel`, `onChangeNumber`) and under the boxes a countdown (an 18 px `schedule` icon and `resendCountdownLabel` with `{time}` as m:ss, counting down from `resendIn` once a second, not live) that becomes the resend link (`resendLabel`, `onResend`) at 0:00 or on `error`, announced once. New props: `variant`, `size`, `gap`, `aria-label`, `errorId`, `autoFocus`, `resendIn`, `resendCountdownLabel`, `resendLabel`, `onResend`, `changeNumberLabel`, `onChangeNumber`. ui-request: otp-boxes
- 80653bb: Add the labelled look to `PhoneInput`: setting `label` draws the label above a 52 px field with radius `control` (the labelled-field look), with `help` or `error` under it. Without `label` the field is unchanged. On the left the calling code from the `phone` prop or `MitumbaFormatProvider` (Open Sans 600 15.5 px, 34 px high, a 1px `divider` rule `mdPlus` after it) with a decorative 18 px chevron; the number is grouped with `groupNationalDigits` when not focused, the placeholder is `nationalPlaceholder`, and `onChange` still gives digits only, at most `maxNationalDigits`. The input is `type="tel"`, `inputMode="tel"`, `autoComplete="tel-national"`, named by the label and the calling code. On the right: `verified` with `verifiedLabel` shows a 28 px `greenLight` chip (radius `control`, padding 0 10 px, `greenDark` 700 13 px text, a filled 16 px `verified` icon `xs` before it), read after the value through `aria-describedby`; otherwise `onVerify` with `verifyLabel` shows a 34 px `greenDark` pill button (padding 0 `basePlus`, white 700 13.5 px text, a 48 px hit area, described by the field label), and `verifying` adds a 16 px spinner, disables it and sets `aria-busy`. `verified` wins over `onVerify`. New optional props: `label`, `help`, `verified`, `verifiedLabel`, `onVerify`, `verifyLabel`, `verifying`, `id`. ui-request: phone-field-verify
- 53c7b47: Add the labelled, searchable look to `MitumbaSelect` with `labelPlacement="above"` (the default, `'inside'`, is unchanged). The labelled-field look (label above, a 52 px field with radius `control`, 1px `border`, 2 px `greenDark` focus and 2 px `errorDark` error borders, the help or error line under it) with the value or placeholder in `textStyles.input` and a 22 px `expand_more` in `textSecondary`. It is one combobox input (`role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`): typing filters the list (with `searchPlaceholder` while open), Up and Down move, Enter picks, Escape closes, focus stays on the field. The list is a `listbox` of `option`s with `aria-selected`, 48 px high, in the library's menu look, the chosen one ticked, and `emptyLabel` when nothing matches. `label` defaults to the region label and empty `options` to the region options of the nearest `MitumbaFormatProvider`. New optional props: `labelPlacement`, `help`, `searchPlaceholder`, `emptyLabel`, `id`. ui-request: searchable-select
- 8474f4c: Add `shape="none"` to `StatusPanel`: the spinner (or glyph) is drawn alone at 44 px (`iconSize` overrides, for example 48) with no circle or square behind it, still `aria-hidden`. ui-request: status-panel
- 47a5acc: Add `StepHeader`: the line above a step title. A row with the text, from the `label` template (default "Step {step} of {total} · {name}"), in `textStyles.eyebrow` upper-cased by CSS in `textSecondary`, and one `aria-hidden` dot per step on the right: 8 px high, radius `xs`, 5 px apart, the current one 24 px wide and the others 8 px, `greenDark` up to and including the current step and `border` after it. The text is a paragraph, not a heading. ui-request: step-header
- 2e18a6f: Add `SummaryCard` and `SummaryMark`: a grey box (a `ul`, gap `base`, padding `lg` x `lgPlus`, radius `card`, `background` fill, 1px `divider`) with one row per entry and a 1px `divider` rule between rows. A row has the `leading` mark, gap `base`, centred: a string draws that Material Symbols glyph at 20 px in `textSecondary` with the title in Open Sans 500 14 px at line-height 1.35; any other node (for example `SummaryMark`, a 46 px `earthLight` square with radius `control` and `earthDark` initials in `textStyles.titleSm`) is drawn as given with the title in `textStyles.titleSm` and an optional second line (13.5 px, weight 500, line-height 1.3, `textSecondary`, one line with an ellipsis) 4 px under it. Rows with `onEdit` show an edit button styled as an underlined `greenDark` link (14 px, weight 700, 3 px offset) named "<editLabel> <title>", with a 48 px hit area. ui-request: summary-card

## 0.46.0

### Minor Changes

- aed6209: Add `ChoiceGroup` and `ChoiceCard`: a radio group of cards, each with a coloured icon square (`greenLight` + `greenDark`, or `earthLight` + `earthDark` with `tone="earth"`), a title and a list of facts with check marks. `layout="tile"` is a column (padding `xxl`, radius `xxl`, 52 px icon square) shown two across with gap `lg`; `layout="row"` is compact (padding `basePlus` x `lg` x `lg`, radius `cardLg`, 40 px icon square) stacked with gap `base`. The group follows `md`: tiles from `md` up, rows below, unless `layout` is set. The chosen card has a 2 px `greenDark` border, a `greenTint` fill and a 12 px dot in a 24 px ring. Role `radiogroup` with `radio` children, one tab stop, arrow keys move and choose, Space chooses, a click anywhere on the card chooses; `onChange` fires once per change. Each card is named by its title and described by its facts. `icon` takes a Material Symbols name (the app loads the font) or an element; `disabled` draws 50% opacity and is not focusable. ui-request: choice-card
- 2ca69f0: Add `LegalLinks` and `AgreeLine`. `LegalLinks` is a `nav` (named by `aria-label`) of plain anchors in the order given: a wrapping row, gap `sm` x `lgPlus`, `textStyles.bodySm` in `textSecondary` (white with `tone="onGreen"`), underlined at a 3 px offset in the link colour at 45%, each with a 48 px high hit area and a 2 px `greenDark` focus outline. `AgreeLine` is a `textStyles.bodySm` sentence built from text and link `segments`; links are `textPrimary`, weight 700, underlined at a 3 px offset. Neither adds links of its own or reads any consent state. ui-request: legal-links
- cf94de8: Add `OnboardingFrame`: the `main` page that onboarding screens sit in, in three looks. `variant="card"`: a card (480 px, 780 px with `wide`; padding `xxxlPlus`, radius `frame`, shadow `frame`) on the page `background` with a 1250 px rosette behind it; on a phone the card is inset `basePlus`, radius `xxl`, shadow `frameCompact`, with a 700 px rosette. `variant="band"`: a `greenDark` band (310 px, 330 px with `bandExtra`; 236 px and 120 px when `plain` on a phone) with a white rosette at 55% opacity, the title in `textStyles.display` (`headlineSm` on a phone) and the card rising out of it (500 px, 820 px with `wide`, radius `dialog`). `variant="split"`: a 560 px photo panel under a `greenDeep` to `earthDark` overlay with the white logo and headline, and a 420 px form column. The frame owns layout only: the `logo`, `title`, `subtitle`, `account` chip and `legal` slot are passed in. `size="auto"` switches at the `md` breakpoint (900 px). The title is the page `h1`; the rosette is an `aria-hidden`, non-interactive SVG (`backdrop={null}` removes it). ui-request: onboarding-frame
- 18f8e66: `MitumbaPrimaryButton`: add the pill look. New `variant="greenDark"` (greenDark fill, white `textStyles.button` text, 52 px by default) and new optional props `height` (44, 48 or 52; radius is half the height, padding 0 `xxl`, 20 px icons `mdPlus` from the text, a 48 px hit area), `type` (default `'button'`) and `href` (renders an anchor). `variant="outline"` with a `height` is the white second pill (1px `border`, `textPrimary`). In the pill look `disabled` keeps the button focusable with `aria-disabled` (fill `backgroundSunken`, text `disabledText`), `loading` shows a 20 px spinner before the text and keeps the label, focus shows a 2 px `greenDark` outline at a 2 px offset, and the spinner stops under `prefers-reduced-motion`. Existing variants and sizes are unchanged. Storybook now loads Manrope and Open Sans for `tokens.typography.fontFamilies`. ui-request: pill-button
- 091c5da: Add `MitumbaProgressBar`: an 8 px track (`backgroundSunken`, radius `xs`) with a `green` fill as wide as `value`, under a row with the `label` (`textStyles.label`, `textPrimary`) and the percentage (`textStyles.label`, `textSecondary`), gap `md`. `value` is clamped to 0..100; the fill eases over 200 ms, with no transition under `prefers-reduced-motion`. It is a `role="progressbar"` with `aria-valuemin`, `aria-valuemax` and `aria-valuenow`, named by the label or `aria-label`. Props: `value`, `label`, `showValue` (default true), `aria-label`, `sx`. ui-request: progress-bar
- c211efc: `MitumbaSkeleton`: add an optional `tone` prop. `tone="default"` draws the grey shimmer, `linear-gradient(90deg, backgroundSunken, shimmer 60%, backgroundSunken)`, radius `md` unless `borderRadius` or `variant` says otherwise, with a slow opacity pulse that stops under `prefers-reduced-motion` (the block is then flat `backgroundSunken`). `tone="accent"` draws a flat `greenLight` block. With a tone the block is `aria-hidden` and takes `sx`. Without `tone` the block is unchanged. ui-request: skeleton-shapes
- 71e8501: Add `StatusPanel`: a centred result or wait. A round status icon (68 px, 60 px under `md`, or `iconSize`) tinted by `tone` (`done` = `greenLight` + `greenDark`, `info` = `infoLight` + `infoDark`, `warn` = `warningLight` + `warningText`, `error` = `errorLight` + `errorDark`, `earth` = `earthLight` + `earthDark`) with a Material Symbols glyph at 52% of the circle (`verified` is filled), or `icon="spinner"` for a ring at 55% of the circle; `shape="rounded"` draws a 64 px square with radius `cardLg`. Then the title (`textStyles.headline`, `textStyles.headlineSm` under `md`, `mdPlus` under the icon, level set by `titleLevel`, default 2), a `textStyles.bodyLg` description in `textSecondary`, optional `children`, and `actions` stacked full width with gap `base`. It is `role="status"` (polite) or `role="alert"`, the icon is `aria-hidden`, and focus moves to the title when the panel appears. ui-request: status-panel
- 764120f: Add `StepList`: an ordered list (`ol`, named by `aria-label`) of steps that are `done`, `current` or `todo`. `marks="icons"` draws Material Symbols Rounded marks (the app loads the font): a filled `check_circle` in `greenDark` (20 px, 21 px when framed), `radio_button_checked` in `greenDark`, `radio_button_unchecked` in `textTertiary`; rows `mdPlus` between mark and label, `md` apart. `marks="numbers"` draws 28 px circles: the current one `greenDark` with a white number, the others white with a 2 px `border` ring and `textSecondary` numbers. `framed` puts the list in a box (padding `lg` x `lgPlus`, radius `card`, `background`, 1px `divider`) with rows `base` apart. Labels are `textStyles.body` (`textStyles.label` for the current step; `textSecondary` for icon to-do steps); an optional `detail` sits on the right in `textStyles.caption`. A `busy` current step shows a 19 px spinner (static under `prefers-reduced-motion`). Each step's state is in visually hidden text, and a step turning `done` is announced through a polite live region. ui-request: step-list

## 0.45.1

### Patch Changes

- Updated dependencies [ab4ba00]
  - @mitumba/tokens@0.3.0

## 0.45.0

### Minor Changes

- 3ab675e: Add `FlashDialog`: a pop-up alert over the page. A centred card up to 480px wide, a bottom sheet under 600px, or the console dialog style (`variant="console"`). Props: `flash` (`kind`, `title`, `body`, `meta`, `image`, up to 2 `actions`, `numbers` with `expiresAt` for number matching, `dismissible`), `queue`, `onAction`, `onPickNumber`, `onDismiss`, `busy`, `titleLevel`, `kindLabels`. Alerts that are not dismissible ignore Esc, backdrop clicks and swipes.

## 0.44.0

### Minor Changes

- 9000d2f: SearchFilterSheet: `desktopPresentation="dialog"` opens it as a centred modal dialog on desktop, `facets` / `selectedFacets` / `onFacetsChange` add sections such as brand, colour and size with result counts and swatches, and `showLocation` hides the Location section.

## 0.43.0

### Minor Changes

- 7c884fa: `MitumbaSwitch` takes an optional `ariaLabel`, the accessible name for a switch shown without a visible `label` (for example a table cell). Ignored when `label` is set.
- 7c884fa: New `NotificationPreferencesGrid`: notification settings as a category × channel grid. One switch per channel a category uses, a lock and hint on required categories, unavailable channels disabled with their value kept, a spinner on cells being saved, and skeleton rows while loading. Cards on phones; a table with sticky channel headers from 600px. Also exports `DEFAULT_NOTIFICATION_COLUMNS` and the types `NotificationPreferencesGridProps`, `NotificationPreferenceRow`, `NotificationPreferenceChange` and `NotificationChannel`.
- 7c884fa: New `QuietHoursField`: an on/off switch with "From" and "To" 24-hour times. Times are disabled while quiet hours are off, incomplete times are not reported, and an end earlier than the start is labelled as an overnight window. Optional description and time-zone line. Also exports `isOvernight` and the types `QuietHoursFieldProps` and `QuietHoursValue`.

## 0.42.0

### Minor Changes

- 9778569: `SearchFilterSheet` takes an optional `categories` prop: the category chips to offer, in display order. Without it the sheet keeps its eight default categories.

## 0.41.1

### Patch Changes

- 4b06149: CartItem no longer widens its container on narrow screens: the card sizes its border-box to the container, and a selectable card uses tighter padding, spacing and a 64px photo on phones.

## 0.41.0

### Minor Changes

- 3fc827e: CartItem: `selected` and `onSelectedChange` add a selection circle on the card's left, so a buyer can pick which items to order. An unpicked card is dimmed. Without `onSelectedChange` the card is unchanged.

## 0.40.0

### Minor Changes

- 32b4387: OrderCard: new `images` prop stacks up to four item photos (the first on top), and `itemCount` shows "N items" for multi-item orders. The Track action now renders only when `onTrack` is set and the status is `shipped`.

## 0.39.0

### Minor Changes

- 356a795: Add `NotificationItem` and `NotificationBell`:
  - `NotificationItem` is one row of a notification feed. It shows:
    - a category icon, the title (one line), the body, and the time ("5 min ago", with the full time as the element's title);
    - an unread marker, and "×N" when several events were collapsed into the row;
    - up to two action buttons, at least 44 px tall.
    - The whole row can be a link (`link`). The row link and the actions call `onNavigate`, and an action never also triggers the row.
  - `NotificationBell` is the bell icon with the unread badge:
    - the badge is hidden at 0 and shows "99+" above 99;
    - it has a polite live region for count changes;
    - it renders as a button (`onClick`) or a link (`href`, optionally through a router `linkComponent`).
  - Exports `NotificationLink`, `NotificationAction` and `NotificationCategory`.

## 0.38.1

### Patch Changes

- 29e4f6c: Export `DocumentSheet` and `DocumentSheetProps` from the package entry point. 0.38.0 shipped the component but left it out of `@mitumba/ui`'s public exports.

## 0.38.0

### Minor Changes

- e3ac786: Add `DocumentSheet`, a document (PDF) viewer in a sheet that slides in from the right:
  - full width on phones and 720px from `md` up, at full height, with the document scrolling inside;
  - a header with the title and subtitle, plus Download (saved as `filename`), Open in new tab, and Close (also on Escape and backdrop click);
  - `loading` shows a skeleton, and `error` shows the message with Retry;
  - a labelled modal dialog, with focus kept inside while open and returned on close.

## 0.37.1

### Patch Changes

- 35906cf: `AuthPage`: the card now grows with its content instead of scrolling inside. The fixed `height` (600px on desktop, `100vh` on mobile) is now a `min-height`, and each form panel is in normal flow rather than absolutely positioned with `overflow-y: auto`. A view taller than the card (for example one with a long `footerActions` block) no longer shows an inner scrollbar. Short views stay vertically centred in the same 600px card, each view keeps its side, and the gradient panel and its transition are unchanged. Props, copy and accessibility semantics are unchanged.

## 0.37.0

### Minor Changes

- 13f7764: Configurable currency, phone and region formatting.
  - New `MitumbaFormatProvider` and `useMitumbaFormat` set the currency code and locale, phone numbering plan and region label/options for everything inside them. Each field is optional and inherits from an enclosing provider; the defaults (`KES` / `en-KE`, `+254` with 9 digits, County with the built-in list) reproduce the previous output exactly.
  - Pure helpers are exported too: `formatMoney`, `formatAmount`, `groupNationalDigits`, `nationalPlaceholder`, `maxNationalDigits`, plus the `DEFAULT_*_FORMAT` constants.
  - Money follows the provider in `PriceTag`, `CartItem`, `OrderSummaryCard`, `OrderCard`, `EscrowStatusBanner`, `ListingCard`, `OrderMessageAttachment`, `VAZIOutfitCard`, `VAZIShowcase`, `VAZIHeroSpotlight`, `SearchFilterSheet` and `SellerOnboardingPage`, including accessible names. `MitumbaDatePicker` formats dates in the provider locale.
  - Neutral prop names are added and the currency-specific ones are deprecated aliases (the neutral name wins when both are set): `price` (`priceKes`), `amount` (`amountKes`), `total` (`totalKes`), `deliveryFee` (`deliveryFeeKes`), `totalPrice` (`totalPriceKes`), `fee` (`feeKes`).
  - `PhoneInput` takes its prefix, length, placeholder and grouping from the provider or a new `phone` prop. A partly typed number no longer loses its trailing digits when the field is not focused.
  - `AddAddressModal`, `BuyerOnboardingPage` and `SellerOnboardingPage` take the region field from the provider or a new `region` prop (`BuyerOnboardingPage` keeps its `counties` prop, which still wins); `AddAddressModal` and `BuyerOnboardingPage` also validate phone length against the plan.
  - `SearchFilterSheet` accepts an optional `cities` prop for the Location section.

## 0.36.0

### Minor Changes

- c844c82: feat(messaging): add backend-independent messaging v2 view models and controlled UI primitives for perspective-safe conversation rails, General/Listing/Order thread cards, three-pane desktop and progressive mobile workspaces, stable message/system timelines, controlled composers, and keyed floating-dock focus behavior. Existing messaging APIs remain backward compatible.

## 0.35.1

### Patch Changes

- 4482cde: fix(a11y): isolate inactive AuthPage views, move focus into the active form, and preserve primary heading hierarchy across responsive BuyerOnboardingPage, SellerOnboardingPage, and VAZIShowcase layouts.

## 0.35.0

### Minor Changes

- e06ffaa: feat(dispute-evidence-gallery): comprehensive overhaul — click-to-expand image/video lightbox (built on MitumbaModal with prev/next), responsive thumbnail grid, "no dead ends" empty state, uploader-role color + avatar cues, per-group item counts and friendly timestamp formatting, and widened evidence types to support `file` (downloadable link) and `video` (inline player) alongside `image` and `text`.

  New optional API is additive and backward compatible: added optional `emptyText?` (gallery) and `fileName?` (item); the `DisputeEvidenceItem['type']` union is widened to `'image' | 'text' | 'file' | 'video'`. No required prop added, none removed; existing `image`/`text` usage is unaffected.

  Rationale for minor (not patch): adds new optional props and widens a public type union — additive, backward compatible.

### Patch Changes

- 0b67d8d: docs(readme): add a Theming & typography section covering host font overrides (body vs heading families via the MUI theme), the optional titleLevel/stepTitleLevel/sectionTitleLevel/emptyTitleLevel semantic-title API, and href/linkComponent semantic links, with a link to docs/typography-semantic-matrix.md.

## 0.34.0

### Minor Changes

- 3950000: feat(ui): host-controlled typography + package-wide semantic title/destination API (#251)

  Host-controlled typography: components no longer hardcode a font family, so a host MUI theme can supply distinct heading vs body families. The default `mitumbaTheme` appearance is unchanged. Monospace is retained only for code-like data (OTP inputs, the TOTP secret and backup codes, and the destructive confirm phrase).

  New optional semantic-title API: `titleLevel` on title-owning components emits `h1`–`h6` without changing the visual size, plus slot-specific `stepTitleLevel`, `sectionTitleLevel`, and `emptyTitleLevel` where a component owns more than one title.

  New optional `SemanticDestinationProps` (`href`, `linkComponent`) for navigation items and interactive cards: renders a link with `href`, a button with a callback only, or a noninteractive surface with neither; interactive cards isolate nested actions.

  A documented direct-to-transitive typography/semantics matrix (`docs/typography-semantic-matrix.md`).

  Backward compatible: every new prop is optional, no required prop was added, none removed; existing consumers omitting the new props keep current rendering and callbacks. Upgrade is drop-in: the next minor after 0.33.1.

## 0.33.1

### Patch Changes

- 5ef87fd: chore: add repository, homepage, and bugs metadata to package manifests so npm OIDC trusted publishing can generate and validate sigstore provenance.
- Updated dependencies [5ef87fd]
  - @mitumba/tokens@0.2.1

## 0.33.0

### Minor Changes

- a700bb6: feat(forms): SearchFilterSheet — add optional showVaziFilter prop (default true) to hide the "VAZI Eligible Only" toggle, and make FilterState.vaziOnly optional. Backward compatible.

## 0.32.0

### Minor Changes

- ead726f: feat(layout): add FormCard — reusable card wrapper for form pages with icon + title header, error alert, padded body. Matches CartItem materialness.

## 0.31.0

### Minor Changes

- 55b498b: feat(seller): add StoreCard — clickable store selector card with avatar initials, name, subtitle, chevron. Matches CartItem materialness.

## 0.30.0

### Minor Changes

- fb1094f: feat(layout): add ProfileCard — user identity card with avatar, name, role chips, action button
  feat(layout): add ProfileNavList — navigation list with icons, labels, chevrons, optional badges
  feat(data): StatsCard gains `compact` variant — centered number + label for profile stat tiles

## 0.29.0

### Minor Changes

- 4decb90: feat(commerce): add OrderSummaryCard — sticky sidebar card for cart/checkout with line items, total, checkout button, trust line. Matches CartItem design language (tokens.radius.lg, shadows.card, hover-lift).

## 0.28.0

### Minor Changes

- 322387f: feat(messaging): ConversationList empty state — "No messages yet" with compose action
  feat(messaging): FloatingChatDock onBack prop — header chevron for thread→list navigation
  feat(forms): Passkey (WebAuthn) support — passkey type in TwoFactorMethodType, fingerprint icon in TwoFactorMethodList, passkey card in AddTwoFactorMethodModal, onUsePasskey button in TwoFactorLoginStep

## 0.27.0

### Minor Changes

- 06b3af2: feat(forms): TwoFactorLoginStep method chooser — segmented buttons for switching between TOTP/SMS/Email methods at login, with send code trigger for SMS/email

## 0.26.0

### Minor Changes

- 93492c9: feat(forms): add TwoFactorMethodList + AddTwoFactorMethodModal — manage multiple 2FA methods on security settings

## 0.25.0

### Minor Changes

- 00ec991: feat(messaging): add FloatingChatDock — persistent bottom-right chat window for desktop with minimize/close, unread badge, renders ChatThread as children

## 0.24.1

### Patch Changes

- 8227282: fix(messaging): ChatThread scrollable message area — minHeight: 0 for proper flex containment, auto-scroll to newest message on mount/new messages/send, preserves scroll position when user scrolls up

## 0.24.0

### Minor Changes

- c66146d: feat(feedback): add DestructiveConfirmDialog — danger confirmation with optional blockers, confirm phrase, and TOTP verification

## 0.23.0

### Minor Changes

- 43a6cca: feat(messaging): ChatThread `onTyping` prop — emits true on input, false after 2s idle or on send. Note: order attachments on received messages already work via `attachment: { type: 'order', data }` on MessageBubble (shipped in v0.19.0).

## 0.22.0

### Minor Changes

- ba44bfa: feat(messaging): ChatThread `attachment` prop — renders draft order card above composer with remove control

## 0.21.1

### Patch Changes

- 2d4dc49: fix(commerce): OrderCard image shimmer + crossfade matching ListingCard behavior

## 0.21.0

### Minor Changes

- c404700: feat(commerce): add OrderCard — compact order summary card for order history, matching CartItem design language

## 0.20.0

### Minor Changes

- 22aabe8: feat(commerce): add dispute components — RaiseDisputeModal, DisputeStatusTimeline, DisputeEvidenceGallery, SellerDisputeResponseCard

## 0.19.4

### Patch Changes

- 8b92268: fix(commerce): CartItem row-layout breakpoint lowered from lg (1200px) to md (900px) — renders correctly in typical grid columns

## 0.19.3

### Patch Changes

- 353a555: fix(commerce): CartItem quantity selector now shows 1–N options via new `maxQuantity` prop (default 10). Size field changed to display-only text.

## 0.19.2

### Patch Changes

- d327aa1: fix(listing): ListingCard now uses ConditionBadge instead of raw Chip. ConditionBadge extended to accept condition strings (new/like_new/good/fair) in addition to grades (A/B/C).

## 0.19.1

### Patch Changes

- 8eb009e: fix(commerce): CartItem mobile overflow — add overflow hidden, minWidth 0 on flex children, wrapping selectors row, ellipsis on title, smaller gaps on xs

## 0.19.0

### Minor Changes

- 01173e7: feat(messaging): add OrderMessageAttachment — compact order context card for chat bubbles. Extends MessageAttachment type to support `type: 'order'`.

## 0.18.1

### Patch Changes

- b46b778: fix(vazi): redesign VAZIBadge as a smooth compact chip — no glassmorphism, no animation, just a clean inline earth-toned chip

## 0.18.0

### Minor Changes

- 40f106e: feat(forms): add AddAddressModal — inline delivery address form for checkout

  feat(feedback): upgrade MitumbaModal to universal base — mobile bottom-sheet, subtitle, loading overlay, showClose, closeOnBackdrop props

## 0.17.2

### Patch Changes

- d9299f9: fix(listing-card): dynamic height after image loads — switches from fixed aspectRatio to natural image height for proper masonry layout

## 0.17.1

### Patch Changes

- a8ded85: fix(listing-card): add shimmer loading placeholder and crossfade for images — eliminates layout shift when images load

## 0.17.0

### Minor Changes

- f69a0e2: fix(commerce): redesign OrderStatusTimeline — color-coded icons, animated nodes, horizontal/vertical orientation, cancelled/disputed terminal states, compact mode, estimated delivery, bare mode

## 0.16.0

### Minor Changes

- bf20348: feat(layout): add EmailVerificationPage — post-signup email verification

  Split-layout page (hero left, form right on desktop, form-only on mobile).
  Features:
  - Green-tinted email icon
  - Large 6-digit code input (MitumbaTextField, monospace, centered)
  - "Verify" button disabled until 6 digits
  - Resend link with 60s countdown timer after tap
  - "Wrong email? Go back" link
  - Inline error via MitumbaTextField error prop
  - Resend success Alert
  - heroImageUrl support (same as AuthPage)

## 0.15.0

### Minor Changes

- 4464c63: feat(selection): add StylePicker — generic visual style selector with live previews

  A reusable grid component for picking between visual styles/variants of any
  customizable component. Each option card shows a live miniature preview + label
  - description. Selected = green border + checkmark. Changes fire immediately.

  Used for: bottom nav style, future theme picker, layout preferences, etc.

## 0.14.1

### Patch Changes

- 9afecce: fix(two-factor): redesign both 2FA components — proper spacing, MitumbaTextField, polished UX

  TwoFactorLoginStep:
  - Green-tinted icon circle (not grey)
  - Generous padding (huge on desktop)
  - MitumbaTextField for code input with large monospace styling
  - Proper visual hierarchy matching AuthPage language

  TwoFactorSetupModal:
  - Centered step indicators with checkmarks for completed
  - QR code on subtle background card for prominence
  - MitumbaTextField for code input
  - Backup codes in properly spaced grid with monospace + background
  - "Done" button to close after saving codes
  - Consistent token usage throughout

## 0.14.0

### Minor Changes

- 858cf1f: feat(forms): add TwoFactorSetupModal + TwoFactorLoginStep

## 0.13.3

### Patch Changes

- 15a5f6e: fix: replace AuthSubmitButton with MitumbaPrimaryButton in all non-auth contexts

  AuthSubmitButton (plain type=submit button) was being used in onboarding,
  VAZI, and UnauthenticatedState where MitumbaPrimaryButton (rich interaction
  with hover lift, scale, variants) is more appropriate. Now only AuthPage
  uses AuthSubmitButton for actual form submission.

  Affected: BuyerOnboardingPage, SellerOnboardingPage, VAZIShowcase,
  VAZIHeroSpotlight, UnauthenticatedState.

## 0.13.2

### Patch Changes

- cd7cbe2: feat(onboarding): add field validation — disable CTA until required fields filled

  BuyerOnboardingPage:
  - Button disabled until display name, county, and phone (9+ digits) are filled
  - Inline error messages shown on blur
  - onComplete never called with invalid data

  SellerOnboardingPage:
  - Each step's Continue/Finish button disabled until that step's required fields are filled
  - Step 1: fullName, phone, idNumber, county required
  - Step 2: businessName required if sellerType is 'business'
  - Step 3: at least one category and condition grade selected
  - Step 4: storeName required
  - advance() blocked if step is invalid

## 0.13.1

### Patch Changes

- 5641b49: feat(bottom-nav): redesign all 6 variants — clean, professional, reference-aligned

  Complete rewrite of MobileBottomNav:
  - **indicator** — line below active icon (Material 3 reference #5)
  - **m3** — pill-shaped bg behind icon, label below
  - **expansive** — large rounded bg fills the active tab
  - **bubble** — circular bg + label chip below active
  - **pill** — tall rounded rect with icon+label
  - **pill-horizontal** — inline icon+label pill (compact)

  All variants: filled icon for active, outlined for inactive, smooth transitions,
  scale-on-tap feedback. Default changed from 'm3' to 'indicator'.
  Renamed 'standalone' → 'bubble'. Added 'pill-horizontal'.

## 0.13.0

### Minor Changes

- 1d8d3ab: feat(feedback): add UnauthenticatedState — login-required page prompt

  Centered full-page prompt for pages requiring authentication. Shows icon,
  title, subtitle, "Sign In" CTA, and optional secondary action ("Create Account").
  Used on /orders, /wishlist, /cart, /inbox, /profile when user is not logged in.

## 0.12.0

### Minor Changes

- be8451a: feat(search): add SearchFilterSheet — bottom sheet (mobile) / sidebar panel (desktop) for filtering

## 0.11.0

### Minor Changes

- 600737f: feat(messaging): add ConversationList, MessageBubble, ChatThread, InboxLayout

  Full messaging component suite for buyer-seller communication:
  - **ConversationList** — left panel with search, compose button, conversation
    rows (avatar, name, last message, timestamp, unread dot, listing chip)
  - **MessageBubble** — individual message (sent=green right, received=grey left)
    with file/image attachment support
  - **ChatThread** — scrollable message thread with header (name, status) and
    input bar (attach + send buttons)
  - **InboxLayout** — responsive split-panel shell (340px list | flex thread on
    desktop, single panel with back button on mobile)

  Closes #168, closes #169, closes #170, closes #171

## 0.10.4

### Patch Changes

- ed8b17b: fix(vazi-hero): popover appears at click position — like Gmail hover card

  Uses a virtual anchor element positioned at the cursor's clientX/clientY
  coordinates instead of anchoring to the model element. The popover now
  appears exactly where the user clicked.

## 0.10.3

### Patch Changes

- a125ed1: feat(vazi-hero): add title prop, default to "VAZI Featured"

  Replaces hardcoded "VAZI" + "AI" badge with a single configurable title prop.

## 0.10.2

### Patch Changes

- a3c06d6: feat(seller-card): add actionLabel + onAction props

  Renders an outlined button at the bottom of SellerCard when actionLabel is
  provided. Clicking the button fires onAction without triggering onTap.

## 0.10.1

### Patch Changes

- 8d68fba: feat(vazi-hero): rebuild VAZIHeroSpotlight — models side by side + floating outfit popover

  Replaces the auto-rotating single-model design with a row of living models
  standing together. Tap a model → floating glassmorphism popover shows outfit
  name, item thumbnails, total price, and "Shop" CTA. Clean, no clutter.

## 0.10.0

### Minor Changes

- 052fcf7: feat(vazi): add VAZIHeroSpotlight — embeddable home page hero section

  A lightweight VAZI teaser component for the home page. Shows one featured
  model at a time with outfit items panel, auto-rotates between looks every 8s.
  - Desktop: side-by-side (model left on gradient bg, outfit card right)
  - Mobile: stacked (model top, outfit items below)
  - Animated dots navigation
  - Subtle gradient background, glassmorphism outfit card
  - Auto-advance with configurable interval
  - "See all" link to full VAZIShowcase page

## 0.9.0

### Minor Changes

- 8a3d0b4: feat(vazi): add VAZIShowcase — depth-perspective model queue with glassmorphism outfit panel

  New component for the VAZI AI stylist feed experience:
  - Depth-perspective model queue — models recede into the background with scale,
    opacity, and blur based on their depth position
  - Supports .webm (alpha channel) video for living transparent models, with image fallback
  - Glassmorphism outfit panel showing items that make up the focused model's outfit
  - Scroll-wheel and arrow-driven navigation between outfits
  - "Shop this look" CTA with total price
  - VAZI branding pill overlay
  - Dark full-viewport layout

  Also updates COMPONENT_SPEC.md with specs for VAZIModelSpotlight, VAZIOutfitPanel,
  and VAZIShowcase (sections 7.6, 7.7, 7.8).

## 0.8.3

### Patch Changes

- ad97d35: feat(seller): redesign STIScoreChip and SellerCard

  **STIScoreChip:**
  - Replaced cluttered label|score divider with clean dot + number + label layout
  - Removed "★" from Trusted label
  - Thresholds aligned: 80+ Trusted, 60+ Good, 40+ At Risk, 20+ Flagged, <20 Suspended
  - Subtle tinted background, no border

  **SellerCard:**
  - Removed uppercase 10px metadata — now uses natural sentence: "Nairobi · 48 listings"
  - VAZI badge as a subtle earth-toned pill instead of importing full VAZIBadge
  - STI chip moved to right side for visual balance
  - Removed box-shadow, kept only border (consistent with ListingCard)
  - Green border on hover, not elevated shadow

## 0.8.2

### Patch Changes

- befa676: feat(sti-breakdown): redesign with circular score ring, color-coded status, trending event icons
  - Large circular progress ring showing score/100 with dynamic color (green/blue/orange/red)
  - Score label below ring: Trusted / Good / At Risk / Flagged
  - Clean factor bars with token-based colors
  - Recent events with circular icon badges (trending up/down), timestamps, point changes
  - Separated sections with divider
  - Removed STIScoreChip dependency — self-contained

## 0.8.1

### Patch Changes

- 83ede4e: fix(buyer-onboarding): use counties (47 Kenya counties) instead of cities — prop now optional

  Replaced the `cities` prop with `counties` (string array). All 47 Kenya counties
  are baked in as the default, matching the seller onboarding pattern. The field
  label is now "County" and `BuyerOnboardingData.city` is renamed to `county`.

## 0.8.0

### Minor Changes

- af96eb3: feat(image-uploader): complete overhaul — Depop/Vinted-style

  Rebuilt ImageUploader from scratch:
  - Grid variant: 3-column layout with cover photo badge on first slot,
    drag-to-reorder, circular progress on uploading, error overlay,
    remove button on hover, dashed empty slots with camera icon
  - Single variant: one large drop zone for profile photos/logos/banners
    with configurable aspect ratio
  - Clean counter: "2/6 photos · Drag to reorder · First photo is the cover"
  - Uses motion tokens for transitions
  - 8 stories: Default (interactive), Empty, WithUploading, WithError,
    SingleVariant, SingleWithImage, Mobile
  - 5 unit tests

## 0.7.1

### Patch Changes

- 6f20e6b: fix(feedback): rewrite EmptyState, ErrorState, and Showcase stories

  Professional Storybook stories with:
  - Contextual Mitumba copy (cart, wishlist, orders, search, seller inventory)
  - All error types demonstrated (general, 404, 500, network, forbidden)
  - Grid and side-by-side layout stories
  - Mobile viewport stories
  - Showcase reorganized with sections, real toast messages, proper skeleton patterns
  - Removed all alert() calls and hardcoded hex colors from stories

## 0.7.0

### Minor Changes

- 8deab72: feat(listing-card): complete overhaul — Pinterest/Depop-style card

  Breaking change to ListingCard props interface. The previous version had an
  over-engineered multi-image carousel with "Buy Now" CTA. The new version is
  minimal and masonry-friendly:
  - No fixed height — image takes natural aspect ratio
  - Single imageUrl instead of images array
  - Rounded corners, subtle border, no box-shadow elevation
  - Title truncated to 2 lines via -webkit-line-clamp
  - Price bold below title in KES format
  - Store name as optional caption
  - Wishlist heart icon top-right overlay (toggleable via onSaveToggle)
  - Condition chip bottom-left overlay (only if passed)
  - Works in CSS grid/masonry without breaking
  - Uses motion tokens for transitions

## 0.6.0

### Minor Changes

- ae228d2: feat(buyer-onboarding): add BuyerOnboardingPage component

  Lightweight single-screen buyer onboarding — display name, city select, and
  phone number (+254 format). Same split-layout visual style as AuthPage with
  hero image panel on desktop, form-only on mobile.

  Features:
  - Hero image panel with gradient overlay (desktop)
  - City dropdown from consumer-provided list
  - Phone input with +254 prefix adornment
  - Loading state with backdrop spinner
  - Error message display
  - Pre-fillable via initialData prop
  - Full Storybook coverage (6 stories) and 5 unit tests

### Patch Changes

- 00ad03c: feat(tokens): add dark mode colors, z-index scale, motion tokens
  - Add backgroundDark and surfaceDark color tokens
  - Add zIndex scale (base → max)
  - Add motion tokens (durations, easings, transitions)
  - Comprehensive test rewrite
  - AuthPage + SellerOnboardingPage use new dark mode tokens
  - Fix CONTRIBUTING.md breakpoints table

- Updated dependencies [00ad03c]
  - @mitumba/tokens@0.2.0

## 0.5.0

### Minor Changes

- 9d59657: fix: export all components + accessibility improvements
  - Export all previously inaccessible components: PhoneInput, OTPInput,
    ImageUploader, MitumbaSearchBar, StatsCard, ActivityFeed, MitumbaTabs,
    MitumbaPagination, MitumbaStepper, MitumbaGlass, and all selection
    components (Checkbox, Radio, Switch, Slider, DatePicker)
  - Export all missing type interfaces for feedback, navigation, forms, data,
    and selection categories
  - Add aria-labels to 10 IconButton instances across 9 components (TopNav,
    MitumbaDatePicker, MitumbaBanner, MitumbaModal, MitumbaTextField,
    ListingCard, CartItem, AuthPage, SellerOnboardingPage)
  - Replace hardcoded '#2a2a2a' with tokens.colors.textPrimary in SellerOnboardingPage

## 0.4.0

### Minor Changes

- 75caf81: feat(seller-onboarding): add SellerOnboardingPage component

  Adds a multi-step seller onboarding wizard with 5 steps: welcome, identity,
  business, what-you-sell, and store setup — plus a confirmation screen showing
  the seller's starting STI score.

  Key features:
  - Controlled `currentStep` prop for persistent progress (consumer saves to backend/localStorage — reload resumes at same step)
  - STI score calculated from onboarding completeness, shown on confirmation
  - All 47 Kenya counties in location select
  - Category chips, condition grade chips, delivery method, price range slider
  - KRA PIN field with STI incentive messaging
  - `heroImageUrl` support for the side panel (matches AuthPage pattern)
  - Dark mode support
  - Mobile-first (fixed viewport frame, no vertical scroll)
  - Full Storybook coverage (13 stories) and 7 unit tests

  Closes #133

## 0.3.3

### Patch Changes

- 002fbc9: fix(auth-page): fixed viewport frame on mobile — no more vertical scrolling

  All form panels are now `position: absolute` on all breakpoints. The card uses
  `height: 100vh` on mobile instead of `height: auto`, making it a fixed
  full-viewport frame. Views fade in/out within the fixed frame — nothing scrolls.
  Matches the stanlink-ui reference implementation.

  Closes #130

## 0.3.2

### Patch Changes

- e979aef: fix(auth-page): set explicit white background on TextField inputs

  All form panels are in the DOM simultaneously (opacity/pointerEvents approach).
  Without an explicit background, inactive panels bleed through the transparent
  input backgrounds causing a grey tint on the sign-in inputs. Fixed by setting
  `bgcolor: tokens.colors.surface` on all TextField MuiInputBase-root elements.

  Closes #127

## 0.3.1

### Patch Changes

- dc61ec7: fix(auth-page): export AuthPage and AuthPageProps from package index

  AuthPage and AuthPageProps were missing from the top-level barrel export,
  making them inaccessible to consumers of @mitumba/ui.

## 0.3.0

### Minor Changes

- 779501e: feat(auth-page): add heroImageUrl prop + fix Chromatic CI

  Adds `heroImageUrl` to `AuthPageProps` — when provided, layers a full-bleed hero
  photo under the gradient panel (desktop only) using a brand gradient overlay,
  matching the Mitumba marketing site visual language.

  Also fixes the Visual Regression (Chromatic) workflow which was failing due to
  `storybookBuildDir` pointing to a non-existent pre-built directory.

## 0.2.0

### Minor Changes

- 895f97d: feat(auth-page): add AuthPage unified authentication component

  Adds the AuthPage component — a unified sign-in, sign-up, forgot-password, and
  reset-password screen with animated trapezoid panel, social auth support, dark
  mode, illustration slot, and footer actions. Includes AuthSubmitButton, a
  type=submit button primitive used internally by auth forms.

## 0.1.5

### Patch Changes

- e9ff7d4: fix(MobileBottomNav): correct indicator variant positioning to render inside visible bounds

## 0.1.4

### Patch Changes

- Extraordinary Lead Engineer overhaul of the VAZI (AI Stylist) suite.
  - Redesigned VAZIOutfitCard with high-depth collage architecture and tactile physics.
  - Overhauled VAZIBadge with glassmorphism and AI-inspired animations.
  - Engineered systematic grid logic for VAZIFeedSection and Recommendation panels.
  - Fixed Chromatic CI build path and NPM publish settings.
- Updated dependencies
  - @mitumba/tokens@0.1.4

## 0.1.3

### Patch Changes

- Fix Chromatic CI build path and script resolution for monorepo compatibility.
  - Switched to direct npm workspace build for Storybook to ensure artifact isolation.
  - Updated GitHub workflow to target the specific build-storybook task.
- Updated dependencies
  - @mitumba/tokens@0.1.3

## 0.1.2

### Patch Changes

- Premium Lead Engineer overhaul of the Banner & Notification suite.
  - Engineered MitumbaBanner high-fidelity primitive with status-aware top borders.
  - Refactored OfflineBanner with automated connection detection logic.
  - Redefined EscrowStatusBanner for absolute marketplace benchmark parity.
- Updated dependencies
  - @mitumba/tokens@0.1.2

## 0.1.1

### Patch Changes

- Initial Lead Engineer overhaul including:
  - Premium 'Extraordinary' redesign of Foundation, Layout, Navigation, Feedback, and Selection suites.
  - High-fidelity Pinterest-level Listing and Glass components.
  - Automated Visual Regression (Chromatic) and CI/CD pipelines.
  - Standardized 'Lead Engineer' Storybook documentation.
- Updated dependencies
  - @mitumba/tokens@0.1.1
