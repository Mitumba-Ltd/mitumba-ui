export interface StarRatingProps {
  /** The rating from 0 to 5. Halves are drawn as a partly filled star. */
  value: number
  /** Star size in px. Default 14. */
  size?: 13 | 14 | 16
  /** Accessible text, for example "4 out of 5 stars". Default is built from `value`. */
  label?: string
}

export interface RatingSummaryProps {
  /** Formatted average, for example "4.8". */
  average: string
  /** Formatted count line, for example "from 64 reviews". */
  count: string
  /** Makes each bar a button that filters by that rating; choosing the selected bar again reports `null`. */
  onSelectRating?: (stars: number | null) => void
  /** The star level the list is filtered to. */
  selectedRating?: number | null
  /** The number of reviews for each star level. Drawn five rows, 5 stars first. */
  distribution: { stars: 1 | 2 | 3 | 4 | 5; count: number }[]
  /** Default 'laptop'. */
  density?: 'laptop' | 'phone'
  /** The value of the average for the stars, from 0 to 5. Default is parsed from `average`. */
  value?: number
  /** Spoken text of one bar row, with `{stars}` and `{count}`. Default "{stars} stars, {count} reviews". */
  rowLabel?: string
  /** Accessible name of the bars list. Default "Ratings". */
  listLabel?: string
}

export interface ReviewReply {
  body: string
  /** Formatted time, for example "yesterday". Not needed when `createdAtLabel` is set. */
  when?: string
  /** The shop's name. With it the reply is drawn as the buyer sees it: "Wanjiru Vintage · 2 days ago". */
  storeName?: string
  /** Formatted time of the reply as the buyer sees it. Used with `storeName`. */
  createdAtLabel?: string
  /** Formatted end of the edit window, for example "tomorrow, 11:20". Absent when locked. */
  editableUntil?: string
  /** Called from the Edit link. The link shows only with `editableUntil`. */
  onEdit?: () => void
}

export interface ReviewComposer {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  submitting?: boolean
  error?: string
  /** The most characters; a counter appears. */
  max?: number
  /** The line under the box, for example "Public, shown as the shop. You can edit it for 24 hours." */
  hint?: string
  /** The label above the box. Default "Reply as the shop". */
  label?: string
  /** The submit button text. Default "Reply". */
  submitLabel?: string
}

export interface ReviewRowProps {
  author: { name: string; initials: string }
  /** The rating from 0 to 5. */
  rating: number
  /** Formatted date. */
  date: string
  /** The piece reviewed. Hidden on the phone density. */
  piece?: { title: string; photo?: string }
  body: string
  /** The shop's reply. */
  reply?: ReviewReply
  /** Shown when there is no reply and the viewer may reply. */
  composer?: ReviewComposer
  /** Default 'laptop'. */
  density?: 'laptop' | 'phone'
  /** Photos the buyer added. */
  photos?: Array<{ url: string; alt?: string }>
  /** Called with the photo's index; the app opens its viewer. */
  onOpenPhoto?: (index: number) => void
  /** What was bought, for example "Bought: Black, 42". */
  boughtLabel?: string
  /** A helpful count with a toggle. */
  helpful?: { count: number; marked: boolean; onToggle: () => void; label?: string }
  /** Heading of the reply, with `{when}`. Default "Your reply · {when}". */
  replyHeading?: string
  /** Edit link text with `{until}`. Default "Edit until {until}". */
  editLabel?: string
  /** Accessible name of the reply. Default "Reply from the shop". */
  replyLabel?: string
}
