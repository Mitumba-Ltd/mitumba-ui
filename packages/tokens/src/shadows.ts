export const shadows = {
  // Physicality (Benchmark alignment)
  card: '0px 1px 3px rgba(0,0,0,0.06), 0px 1px 2px rgba(0,0,0,0.12)', // Subtle
  elevated: '0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -1px rgba(0,0,0,0.06)', // Medium
  deep: '0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -2px rgba(0,0,0,0.05)', // Authoritative
  bottomSheet: '0px -4px 24px rgba(0,0,0,0.08)',
  
  // Interaction
  focus: '0 0 0 3px rgba(61,154,82,0.25)',
  green: '0 8px 20px rgba(61, 154, 82, 0.2)', // Tinted shadow for green elements
  earth: '0 8px 20px rgba(160, 98, 53, 0.2)', // Tinted shadow for earth elements

  // Onboarding and console designs
  hairline: '0 1px 2px rgba(26,26,24,0.04)', // Cards on the page background
  frame: '0 14px 44px rgba(26,26,24,0.14)', // The card a page sits in, on a laptop
  frameCompact: '0 10px 30px rgba(26,26,24,0.12)', // The same on a phone
  dialog: '0 24px 60px rgba(0,0,0,0.28)', // Dialogs over a scrim
  actionBar: '0 -8px 24px rgba(26,26,24,0.06)', // A sticky bottom bar
  fab: '0 10px 24px rgba(44,122,62,0.35)', // A floating green action
  raised: '0 6px 18px rgba(26,26,24,0.06)', // A card that leads the page
  popover: '0 18px 48px rgba(26,26,24,0.22), 0 0 0 1px rgba(26,26,24,0.06)', // Menus and switchers

  // Seller console designs
  thumb: '0 1px 3px rgba(26,26,24,0.12)', // The selected segment of a segmented control
  thumbPhone: '0 1px 2px rgba(0,0,0,0.1)', // The same on the phone holders track
  cardSoft: '0 1px 2px rgba(26,26,24,0.05)', // A card on a board column
  currentStep: '0 10px 30px rgba(26,26,24,0.08)', // The card of the current step
  dialogConsole: '0 30px 80px rgba(18,18,16,0.35)', // A console dialog or split view over a scrim
  drawer: '-18px 0 48px rgba(26,26,24,0.2)', // A drawer on the right edge
} as const
