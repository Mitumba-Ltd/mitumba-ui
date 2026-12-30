import React, { useEffect, useId, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { LabelledField as LabelledFieldBase } from '../../../internal/LabelledField'
import type { LabelledFieldProps } from './LabelledField.types'

/**
 * The label-above wrapper `MitumbaTextField` uses, for any other control: a select, a phone input, a code
 * input. One label, help and error line, so every control in a form reads the same. Build the control's
 * `aria-describedby` from `errorId` (while there is an error) or `helpId`.
 */
export function LabelledField({ htmlFor, helpId, errorId, children, label, labelId, help, error, density, status = 'idle', statusLabel, statusId, knownValue }: LabelledFieldProps) {
  const generated = useId()
  const base = htmlFor ?? generated
  const [faded, setFaded] = useState(false)
  useEffect(() => {
    setFaded(false)
    if (status !== 'saved') return undefined
    const t = setTimeout(() => setFaded(true), 3000)
    return () => clearTimeout(t)
  }, [status])
  const showStatus = status !== 'idle' && !(status === 'saved' && faded)
  const hasStatusSlot = statusLabel !== undefined || status !== 'idle'
  const colour = { idle: tokens.colors.textSecondary, saving: tokens.colors.textSecondary, saved: tokens.colors.success, error: tokens.colors.error }[status]
  const control = hasStatusSlot || knownValue ? (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.base}px`, ...(knownValue ? { '& input, & select, & textarea': { backgroundColor: tokens.colors.background, color: tokens.colors.textSecondary } } : {}) }} data-known={knownValue ? 'true' : undefined}>
      <Box sx={{ flex: 1, minWidth: 0 }}>{children}</Box>
      <Box id={statusId ?? `${base}-status`} role="status" aria-live="polite" data-status={status} sx={{ flex: 'none', minWidth: 72, fontSize: tokens.typography.fontSizes.smPlus, color: colour, opacity: showStatus ? 1 : 0, transition: 'opacity 0.4s' }}>
        {showStatus ? statusLabel : ''}
      </Box>
    </Box>
  ) : children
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
      {control}
    </LabelledFieldBase>
  )
}