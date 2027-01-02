import React, { useId, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { DEFAULT_ATTACHMENT_LABELS } from './MessageAttachment.types'
import type { AttachmentComposerControlProps } from './MessageAttachment.types'

const { colors, radius, spacing, typography } = tokens

/**
 * The composer's attach control: a button that opens the file picker, checks the type and size, and shows the chosen file
 * with a remove button. Draws nothing when the capability is off.
 */
export function AttachmentComposerControl({ enabled = true, accept, maxBytes, maxLabel, selected, onSelect, onRemove, disabled, labels }: AttachmentComposerControlProps) {
  const t = { ...DEFAULT_ATTACHMENT_LABELS, ...labels }
  const input = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const errorId = useId()
  if (!enabled) return null

  const choose = (file: File | undefined) => {
    if (!file) return
    if (!accept.includes(file.type)) setError(t.wrongType)
    else if (file.size > maxBytes) setError(t.tooLarge(maxLabel))
    else {
      setError(null)
      onSelect(file)
    }
    if (input.current) input.current.value = ''
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: `${spacing.sm}px` }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px` }}>
        <ButtonBase
          aria-label={t.attach}
          aria-describedby={error ? errorId : undefined}
          disabled={disabled}
          onClick={() => input.current?.click()}
          sx={{ width: 44, height: 44, borderRadius: '50%', color: colors.textSecondary, '&:hover': { bgcolor: colors.background }, '&.Mui-disabled': { color: colors.disabledText }, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } }}
        >
          <MaterialSymbol name="attach_file" size={24} />
        </ButtonBase>
        <input ref={input} type="file" accept={accept.join(',')} hidden tabIndex={-1} aria-hidden onChange={(e) => choose(e.target.files?.[0])} data-testid="attachment-input" />
        {selected ? (
          <Box data-testid="attachment-chip" sx={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0, pl: '12px', pr: '4px', minHeight: 36, borderRadius: `${radius.full}px`, bgcolor: colors.greenLight, color: colors.textPrimary, fontSize: typography.fontSizes.sm }}>
            <Box component="span" sx={{ fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{selected.name}</Box>
            {selected.sizeLabel ? <Box component="span" sx={{ color: colors.textSecondary, flex: 'none' }}>{selected.sizeLabel}</Box> : null}
            <ButtonBase aria-label={`${t.remove}: ${selected.name}`} onClick={() => { setError(null); onRemove() }} sx={{ width: 32, height: 32, borderRadius: '50%', flex: 'none', '&:focus-visible': { outline: `2px solid ${colors.greenDark}` } }}>
              <MaterialSymbol name="close" size={18} />
            </ButtonBase>
          </Box>
        ) : null}
      </Box>
      {error ? <Box id={errorId} role="alert" sx={{ fontSize: typography.fontSizes.sm, color: colors.errorDark }}>{error}</Box> : null}
    </Box>
  )
}

export default AttachmentComposerControl
