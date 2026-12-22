import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { fieldText } from '../../../internal/LabelledField'
import type { ImageUploaderProps, UploadedImage } from './ImageUploader.types'

const { colors, spacing, radius } = tokens
const { fontFamilies } = tokens.typography

/*
 * Values from the chosen design as plain dimensions: the file name is weight 600 (`textStyles.label` is 700),
 * the size line and the percentage are 12.5 px (`textStyles.caption` is 13 px), the add label is 14.5 px
 * (`textStyles.label` is 14 px), the file square has radius 10 (`radius.lg` is 12) and a 5 px gap under the name.
 */
const nameText = { fontFamily: fontFamilies.body, fontSize: 14, fontWeight: 600, lineHeight: 1.2, color: colors.textPrimary } as const
const smallText = { fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 500, lineHeight: 1, color: colors.textSecondary } as const
const focusRing = { '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } } as const

type FileRowsProps = Pick<
  ImageUploaderProps,
  'images' | 'onAdd' | 'onRemove' | 'maxImages' | 'hint' | 'accept' | 'addLabel' | 'removeLabel' | 'retryLabel' | 'uploadedLabel' | 'maxReachedMessage' | 'onRetry'
>

const fill = (template: string, name: string) => template.replace('{name}', name)

function isPdf(file: UploadedImage) {
  return file.mimeType === 'application/pdf' || /\.pdf$/i.test(file.name ?? '')
}

function ErrorLine({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <Box id={id} sx={{ display: 'flex', alignItems: 'flex-start', gap: `${spacing.sm}px`, ...fieldText.error, color: colors.errorDark }}>
      <Box component="span" sx={{ display: 'inline-flex', mt: '1px' }}>
        <MaterialSymbol name="error" size={17} filled />
      </Box>
      <span>{children}</span>
    </Box>
  )
}

/** The `files` variant of `ImageUploader`: a list of file rows and a dashed add row. */
export function FileRowsUploader({
  images,
  onAdd,
  onRemove,
  onRetry,
  maxImages = 6,
  hint,
  accept = 'image/*,application/pdf',
  addLabel = 'Add a photo or PDF',
  removeLabel = 'Remove {name}',
  retryLabel = 'Retry',
  uploadedLabel = '{name} uploaded',
  maxReachedMessage,
}: FileRowsProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const uid = useId().replace(/:/g, '')
  const [refused, setRefused] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const seen = useRef<Map<string, UploadedImage['status']>>(new Map())

  // Announce a row that has just finished uploading, politely.
  useEffect(() => {
    const previous = seen.current
    const next = new Map<string, UploadedImage['status']>()
    images.forEach((img) => {
      next.set(img.id, img.status)
      if (img.status === 'done' && previous.get(img.id) === 'uploading') {
        setAnnouncement(fill(uploadedLabel, img.name ?? img.id))
      }
    })
    seen.current = next
  }, [images, uploadedLabel])

  const remaining = Math.max(0, maxImages - images.length)
  const atLimit = remaining === 0

  const add = useCallback(
    (files: File[]) => {
      if (files.length === 0) return
      if (files.length > remaining) setRefused(true)
      else setRefused(false)
      const allowed = files.slice(0, remaining)
      if (allowed.length > 0) onAdd(allowed)
    },
    [onAdd, remaining],
  )

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    add(Array.from(e.target.files ?? []))
    if (inputRef.current) inputRef.current.value = ''
  }

  const handleDrop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault()
    add(Array.from(e.dataTransfer?.files ?? []))
  }

  const showLimit = Boolean(maxReachedMessage) && (atLimit || refused)

  return (
    <Box sx={{ display: 'grid', gap: `${spacing.md}px` }}>
      {images.length > 0 && (
        <Box component="ul" sx={{ display: 'grid', gap: `${spacing.md}px`, m: 0, p: 0, listStyle: 'none' }}>
          {images.map((img) => {
            const name = img.name ?? img.id
            const failed = img.status === 'error'
            const uploading = img.status === 'uploading'
            const progress = Math.min(100, Math.max(0, img.progress ?? 0))
            return (
              <Box
                key={img.id}
                component="li"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: `${spacing.base}px`,
                  py: `${spacing.mdPlus - (failed ? 1 : 0)}px`,
                  px: `${spacing.base - (failed ? 1 : 0)}px`,
                  borderRadius: `${radius.control}px`,
                  bgcolor: colors.surface,
                  border: failed ? `2px solid ${colors.errorDark}` : `1px solid ${colors.divider}`,
                  boxSizing: 'border-box',
                }}
              >
                <Box
                  sx={{
                    flex: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 40,
                    height: 40,
                    borderRadius: '10px',
                    bgcolor: colors.background,
                    color: colors.textSecondary,
                  }}
                >
                  <MaterialSymbol name={isPdf(img) ? 'picture_as_pdf' : 'image'} size={22} />
                </Box>
                <Box sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '5px' }}>
                  <Box component="span" sx={{ ...nameText, overflowWrap: 'anywhere' }}>
                    {name}
                  </Box>
                  {uploading && (
                    <Box
                      role="progressbar"
                      aria-label={name}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={progress}
                      sx={{ display: 'block', height: 6, borderRadius: '3px', bgcolor: colors.backgroundSunken, overflow: 'hidden' }}
                    >
                      <Box component="span" sx={{ display: 'block', width: `${progress}%`, height: '100%', borderRadius: '3px', bgcolor: colors.green }} />
                    </Box>
                  )}
                  {failed && img.errorMessage && <ErrorLine>{img.errorMessage}</ErrorLine>}
                  {!uploading && !failed && img.sizeLabel && (
                    <Box component="span" sx={smallText}>
                      {img.sizeLabel}
                    </Box>
                  )}
                </Box>
                {uploading && (
                  <Box component="span" aria-hidden sx={{ ...smallText, fontWeight: 600 }}>
                    {Math.round(progress)}%
                  </Box>
                )}
                {failed && onRetry && (
                  <Box
                    component="button"
                    type="button"
                    onClick={() => onRetry(img.id)}
                    sx={{
                      flex: 'none',
                      minWidth: 48,
                      minHeight: 48,
                      p: `0 ${spacing.md}px`,
                      border: 'none',
                      bgcolor: 'transparent',
                      cursor: 'pointer',
                      fontFamily: fontFamilies.body,
                      fontSize: 14,
                      fontWeight: 700,
                      color: colors.greenDark,
                      borderRadius: `${radius.control}px`,
                      ...focusRing,
                    }}
                  >
                    {retryLabel}
                  </Box>
                )}
                {!uploading && (
                  <Box
                    component="button"
                    type="button"
                    aria-label={fill(removeLabel, name)}
                    onClick={() => {
                      setRefused(false)
                      onRemove(img.id)
                    }}
                    sx={{
                      flex: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 48,
                      height: 48,
                      m: '-13.5px',
                      p: 0,
                      border: 'none',
                      bgcolor: 'transparent',
                      cursor: 'pointer',
                      color: colors.textSecondary,
                      borderRadius: `${radius.control}px`,
                      ...focusRing,
                    }}
                  >
                    <MaterialSymbol name="delete" size={21} />
                  </Box>
                )}
              </Box>
            )
          })}
        </Box>
      )}

      {!atLimit && (
        <Box
          component="button"
          type="button"
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={(e: React.DragEvent) => e.preventDefault()}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: `${spacing.mdPlus}px`,
            width: '100%',
            height: 56,
            p: 0,
            borderRadius: `${radius.control}px`,
            border: `2px dashed ${colors.border}`,
            bgcolor: 'transparent',
            cursor: 'pointer',
            boxSizing: 'border-box',
            fontFamily: fontFamilies.body,
            fontSize: 14.5,
            fontWeight: 700,
            lineHeight: 1,
            color: colors.greenDark,
            ...focusRing,
          }}
        >
          <MaterialSymbol name="add_photo_alternate" size={22} />
          {addLabel}
        </Box>
      )}

      <input
        ref={inputRef}
        id={`${uid}-file`}
        type="file"
        accept={accept}
        multiple
        hidden
        tabIndex={-1}
        onChange={handleSelect}
        aria-label={addLabel}
      />

      {hint && (
        <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 500, lineHeight: 1.45, color: colors.textSecondary, mt: { xs: `${spacing.lg - spacing.md}px`, md: `${spacing.lgPlus - spacing.md}px` } }}>
          {hint}
        </Box>
      )}
      {showLimit && <ErrorLine>{maxReachedMessage}</ErrorLine>}
      <Box role="status" aria-live="polite" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}>
        {announcement}
      </Box>
    </Box>
  )
}

export default FileRowsUploader
