import React, { useState } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { DEFAULT_ATTACHMENT_LABELS } from './MessageAttachment.types'
import type { AttachmentBubbleProps } from './MessageAttachment.types'

const { colors, radius, spacing, typography } = tokens

const action = { minHeight: 44, px: '8px', fontFamily: typography.fontFamilies.heading, fontWeight: 700, fontSize: typography.fontSizes.sm, color: colors.greenDark, textDecoration: 'underline', '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } } as const

/** A message attachment in its lifecycle: uploading, processing, ready, blocked, expired or failed. */
export function AttachmentBubble({ state, fileName, sizeLabel, thumbnailUrl, progress, downloadUrl, onOpen, onCancel, onRetry, mine = false, labels }: AttachmentBubbleProps) {
  const t = { ...DEFAULT_ATTACHMENT_LABELS, ...labels }
  const [imageFailed, setImageFailed] = useState(false)
  const terminal = state === 'blocked' || state === 'expired'
  const percent = Math.round(progress ?? 0)

  let note: string | undefined
  if (state === 'processing') note = t.processing
  else if (state === 'blocked') note = t.blocked
  else if (state === 'expired') note = t.expired
  else if (state === 'failed') note = t.failed
  else if (state === 'uploading') note = progress === undefined ? undefined : t.uploading(percent)

  const showImage = state === 'ready' && thumbnailUrl && !imageFailed
  const icon = terminal || state === 'failed' ? 'block' : 'description'

  const image = showImage ? (
    <Box component="img" src={thumbnailUrl} alt={fileName} onError={() => setImageFailed(true)} sx={{ display: 'block', width: '100%', maxHeight: 240, objectFit: 'cover', borderRadius: `${radius.lg}px` }} />
  ) : null

  return (
    <Box
      data-state={state}
      sx={{ boxSizing: 'border-box', maxWidth: 320, p: `${spacing.md}px`, borderRadius: `${radius.lg}px`, bgcolor: mine ? colors.greenLight : colors.surface, border: `1px solid ${mine ? colors.successBorder : colors.border}`, color: colors.textPrimary }}
    >
      {image && onOpen ? (
        <ButtonBase onClick={onOpen} aria-label={`${t.openImage}: ${fileName}`} sx={{ display: 'block', width: '100%', borderRadius: `${radius.lg}px`, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } }}>{image}</ButtonBase>
      ) : image}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, mt: image ? `${spacing.md}px` : 0 }}>
        {image ? null : (
          <Box aria-hidden sx={{ width: 36, height: 36, flex: 'none', borderRadius: '50%', bgcolor: terminal || state === 'failed' ? colors.backgroundSunken : colors.greenLight, color: terminal || state === 'failed' ? colors.textSecondary : colors.greenDark, display: 'grid', placeItems: 'center' }}>
            <MaterialSymbol name={icon} size={20} />
          </Box>
        )}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ fontWeight: 700, fontSize: typography.fontSizes.base, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: terminal ? colors.textSecondary : colors.textPrimary }}>{fileName}</Box>
          {sizeLabel ? <Box sx={{ fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{sizeLabel}</Box> : null}
        </Box>
      </Box>
      {state === 'uploading' ? (
        <Box role="progressbar" aria-label={fileName} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress === undefined ? undefined : percent} sx={{ mt: `${spacing.md}px`, height: 4, borderRadius: 2, bgcolor: colors.border, overflow: 'hidden' }}>
          <Box sx={{ width: progress === undefined ? '40%' : `${percent}%`, height: '100%', bgcolor: colors.greenDark }} />
        </Box>
      ) : null}
      {note ? <Box role="status" sx={{ mt: `${spacing.sm}px`, fontSize: typography.fontSizes.sm, color: state === 'failed' ? colors.errorDark : colors.textSecondary }}>{note}</Box> : null}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '4px', mt: (state === 'uploading' && onCancel) || (state === 'failed' && onRetry) || (state === 'ready' && downloadUrl) ? `${spacing.xs}px` : 0 }}>
        {state === 'uploading' && onCancel ? <ButtonBase onClick={onCancel} sx={action}>{t.cancel}</ButtonBase> : null}
        {state === 'failed' && onRetry ? <ButtonBase onClick={onRetry} sx={action}>{t.retry}</ButtonBase> : null}
        {state === 'ready' && downloadUrl ? <ButtonBase component="a" href={downloadUrl} download={fileName} aria-label={`${t.download}: ${fileName}`} sx={action}>{t.download}</ButtonBase> : null}
      </Box>
    </Box>
  )
}

export default AttachmentBubble
