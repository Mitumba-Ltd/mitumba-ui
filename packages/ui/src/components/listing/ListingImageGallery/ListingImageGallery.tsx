import React, { useState, useCallback, useEffect } from 'react'
import Box from '@mui/material/Box'
import Dialog from '@mui/material/Dialog'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ListingImageGalleryProps } from './ListingImageGallery.types'

/**
 * Premium Listing Image Gallery.
 * Engineered for absolute geometric harmony and high-fidelity transitions.
 * Reigned in for professional visual sanity (Very Serious standard).
 */
const DEFAULT_LABELS = {
  zoom: 'Zoom the photo',
  close: 'Close',
  flaw: 'Flaw',
  countOf: (i: number, n: number) => `${i} of ${n}`,
  previous: 'Previous photo',
  next: 'Next photo',
}

function Viewer({ images, title, index, onIndex, onClose, labels }: { images: string[]; title: string; index: number; onIndex: (i: number) => void; onClose: () => void; labels: typeof DEFAULT_LABELS }) {
  const [scale, setScale] = useState(1)
  const pinch = React.useRef<{ start: number; scale: number } | null>(null)
  const dist = (e: React.TouchEvent) => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY)
  const go = (i: number) => { setScale(1); onIndex(Math.max(0, Math.min(images.length - 1, i))) }
  const btn = { position: 'absolute', zIndex: 2, width: 44, height: 44, display: 'grid', placeItems: 'center', p: 0, border: 0, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.9)', color: tokens.colors.textPrimary, cursor: 'pointer', '&:disabled': { opacity: 0.4 }, '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 } } as const
  return (
    <Dialog
      open
      fullScreen
      onClose={onClose}
      aria-label={title}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(index - 1); if (e.key === 'ArrowRight') go(index + 1) }}
      slotProps={{ paper: { sx: { bgcolor: 'rgba(0,0,0,0.92)', display: 'grid', placeItems: 'center', overflow: 'hidden' } } }}
    >
      <Box component="button" type="button" aria-label={labels.close} onClick={onClose} sx={{ ...btn, top: 16, right: 16 }}><MaterialSymbol name="close" size={24} /></Box>
      <Box role="status" sx={{ position: 'absolute', top: 24, left: 24, color: tokens.colors.white, fontSize: tokens.typography.fontSizes.base }}>{labels.countOf(index + 1, images.length)}</Box>
      {images.length > 1 && (
        <>
          <Box component="button" type="button" aria-label={labels.previous} disabled={index === 0} onClick={() => go(index - 1)} sx={{ ...btn, left: 16, top: '50%' }}><MaterialSymbol name="chevron_left" size={26} /></Box>
          <Box component="button" type="button" aria-label={labels.next} disabled={index === images.length - 1} onClick={() => go(index + 1)} sx={{ ...btn, right: 16, top: '50%' }}><MaterialSymbol name="chevron_right" size={26} /></Box>
        </>
      )}
      <Box
        component="img"
        src={images[index]}
        alt={`${title} — image ${index + 1} of ${images.length}`}
        onDoubleClick={() => setScale(scale > 1 ? 1 : 2.5)}
        onTouchStart={(e: React.TouchEvent) => { if (e.touches.length === 2) pinch.current = { start: dist(e), scale } }}
        onTouchMove={(e: React.TouchEvent) => { if (e.touches.length === 2 && pinch.current) setScale(Math.max(1, Math.min(4, (pinch.current.scale * dist(e)) / pinch.current.start))) }}
        onTouchEnd={() => { pinch.current = null }}
        sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', transform: `scale(${scale})`, transition: 'transform 0.2s ease', touchAction: 'none' }}
      />
    </Dialog>
  )
}

