import React, { useId } from 'react'
import { LabelledField as LabelledFieldBase } from '../../../internal/LabelledField'
import type { LabelledFieldProps } from './LabelledField.types'

/**
 * The label-above wrapper `MitumbaTextField` uses, for any other control: a select, a phone input, a code
 * input. One label, help and error line, so every control in a form reads the same. Build the control's
 * `aria-describedby` from `errorId` (while there is an error) or `helpId`.
 */
export function LabelledField({ htmlFor, helpId, errorId, children, label, labelId, help, error, density }: LabelledFieldProps) {
  const generated = useId()
  const base = htmlFor ?? generated
  return (
    <LabelledFieldBase
      htmlFor={htmlFor}
      labelId={labelId}
      label={label}
      help={help}
      error={error}
      density={density}
      helpId={helpId ?? `${base}-help`}
      errorId={errorId ?? `${base}-error`}
    >
      {children}
    </LabelledFieldBase>
  )
}