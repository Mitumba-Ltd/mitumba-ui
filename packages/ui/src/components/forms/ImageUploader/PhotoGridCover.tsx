import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { focusRing, hitArea48 } from '../../../internal/LabelledField'
import type { ImageUploaderProps, UploadedImage } from './ImageUploader.types'

const { colors, spacing, radius, shadows, breakpoints } = tokens
const { fontFamilies } = tokens.typography

/*
 * Values from the chosen design (seller listings, photos step) that have no token, as plain dimensions:
 * the tile radius 14 is `radius.control`; the badge radius 7, the 26 px remove button, the badge fill
 * (`backgroundDark` at .72), the remove fill (white at .92) and the 11 px badge type are drawn as such.
 */
const BADGE_FILL = 'rgba(18, 18, 16, 0.72)'
const REMOVE_FILL = 'rgba(255, 255, 255, 0.92)'
const LONG_PRESS_MS = 300
const DRAG_SLOP = 4

type CoverProps = Pick<
  ImageUploaderProps,
  | 'images'
  | 'onAdd'
  | 'onRemove'
  | 'onReorder'
  | 'onRetry'
  | 'onReject'
  | 'maxImages'
  | 'accept'
  | 'addLabel'
  | 'removeLabel'
  | 'retryLabel'
  | 'columns'
  | 'tileHeight'
  | 'dropZone'
  | 'tip'
  | 'coverLabel'
  | 'announceLabels'
>

const defaultAnnounce = {
  lifted: (n: number) => `Photo ${n} lifted`,
  moved: (to: number) => (to === 1 ? 'moved to position 1, now the cover' : `moved to position ${to}`),
  dropped: 'dropped',
  cancelled: 'move cancelled',
}

function move(ids: string[], id: string, to: number): string[] {
  const from = ids.indexOf(id)
  if (from < 0 || to < 0 || to >= ids.length || from === to) return ids
  const next = [...ids]
  next.splice(from, 1)
  next.splice(to, 0, id)
  return next
}