export function ListingImageGallery({ images, title, layout = 'below', flawIndexes, zoomable, showCount, loading, labels: labelProps, look = 'default' }: ListingImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [viewing, setViewing] = useState(false)
  const phone = useMediaQuery('(max-width:767.95px)')
  const labels = { ...DEFAULT_LABELS, ...labelProps }
  const beside = layout === 'strip-beside'
  const mp = beside && look === 'marketplace'

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(images.length - 1, index))
      setActiveIndex(clamped)
    },
    [images.length],
  )

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        goTo(activeIndex - 1)
      } else if (e.key === 'ArrowRight') {
        goTo(activeIndex + 1)
      }
    },
    [activeIndex, goTo],
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleKeyDown])

  if (loading) {
    return <Box data-testid="gallery-skeleton" aria-hidden sx={{ width: '100%', aspectRatio: '1 / 1', borderRadius: `${tokens.radius.lg}px`, bgcolor: tokens.colors.backgroundSunken }} />
  }

  if (images.length === 0) {
    return (
      <Box
        sx={{
          alignItems: 'center',
          aspectRatio: '1 / 1',
          backgroundColor: tokens.colors.background,
          borderRadius: `${tokens.radius.lg}px`,
          color: tokens.colors.textSecondary,
          display: 'flex',
          fontSize: tokens.typography.fontSizes.base,
          justifyContent: 'center',
          width: '100%',
          border: `1px dashed ${tokens.colors.divider}`,
        }}
      >
        No images available
      </Box>
    )
  }

  const hasFlaw = (i: number) => Boolean(flawIndexes?.includes(i))
  const viewer = viewing ? <Viewer images={images} title={title} index={activeIndex} onIndex={setActiveIndex} onClose={() => setViewing(false)} labels={labels} /> : null
  const count = showCount ? (
    <Box data-testid="gallery-count" role="status" sx={{ position: 'absolute', zIndex: 1, bottom: mp ? 12 : tokens.spacing.base, ...(mp && !phone ? { left: 12 } : { right: mp ? 12 : tokens.spacing.base }), display: 'inline-flex', alignItems: 'center', gap: '6px', height: mp ? 32 : undefined, px: mp ? '12px' : `${tokens.spacing.base}px`, py: mp ? 0 : `${tokens.spacing.xs}px`, borderRadius: `${tokens.radius.full}px`, bgcolor: mp ? 'rgba(18,18,16,0.72)' : 'rgba(0,0,0,0.6)', color: tokens.colors.white, fontSize: mp ? 13 : tokens.typography.fontSizes.sm, fontWeight: mp ? 700 : 600 }}>
      {mp && !phone ? <MaterialSymbol name="zoom_in" size={18} /> : null}
      {mp && !phone && labels.zoomHint ? `${labels.zoomHint} · ` : ''}{labels.countOf(activeIndex + 1, images.length)}
    </Box>
  ) : null

  if (beside && phone) {
    return (
      <Box sx={{ width: '100%' }}>
        <Box
          data-testid="gallery-swipe"
          onScroll={(e: React.UIEvent<HTMLElement>) => {
            const el = e.currentTarget
            setActiveIndex(Math.round(el.scrollLeft / (el.clientWidth || 1)))
          }}
          sx={{ display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' }, position: 'relative' }}
        >
          {images.map((img, index) => (
            <Box key={img} sx={{ flex: 'none', width: '100%', scrollSnapAlign: 'start', position: 'relative', aspectRatio: mp ? '4 / 5' : '1 / 1', bgcolor: tokens.colors.background }}>
              <Box
                component={zoomable ? 'button' : 'div'}
                type={zoomable ? 'button' : undefined}
                aria-label={zoomable ? labels.zoom : undefined}
                onClick={zoomable ? () => { setActiveIndex(index); setViewing(true) } : undefined}
                sx={{ display: 'block', width: '100%', height: '100%', p: 0, m: 0, border: 0, bgcolor: 'transparent', cursor: zoomable ? 'zoom-in' : 'default' }}
              >
                <Box component="img" src={img} alt={`${title} — image ${index + 1} of ${images.length}`} sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
              {hasFlaw(index) && <Box data-testid="flaw-badge" sx={{ position: 'absolute', top: tokens.spacing.base, left: tokens.spacing.base, px: `${tokens.spacing.md}px`, py: `${tokens.spacing.xxs}px`, borderRadius: `${tokens.radius.full}px`, bgcolor: tokens.colors.warning, color: tokens.colors.textPrimary, fontSize: tokens.typography.fontSizes.sm, fontWeight: 700 }}>{labels.flaw}</Box>}
            </Box>
          ))}
        </Box>
        {count}
        {images.length > 1 && (
          <Box role="group" aria-label={title} sx={{ display: 'flex', justifyContent: 'center', gap: `${tokens.spacing.sm}px`, mt: `${tokens.spacing.md}px` }}>
            {images.map((img, index) => (
              <Box key={img} aria-hidden data-testid="gallery-dot" sx={{ width: index === activeIndex ? 16 : 6, height: 6, borderRadius: `${tokens.radius.full}px`, bgcolor: index === activeIndex ? tokens.colors.greenDark : tokens.colors.border }} />
            ))}
          </Box>
        )}
        {viewer}
      </Box>
    )
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: beside ? 'row-reverse' : 'column',
        alignItems: beside ? 'flex-start' : undefined,
        gap: tokens.spacing.base,
        width: '100%',
      }}
    >
      {/* Primary image */}
      <Box
        sx={{
          aspectRatio: mp ? '4 / 5' : '1 / 1',
          borderRadius: `${mp ? tokens.radius.xl : tokens.radius.lg}px`,
          overflow: 'hidden',
          position: 'relative',
          width: '100%',
          backgroundColor: tokens.colors.background,
          boxShadow: mp ? 'none' : `
            0 2px 4px 0 rgba(0, 0, 0, 0.05),
            0 8px 16px -4px rgba(0, 0, 0, 0.1)
          `,
        }}
      >
        <Box
          component={zoomable ? 'button' : 'div'}
          type={zoomable ? 'button' : undefined}
          aria-label={zoomable ? labels.zoom : undefined}
          onClick={zoomable ? () => setViewing(true) : undefined}
          sx={{ display: 'block', width: '100%', height: '100%', p: 0, m: 0, border: 0, bgcolor: 'transparent', cursor: zoomable ? 'zoom-in' : 'default', '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: -2 } }}
        >
          <Box
            component="img"
            src={images[activeIndex]}
            alt={`${title} — image ${activeIndex + 1} of ${images.length}`}
            sx={{
              display: 'block',
              height: '100%',
              objectFit: 'cover',
              width: '100%',
              transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />
        </Box>
        {count}
      </Box>

      {/* Thumbnails */}
      {images.length > 1 && (
        <Box
          role={beside ? 'group' : undefined}
          aria-label={beside ? title : undefined}
          sx={{
            display: 'flex',
            flexDirection: beside ? 'column' : 'row',
            flex: beside ? 'none' : undefined,
            gap: 1.5,
            overflowX: beside ? 'hidden' : 'auto',
            overflowY: beside ? 'auto' : undefined,
            paddingBlock: mp ? '6px' : 0.5,
            paddingInline: mp ? '6px' : undefined,
            '&::-webkit-scrollbar': { display: 'none' },
            msOverflowStyle: 'none',
            scrollbarWidth: 'none',
          }}
        >
          {images.map((img, index) => (
            <Box
              key={img}
              onClick={() => goTo(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  goTo(index)
                }
              }}
              role="button"
              tabIndex={0}
              sx={{
                border: mp ? 0 : index === activeIndex ? `2px solid ${tokens.colors.green}` : `2px solid transparent`,
                borderRadius: mp ? '10px' : `${tokens.radius.md}px`,
                ...(mp && index === activeIndex ? { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: '2px' } : {}),
                cursor: 'pointer',
                flexShrink: 0,
                height: mp ? 76 : 56,
                overflow: 'hidden',
                opacity: mp || index === activeIndex ? 1 : 0.6,
                transform: !mp && index === activeIndex ? 'scale(1.05)' : 'scale(1)',
                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                width: mp ? 76 : 56,
                position: 'relative',
                '&:hover': {
                  opacity: 1,
                  transform: 'translateY(-2px)',
                },
                '&:focus-visible': {
                  outline: 'none',
                  boxShadow: tokens.shadows.focus,
                },
              }}
              aria-label={`View image ${index + 1} of ${images.length}`}
              aria-pressed={beside ? undefined : index === activeIndex}
              aria-current={beside && index === activeIndex ? 'true' : undefined}
            >
              <Box
                component="img"
                src={img}
                alt={`${title} thumbnail ${index + 1}`}
                sx={{
                  display: 'block',
                  height: '100%',
                  objectFit: 'cover',
                  width: '100%',
                }}
              />
              {hasFlaw(index) && (
                <Box data-testid="flaw-badge" sx={{ position: 'absolute', left: 2, bottom: 2, px: '5px', borderRadius: `${tokens.radius.full}px`, bgcolor: tokens.colors.warning, color: tokens.colors.textPrimary, fontSize: tokens.typography.fontSizes.sm, fontWeight: 700, lineHeight: '16px' }}>{labels.flaw}</Box>
              )}
            </Box>
          ))}
        </Box>
      )}
      {viewer}
    </Box>
  )
}

export default ListingImageGallery
