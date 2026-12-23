import React, { useCallback, useId, useRef } from 'react'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { focusRing, hitArea48 } from '../../../internal/LabelledField'
import type { ImageUploaderProps } from './ImageUploader.types'

const { colors, spacing, radius, breakpoints } = tokens
const { fontFamilies } = tokens.typography

/*
 * Values from the chosen design as plain dimensions: the Add label is 13 px at weight 700 and line height 1.2
 * (`textStyles.caption` is weight 500 at 1.4), and the remove button's fill is `backgroundDark` at 66%.
 */
const REMOVE_FILL = (() => {
  const hex = colors.backgroundDark.replace('#', '')
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return `rgba(${r}, ${g}, ${b}, 0.66)`
})()

type PlainProps = Pick<
  ImageUploaderProps,
  'images' | 'onAdd' | 'onRemove' | 'maxImages' | 'accept' | 'addLabel' | 'removeLabel' | 'columns' | 'countLabel' | 'min' | 'submitted'
>

/** The plain look of the `grid` variant: square photos with a round remove button, a dashed Add tile and a count line. */
export function PhotoGridPlain({
  images,
  onAdd,
  onRemove,
  maxImages = 6,
  accept = 'image/*',
  addLabel = 'Add',
  removeLabel,
  columns = { base: 3, md: 5 },
  countLabel,
  min,
  submitted = false,
}: PlainProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const uid = useId().replace(/:/g, '')
  const base = typeof columns === 'number' ? columns : columns.base
  const wide = typeof columns === 'number' ? columns : columns.md
  const full = images.length >= maxImages

  const add = useCallback(
    (files: File[]) => {
      const allowed = files.slice(0, Math.max(0, maxImages - images.length))
      if (allowed.length > 0) onAdd(allowed)
    },
    [onAdd, maxImages, images.length],
  )

  let countColor: string = colors.greenDark
  if (min !== undefined && images.length < min) countColor = submitted ? colors.errorDark : colors.warningText

  return (
    <Box sx={{ display: 'grid', gap: `${spacing.mdPlus}px`, alignContent: 'start' }}>
      <Box
        component="ul"
        sx={{
          display: 'grid',
          gridTemplateColumns: `repeat(${base}, minmax(0, 1fr))`,
          [`@media (min-width:${breakpoints.sm}px)`]: { gridTemplateColumns: `repeat(${wide}, minmax(0, 1fr))` },
          gap: `${spacing.mdPlus}px`,
          m: 0,
          p: 0,
          listStyle: 'none',
        }}
      >
        {images.map((img, index) => {
          const n = index + 1
          const name = `photo ${n}`
          const uploading = img.status === 'uploading'
          const failed = img.status === 'error'
          return (
            <Box
              key={img.id}
              component="li"
              sx={{
                position: 'relative',
                aspectRatio: '1',
                overflow: 'hidden',
                borderRadius: `${radius.control}px`,
                bgcolor: colors.backgroundSunken,
                border: failed ? `2px solid ${colors.errorDark}` : 'none',
                boxSizing: 'border-box',
              }}
            >
              {img.url && <Box component="img" src={img.url} alt={`Photo ${n}`} sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
              {uploading && (
                <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(255, 255, 255, 0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CircularProgress
                    size={28}
                    variant={img.progress === undefined ? 'indeterminate' : 'determinate'}
                    value={img.progress ?? 0}
                    aria-label={`Uploading ${name}`}
                    sx={{ color: colors.green, '@media (prefers-reduced-motion: reduce)': { animation: 'none', '& .MuiCircularProgress-circle': { animation: 'none' } } }}
                  />
                </Box>
              )}
              {failed && (
                <Box sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.errorDark }}>
                  <MaterialSymbol name="error" size={24} filled />
                </Box>
              )}
              <Box
                component="button"
                type="button"
                aria-label={removeLabel ? removeLabel.replace('{name}', name) : `Remove photo ${n}`}
                onClick={() => onRemove(img.id)}
                sx={{
                  top: 6,
                  right: 6,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 30,
                  height: 30,
                  p: 0,
                  border: 'none',
                  borderRadius: `${radius.full}px`,
                  bgcolor: REMOVE_FILL,
                  color: colors.white,
                  cursor: 'pointer',
                  ...hitArea48,
                  position: 'absolute',
                  ...focusRing,
                }}
              >
                <MaterialSymbol name="close" size={18} />
              </Box>
            </Box>
          )
        })}
        {!full && (
          <Box component="li" sx={{ display: 'block' }}>
            <Box
              component="button"
              type="button"
              onClick={() => inputRef.current?.click()}
              onDrop={(e: React.DragEvent) => {
                e.preventDefault()
                add(Array.from(e.dataTransfer?.files ?? []))
              }}
              onDragOver={(e: React.DragEvent) => e.preventDefault()}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: `${spacing.xs}px`,
                width: '100%',
                aspectRatio: '1',
                p: 0,
                borderRadius: `${radius.control}px`,
                border: `2px dashed ${colors.border}`,
                bgcolor: 'transparent',
                boxSizing: 'border-box',
                cursor: 'pointer',
                fontFamily: fontFamilies.body,
                fontSize: 13,
                fontWeight: 700,
                lineHeight: 1.2,
                textAlign: 'center',
                color: colors.greenDark,
                ...focusRing,
              }}
            >
              <MaterialSymbol name="add_a_photo" size={24} />
              {addLabel}
            </Box>
          </Box>
        )}
      </Box>
      <input ref={inputRef} id={`${uid}-file`} type="file" accept={accept} multiple hidden tabIndex={-1} aria-label={addLabel} onChange={(e) => {
        add(Array.from(e.target.files ?? []))
        if (inputRef.current) inputRef.current.value = ''
      }} />
      {countLabel && (
        <Box
          role="status"
          aria-live="polite"
          sx={{ fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 700, lineHeight: 1.45, color: countColor }}
        >
          {countLabel}
        </Box>
      )}
    </Box>
  )
}

export default PhotoGridPlain
