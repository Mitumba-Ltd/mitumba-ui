/**
 * VAZIOutfitCardSkeleton has no props.
 * Renders an animated skeleton matching VAZIOutfitCard dimensions.
 */
export interface VAZIOutfitCardSkeletonProps {
  /**
   * `collage` (the default) mirrors the outfit card: a 280 px collage and a price row. `plain` is the marketplace loading state:
   * a bordered card with a 200 px picture block (150 px on a phone) and two text bars.
   * @default 'collage'
   */
  variant?: 'collage' | 'plain'
  /** Optional test ID for testing hooks. */
  'data-testid'?: string
}
