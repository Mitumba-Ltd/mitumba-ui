export interface ListingImageGalleryProps {
  /** Array of image URLs for the listing. */
  images: string[]
  /** Descriptive title of the listing — used as alt text prefix for accessibility. */
  title: string
  /**
   * `below`: the thumbnails sit under the photo (today's look, the default). `strip-beside`: a vertical strip beside the photo on a laptop
   * and a swipe gallery with dots on a phone (the redesigned product page).
   * @default 'below'
   */
  layout?: 'strip-beside' | 'below'
  /**
   * `marketplace` (with `layout="strip-beside"`) draws the chosen product gallery: a 4:5 photo with 16 px corners and no shadow, 76 px thumbnails
   * with a green outline on the picked one, and the count pill at the bottom left as "zoomHint · 1 of 5" with a zoom icon.
   * @default 'default'
   */
  look?: 'default' | 'marketplace'
  /** Indexes of photos that show a flaw: their thumbnail gets the amber flaw badge. */
  flawIndexes?: number[]
  /** Tapping or clicking the photo opens a full-screen viewer with arrow keys, double-tap zoom and pinch. */
  zoomable?: boolean
  /** Show "1 of 5" over the photo. */
  showCount?: boolean
  /** Draws a placeholder instead of the photos. */
  loading?: boolean
  labels?: Partial<{
    zoom: string
    close: string
    flaw: string
    countOf: (index: number, total: number) => string
    previous: string
    /** `marketplace`: the words before the count, for example "Tap to zoom". */
    zoomHint?: string
    next: string
  }>
}
