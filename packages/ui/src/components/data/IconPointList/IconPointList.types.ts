export interface IconPoint {
  /** Material Symbols name, for example 'verified_user'. */
  icon: string
  /** The point in a few words. */
  title: string
  /** One line under the title. */
  description: string
}

export interface IconPointListProps {
  /** The points, in reading order. */
  points: IconPoint[]
  /**
   * 'sm' (default): 36 px squares with radius 11 and 20 px icons, rows `base` apart.
   * 'md': 38 px squares with radius `lg` and 21 px icons, rows `basePlus` apart.
   */
  size?: 'sm' | 'md'
  /** Accessible name for the list. */
  'aria-label'?: string
}
