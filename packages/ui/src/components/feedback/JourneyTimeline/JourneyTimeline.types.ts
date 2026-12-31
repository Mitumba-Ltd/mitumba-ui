import type { ReactNode } from 'react'

export type JourneyStatus = 'done' | 'current' | 'todo'

export interface JourneyStep {
  /** A stable key for the step. */
  id: string
  /** The step's name, for example "Paid". */
  label: string
  status: JourneyStatus
  /** Right-aligned time or detail for a finished step, for example "Today, 11:42". Already formatted; never shown after the current step. */
  time?: string
  /** The left column of the `plan` size: "Today", "Day 2", "1\u20132 days". */
  when?: string
  /** A second line under the label (the `sm` and `plan` sizes). */
  detail?: string
  /** The open slot under the current step, for example a `NextStepCard`. When it is set the label is read but not drawn. */
  content?: ReactNode
}

export interface JourneyTimelineProps {
  steps: JourneyStep[]
  /** 'md' (28 px dots: an order page), 'sm' (20 px dots: a drawer) or 'plan' (a "when" column and a 2 px rail). Defaults to 'md'. */
  size?: 'md' | 'sm' | 'plan'
  /** The list's accessible name, for example "Order journey". */
  label: string
  /** Visually hidden words read after a step's name. Defaults to done, current step and to do. */
  statusLabels?: Partial<Record<JourneyStatus, string>>
  /**
   * `marketplace` draws the chosen buyer journey (`or-transit` A): 28 px dots (a filled tick when done, a white dot in a 3 px ring when
   * current, an empty ring when to do), the label at 15 px (17 px and heavier when current, grey when to do), the `detail` line under
   * done and current steps, the time at the right of done and current steps, and the open `content` under the current step with its label
   * drawn. `size` is ignored. Default unchanged.
   * @default 'default'
   */
  look?: 'default' | 'marketplace'
}
