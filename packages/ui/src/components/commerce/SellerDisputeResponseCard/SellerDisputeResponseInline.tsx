import React, { useId, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { MitumbaModal } from '../../feedback/MitumbaModal'
import type { SellerDisputeResponseCardProps } from './SellerDisputeResponseCard.types'

const { colors, spacing, radius, typography } = tokens
const { fontFamilies } = typography

/*
 * Values from the chosen design as plain dimensions: the photos are 64 px with a 10 px radius (10 has no radius
 * token), the claim's text is 13.5 px at line height 1.5, the text box is 13.5 px at 1.45 with a 12 px 14 px
 * padding, the remove button is 26 px and the add tile has a 2 px dashed border. The placeholder uses
 * `textSecondary`, not the design's `textTertiary` (2.8:1 on white is below AA).
 */

const visuallyHidden = { position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 } as const
const DEFAULT_PLACEHOLDER = 'Explain what happened. Add photos from before you sent it.'

const tile = { flex: 'none', width: 64, height: 64, borderRadius: '10px', boxSizing: 'border-box', overflow: 'hidden', position: 'relative' } as const
const focus = { '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } } as const

/** The seller's answer to a dispute, drawn inside a step card: the buyer's claim, the seller's side with photos, and both actions together. */
export function SellerDisputeResponseInline({
  reason,
  description,
  onAccept,
  onContest,
  submitting = false,
  claim,
  sellerPhotos = [],
  onAddPhotos,
  onRemovePhoto,
  maxPhotos = 5,
  labels,
}: SellerDisputeResponseCardProps) {
  const uid = useId().replace(/:/g, '')
  const fieldId = `dispute-side-${uid}`
  const [message, setMessage] = useState('')
  const [viewing, setViewing] = useState<{ src: string; alt: string } | null>(null)
  const fileInput = useRef<HTMLInputElement | null>(null)

  const shown = claim ?? { reason, date: '', message: description, photos: [] }
  const canSend = message.trim().length > 0 || sellerPhotos.length > 0
  const full = sellerPhotos.length >= maxPhotos

  return (
    <Box>
      <Box
        component="figure"
        sx={{ m: 0, p: `${spacing.basePlus}px`, borderRadius: `${radius.control}px`, bgcolor: colors.background }}
      >
        <Box component="figcaption" sx={{ display: 'flex', justifyContent: 'space-between', gap: `${spacing.md}px`, fontFamily: fontFamilies.body }}>
          <Box component="span" sx={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.3, color: colors.textPrimary }}>
            {shown.reason}
          </Box>
          {shown.date && (
            <Box component="span" sx={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3, color: colors.textSecondary }}>
              {shown.date}
            </Box>
          )}
        </Box>
        {shown.message && (
          <Box component="blockquote" sx={{ m: 0, mt: `${spacing.sm}px`, fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 500, lineHeight: 1.5, color: colors.textPrimary }}>
            {`\u201c${shown.message}\u201d`}
          </Box>
        )}
        {shown.photos && shown.photos.length > 0 && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: `${spacing.md}px`, mt: `${spacing.mdPlus}px` }}>
            {shown.photos.map((photo) => (
              <Box
                key={photo.src}
                component="button"
                type="button"
                aria-label={photo.alt}
                onClick={() => setViewing(photo)}
                sx={{ ...tile, p: 0, m: 0, border: 0, cursor: 'pointer', bgcolor: colors.backgroundSunken, ...focus }}
              >
                <Box component="img" src={photo.src} alt="" sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            ))}
          </Box>
        )}
      </Box>

      <Box sx={{ display: 'grid', gap: `${spacing.sm}px`, mt: `${spacing.basePlus}px` }}>
        <Box component="label" htmlFor={fieldId} sx={{ fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 700, lineHeight: 1, color: colors.textPrimary }}>
          {labels?.yourSide ?? 'Your side'}
        </Box>
        <Box
          component="textarea"
          id={fieldId}
          value={message}
          placeholder={labels?.placeholder ?? DEFAULT_PLACEHOLDER}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setMessage(e.target.value)}
          sx={{
            display: 'block',
            width: '100%',
            minHeight: 64,
            boxSizing: 'border-box',
            p: `${spacing.base}px ${spacing.basePlus}px`,
            m: 0,
            resize: 'vertical',
            borderRadius: `${radius.lg}px`,
            border: `1px solid ${colors.border}`,
            bgcolor: colors.white,
            color: colors.textPrimary,
            fontFamily: fontFamilies.body,
            fontSize: 13.5,
            fontWeight: 500,
            lineHeight: 1.45,
            '&::placeholder': { color: colors.textSecondary, opacity: 1 },
            '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
          }}
        />
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: `${spacing.md}px`, mt: `${spacing.mdPlus}px` }}>
        {sellerPhotos.map((photo) => (
          <Box key={photo.id} component="span" sx={{ ...tile, overflow: 'visible', display: 'block' }}>
            <Box component="img" src={photo.src} alt={photo.name} sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px' }} />
            <Box
              component="button"
              type="button"
              aria-label={`Remove ${photo.name}`}
              onClick={() => onRemovePhoto?.(photo.id)}
              sx={{
                position: 'absolute',
                top: 4,
                right: 4,
                width: 26,
                height: 26,
                p: 0,
                m: 0,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 0,
                borderRadius: `${radius.full}px`,
                bgcolor: 'rgba(255,255,255,0.94)',
                color: colors.textPrimary,
                cursor: 'pointer',
                // The 26 px button has a 48 px hit area.
                '&::after': { content: '""', position: 'absolute', inset: -11 },
                ...focus,
              }}
            >
              <MaterialSymbol name="close" size={16} />
            </Box>
          </Box>
        ))}
        {!full && (
          <Box
            component="button"
            type="button"
            aria-label={labels?.addPhotos ?? 'Add photos'}
            onClick={() => fileInput.current?.click()}
            sx={{
              ...tile,
              p: 0,
              m: 0,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: `2px dashed ${colors.border}`,
              bgcolor: colors.white,
              color: colors.textSecondary,
              cursor: 'pointer',
              ...focus,
            }}
          >
            <MaterialSymbol name="add_a_photo" size={22} />
          </Box>
        )}
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          multiple
          hidden
          tabIndex={-1}
          onChange={(e) => {
            const files = Array.from(e.target.files ?? []).slice(0, Math.max(maxPhotos - sellerPhotos.length, 0))
            if (files.length > 0) onAddPhotos?.(files)
            e.target.value = ''
          }}
        />
        <Box role="status" sx={visuallyHidden}>{`${sellerPhotos.length} of ${maxPhotos} photos`}</Box>
      </Box>

      <Box component="span" role="status" aria-live="polite" sx={visuallyHidden}>
        {submitting ? 'Submitting your response' : ''}
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: `${spacing.mdPlus}px`, mt: `${spacing.lg}px` }}>
        <MitumbaPrimaryButton
          variant="greenDark"
          height={44}
          startIcon="send"
          label={labels?.send ?? 'Send my side'}
          loading={submitting}
          disabled={!canSend}
          onClick={() => onContest(message, [])}
        />
        <MitumbaPrimaryButton
          variant="outline"
          height={44}
          label={labels?.accept ?? 'Accept and refund'}
          disabled={submitting}
          onClick={onAccept}
        />
      </Box>

      <MitumbaModal open={viewing != null} onClose={() => setViewing(null)} title={viewing?.alt ?? ''} maxWidth={720}>
        {viewing && <Box component="img" src={viewing.src} alt={viewing.alt} sx={{ display: 'block', width: '100%', borderRadius: `${radius.md}px` }} />}
      </MitumbaModal>
    </Box>
  )
}

export default SellerDisputeResponseInline
