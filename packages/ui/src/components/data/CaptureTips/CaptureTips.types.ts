export interface CaptureTipsProps {
  /** Short tips, one per row, in order (three read best). */
  tips: string[]
  /** Accessible name of the box (the tips are a list inside it). */
  'aria-label'?: string
}