/** The `cover` look of the image uploader: a drop zone, then a grid with a cover badge, reorder and a tips line. */
export function PhotoGridCover({
  images,
  onAdd,
  onRemove,
  onReorder,
  onRetry,
  onReject,
  maxImages = 8,
  accept = 'image/*',
  addLabel = 'Add photo',
  removeLabel,
  retryLabel,
  columns = 4,
  tileHeight = 130,
  dropZone,
  tip,
  coverLabel = 'Cover',
  announceLabels,
}: CoverProps) {
  const say = { ...defaultAnnounce, ...announceLabels }
  const inputRef = useRef<HTMLInputElement>(null)
  const uid = useId().replace(/:/g, '')
  const tiles = useRef(new Map<string, HTMLLIElement>())
  const [preview, setPreview] = useState<string[] | null>(null)
  const [heldId, setHeldId] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  const [over, setOver] = useState(false)
  const [message, setMessage] = useState('')
  const pointer = useRef<{ id: string; x: number; y: number; touch: boolean; timer?: ReturnType<typeof setTimeout> } | null>(null)
  const previewRef = useRef<string[] | null>(null)
  previewRef.current = preview

  const base = typeof columns === 'number' ? columns : columns.base
  const wide = typeof columns === 'number' ? columns : columns.md
  const full = images.length >= maxImages
  const baseIds = images.map((i) => i.id)
  const order = preview ?? baseIds
  const byId = new Map<string, UploadedImage>(images.map((i) => [i.id, i]))
  const total = images.length

  const add = useCallback(
    (files: File[]) => {
      const room = Math.max(0, maxImages - images.length)
      const allowed = files.slice(0, room)
      const refused = files.slice(room)
      if (allowed.length > 0) onAdd(allowed)
      if (refused.length > 0) onReject?.(refused)
    },
    [onAdd, onReject, maxImages, images.length],
  )

  const finish = useCallback(
    (commit: boolean) => {
      const next = previewRef.current
      if (commit && next && next.join('|') !== baseIds.join('|')) onReorder?.(next)
      setPreview(null)
      setHeldId(null)
      setDragging(false)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onReorder, baseIds.join('|')],
  )

  useEffect(() => {
    if (!dragging) return undefined
    const stopScroll = (e: TouchEvent) => e.preventDefault()
    window.addEventListener('touchmove', stopScroll, { passive: false })
    return () => window.removeEventListener('touchmove', stopScroll)
  }, [dragging])

  const tileAt = (x: number, y: number): string | null => {
    let found: string | null = null
    tiles.current.forEach((el, id) => {
      const r = el.getBoundingClientRect()
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) found = id
    })
    return found
  }

  const onPointerMove = (e: React.PointerEvent, id: string) => {
    const p = pointer.current
    if (!p || p.id !== id) return
    if (!dragging) {
      const far = Math.hypot(e.clientX - p.x, e.clientY - p.y) > DRAG_SLOP
      if (!far) return
      if (p.touch) {
        // A touch that moves before the long press is a scroll.
        if (p.timer) clearTimeout(p.timer)
        pointer.current = null
        return
      }
      setDragging(true)
      setHeldId(id)
      setMessage(say.lifted(baseIds.indexOf(id) + 1))
    }
    const target = tileAt(e.clientX, e.clientY)
    if (target && target !== id) {
      const current = previewRef.current ?? baseIds
      const next = move(current, id, current.indexOf(target))
      if (next !== current) {
        setPreview(next)
        setMessage(say.moved(next.indexOf(id) + 1))
      }
    }
  }

  const onPointerDown = (e: React.PointerEvent, id: string) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest('button')) return
    const touch = e.pointerType === 'touch' || e.pointerType === 'pen'
    const entry: NonNullable<typeof pointer.current> = { id, x: e.clientX, y: e.clientY, touch }
    if (touch) {
      entry.timer = setTimeout(() => {
        setDragging(true)
        setHeldId(id)
        setMessage(say.lifted(baseIds.indexOf(id) + 1))
      }, LONG_PRESS_MS)
    }
    pointer.current = entry
    ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
  }

  const onPointerEnd = (cancel: boolean) => {
    const p = pointer.current
    if (p?.timer) clearTimeout(p.timer)
    pointer.current = null
    if (dragging) {
      if (!cancel && previewRef.current) setMessage(say.dropped)
      finish(!cancel)
    }
  }

  const onKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.target !== e.currentTarget) return
    const img = byId.get(id)
    if ((e.key === 'Delete' || e.key === 'Backspace') && img?.status === 'error') {
      e.preventDefault()
      onRemove(id)
      return
    }
    if (e.key === ' ' || e.key === 'Enter') {
      if (!onReorder || total < 2) return
      e.preventDefault()
      if (heldId === id) {
        setMessage(say.dropped)
        finish(true)
      } else {
        setHeldId(id)
        setPreview(baseIds)
        setMessage(say.lifted(baseIds.indexOf(id) + 1))
      }
      return
    }
    if (heldId !== id) return
    if (e.key === 'Escape') {
      e.preventDefault()
      setMessage(say.cancelled)
      finish(false)
      return
    }
    const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key as 'ArrowLeft']
    if (step) {
      e.preventDefault()
      const current = previewRef.current ?? baseIds
      const next = move(current, id, current.indexOf(id) + step)
      if (next !== current) {
        setPreview(next)
        setMessage(say.moved(next.indexOf(id) + 1))
      }
    }
  }

  const openPicker = () => inputRef.current?.click()
  const onDropFiles = (e: React.DragEvent) => {
    e.preventDefault()
    setOver(false)
    add(Array.from(e.dataTransfer?.files ?? []))
  }

  const showDropZone = images.length === 0 && dropZone
  const zoneHeight = dropZone?.height ?? 260

  return (
    <Box sx={{ position: 'relative', display: 'grid', alignContent: 'start' }}>
      {showDropZone ? (
        <Box
          onDrop={onDropFiles}
          onDragOver={(e: React.DragEvent) => {
            e.preventDefault()
            setOver(true)
          }}
          onDragLeave={() => setOver(false)}
          onClick={openPicker}
          data-testid="photo-drop-zone"
          data-over={over || undefined}
          sx={{
            display: 'grid',
            placeItems: 'center',
            height: zoneHeight,
            borderRadius: `${radius.cardLg}px`,
            border: `2px dashed ${over ? colors.greenDark : colors.border}`,
            bgcolor: over ? colors.greenTint : colors.white,
            textAlign: 'center',
            boxSizing: 'border-box',
            cursor: 'pointer',
          }}
        >
          <Box>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 64,
                height: 64,
                borderRadius: `${radius.cardLg}px`,
                bgcolor: colors.greenLight,
                color: colors.greenDark,
              }}
            >
              <MaterialSymbol name="add_photo_alternate" size={34} />
            </Box>
            <Box sx={{ mt: '14px', fontFamily: fontFamilies.heading, fontSize: 18, fontWeight: 800, lineHeight: 1.2, color: colors.textPrimary }}>
              {dropZone.title}
            </Box>
            <Box sx={{ mt: `${spacing.sm}px`, fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 500, lineHeight: 1.45, color: colors.textSecondary }}>
              {dropZone.hint}
            </Box>
            <Box sx={{ mt: '14px' }}>
              <Box
                component="button"
                type="button"
                onClick={(e: React.MouseEvent) => {
                  e.stopPropagation()
                  openPicker()
                }}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '7px',
                  height: 40,
                  p: '0 16px 0 13px',
                  border: `1px solid ${colors.border}`,
                  borderRadius: `${radius.full}px`,
                  bgcolor: colors.white,
                  color: colors.textPrimary,
                  fontFamily: fontFamilies.body,
                  fontSize: 14,
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  ...hitArea48,
                  ...focusRing,
                }}
              >
                <MaterialSymbol name="upload" size={19} />
                {dropZone.buttonLabel}
              </Box>
            </Box>
          </Box>
        </Box>
      ) : (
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
          {order.map((id, index) => {
            const img = byId.get(id)
            if (!img) return null
            const n = index + 1
            const uploading = img.status === 'uploading'
            const failed = img.status === 'error'
            const held = heldId === id
            let state = ''
            if (index === 0) state = `, ${coverLabel.toLowerCase()}`
            if (uploading) state += ', uploading'
            if (failed) state += ', upload failed'
            return (
              <Box
                key={id}
                component="li"
                ref={(el: HTMLLIElement | null) => {
                  if (el) tiles.current.set(id, el)
                  else tiles.current.delete(id)
                }}
                tabIndex={0}
                aria-label={`Photo ${n} of ${total}${state}`}
                aria-roledescription={onReorder ? 'sortable photo' : undefined}
                data-held={held || undefined}
                onKeyDown={(e: React.KeyboardEvent) => onKeyDown(e, id)}
                onPointerDown={(e: React.PointerEvent) => onPointerDown(e, id)}
                onPointerMove={(e: React.PointerEvent) => onPointerMove(e, id)}
                onPointerUp={() => onPointerEnd(false)}
                onPointerCancel={() => onPointerEnd(true)}
                sx={{
                  position: 'relative',
                  height: tileHeight,
                  overflow: 'hidden',
                  borderRadius: `${radius.control}px`,
                  bgcolor: colors.backgroundSunken,
                  border: failed ? `2px solid ${colors.error}` : 'none',
                  boxSizing: 'border-box',
                  boxShadow: held ? shadows.raised : 'none',
                  opacity: uploading ? 0.6 : 1,
                  cursor: onReorder ? 'grab' : 'default',
                  touchAction: dragging ? 'none' : 'auto',
                  userSelect: 'none',
                  ...focusRing,
                  '&[data-held]': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
                }}
              >
                {img.url && (
                  <Box
                    component="img"
                    src={img.url}
                    alt=""
                    draggable={false}
                    sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                )}
                {index === 0 && (
                  <Box
                    component="span"
                    sx={{
                      position: 'absolute',
                      left: 8,
                      bottom: 8,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      height: 22,
                      p: '0 8px',
                      borderRadius: '7px',
                      bgcolor: BADGE_FILL,
                      color: colors.white,
                      fontFamily: fontFamilies.body,
                      fontSize: 11,
                      fontWeight: 700,
                      lineHeight: 1,
                    }}
                  >
                    <MaterialSymbol name="star" size={13} filled />
                    {coverLabel}
                  </Box>
                )}
                {uploading && (
                  <Box
                    aria-hidden
                    sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 4, bgcolor: 'rgba(255, 255, 255, 0.6)' }}
                  >
                    <Box sx={{ height: '100%', width: `${img.progress ?? 100}%`, bgcolor: colors.greenDark }} />
                  </Box>
                )}
                {failed && onRetry ? (
                  <Box
                    component="button"
                    type="button"
                    aria-label={`${retryLabel ?? 'Retry'} photo ${n}`}
                    onClick={() => onRetry(id)}
                    sx={{
                      top: 8,
                      right: 8,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 26,
                      height: 26,
                      p: 0,
                      border: 'none',
                      borderRadius: `${radius.full}px`,
                      bgcolor: REMOVE_FILL,
                      color: colors.errorDark,
                      cursor: 'pointer',
                      ...hitArea48,
                      position: 'absolute',
                      ...focusRing,
                    }}
                  >
                    <MaterialSymbol name="refresh" size={16} />
                  </Box>
                ) : (
                  <Box
                    component="button"
                    type="button"
                    aria-label={removeLabel ? removeLabel.replace('{name}', `photo ${n}`) : `Remove photo ${n}`}
                    onClick={() => onRemove(id)}
                    sx={{
                      top: 8,
                      right: 8,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 26,
                      height: 26,
                      p: 0,
                      border: 'none',
                      borderRadius: `${radius.full}px`,
                      bgcolor: REMOVE_FILL,
                      color: colors.textPrimary,
                      cursor: 'pointer',
                      ...hitArea48,
                      position: 'absolute',
                      ...focusRing,
                    }}
                  >
                    <MaterialSymbol name="close" size={16} />
                  </Box>
                )}
              </Box>
            )
          })}
          {!full && (
            <Box component="li" sx={{ display: 'block' }}>
              <Box
                component="button"
                type="button"
                onClick={openPicker}
                onDrop={onDropFiles}
                onDragOver={(e: React.DragEvent) => e.preventDefault()}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  height: tileHeight,
                  p: 0,
                  borderRadius: `${radius.control}px`,
                  border: `2px dashed ${colors.border}`,
                  bgcolor: colors.background,
                  boxSizing: 'border-box',
                  cursor: 'pointer',
                  fontFamily: fontFamilies.body,
                  fontSize: 12,
                  fontWeight: 700,
                  lineHeight: 1.3,
                  textAlign: 'center',
                  color: colors.textSecondary,
                  ...focusRing,
                }}
              >
                <MaterialSymbol name="add_a_photo" size={26} />
                <Box component="span" sx={{ display: 'block', mt: `${spacing.xs}px` }}>
                  {addLabel}
                </Box>
              </Box>
            </Box>
          )}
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
        aria-label={addLabel}
        onChange={(e) => {
          add(Array.from(e.target.files ?? []))
          if (inputRef.current) inputRef.current.value = ''
        }}
      />
      {tip && (
        <Box
          sx={{
            display: 'flex',
            gap: `${spacing.md}px`,
            mt: `${spacing.mdPlus}px`,
            fontFamily: fontFamilies.body,
            fontSize: 12.5,
            fontWeight: 500,
            lineHeight: 1.45,
            color: colors.textSecondary,
          }}
        >
          <MaterialSymbol name="lightbulb" size={16} color={colors.earth} />
          <Box component="span">{tip}</Box>
        </Box>
      )}
      <Box
        role="status"
        aria-live="polite"
        sx={{ position: 'absolute', width: 1, height: 1, m: '-1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}
      >
        {message}
      </Box>
    </Box>
  )
}

export default PhotoGridCover
