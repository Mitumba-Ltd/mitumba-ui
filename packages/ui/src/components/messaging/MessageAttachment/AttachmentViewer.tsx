import React from 'react'
import Box from '@mui/material/Box'
import Dialog from '@mui/material/Dialog'
import ButtonBase from '@mui/material/ButtonBase'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { DEFAULT_ATTACHMENT_LABELS } from './MessageAttachment.types'
import type { AttachmentViewerProps } from './MessageAttachment.types'

const { colors, spacing, typography } = tokens

/** A full-size image in a dialog. Escape and the close button dismiss it; focus returns to the opener. */
export function AttachmentViewer({ open, imageUrl, alt, onClose, downloadUrl, labels }: AttachmentViewerProps) {
  const t = { ...DEFAULT_ATTACHMENT_LABELS, ...labels }
  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" aria-label={alt} PaperProps={{ sx: { bgcolor: colors.textPrimary, color: colors.white, borderRadius: { xs: 0, md: '16px' }, m: { xs: 0, md: 4 }, maxHeight: '100%' } }} fullWidth>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: `${spacing.sm}px`, p: `${spacing.sm}px` }}>
        {downloadUrl ? (
          <ButtonBase component="a" href={downloadUrl} download aria-label={t.download} sx={{ minHeight: 44, px: '12px', color: colors.white, fontFamily: typography.fontFamilies.heading, fontWeight: 700, '&:focus-visible': { outline: `2px solid ${colors.white}` } }}>{t.download}</ButtonBase>
        ) : null}
        <ButtonBase autoFocus aria-label={t.closeViewer} onClick={onClose} sx={{ width: 44, height: 44, borderRadius: '50%', color: colors.white, '&:focus-visible': { outline: `2px solid ${colors.white}` } }}>
          <MaterialSymbol name="close" size={24} />
        </ButtonBase>
      </Box>
      <Box component="img" src={imageUrl} alt={alt} sx={{ display: 'block', maxWidth: '100%', maxHeight: 'calc(100vh - 96px)', objectFit: 'contain', mx: 'auto' }} />
    </Dialog>
  )
}

export default AttachmentViewer
