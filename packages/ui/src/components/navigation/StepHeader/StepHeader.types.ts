export interface StepHeaderProps {
  /** The current step, 1-based. */
  step: number
  /** How many steps there are. One dot is drawn per step. */
  total: number
  /** The step's name. Example: "Your shop". */
  name: string
  /**
   * Template for the text, with `{step}`, `{total}` and `{name}` replaced.
   * Defaults to "Step {step} of {total} · {name}". The app passes the translated template.
   */
  label?: string
}
