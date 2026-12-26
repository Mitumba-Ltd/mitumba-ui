import React, { Children, useCallback, useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { visuallyHidden } from '../../foundation/MitumbaTextField/fieldCounter'
import type { SwipeRowProps } from './SwipeRow.types'

const { colors, spacing } = tokens

const prefersReducedMotion = () => typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * A horizontal row of cards the seller swipes through on a phone, snapping card by card, with dots that show
 * the position. The cards are the caller's. One card draws no dots and no snapping.
 */
export function SwipeRow({ children, itemWidth = 300, gap = 12, bleed = spacing.basePlus, showDots, label, index, onIndexChange, sx }: SwipeRowProps) {
  const cards = Children.toArray(children)
  const count = cards.length
  const dots = showDots ?? count > 1
  const trackRef = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const [inner, setInner] = useState(0)
  const [announcement, setAnnouncement] = useState('')
  const controlled = index !== undefined
  const active = Math.min(Math.max(controlled ? index : inner, 0), Math.max(count - 1, 0))
  const activeRef = useRef(active)
  activeRef.current = active

  const slides = useCallback(() => Array.from(trackRef.current?.querySelectorAll<HTMLElement>('[data-swipe-slide]') ?? []), [])

  const scrollToCard = useCallback(
    (i: number) => {
      const track = trackRef.current
      const slide = slides()[i]
      if (!track || !slide) return
      const left = Math.max(0, slide.offsetLeft - bleed)
      if (typeof track.scrollTo === 'function') track.scrollTo({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
      else track.scrollLeft = left
    },
    [bleed, slides],
  )

  // A controlled position that changes from outside moves the row.
  const lastControlled = useRef(index)
  useEffect(() => {
    if (controlled && lastControlled.current !== index) scrollToCard(index)
    lastControlled.current = index
  }, [controlled, index, scrollToCard])

  const change = useCallback(
    (next: number) => {
      if (next === activeRef.current) return
      activeRef.current = next
      if (!controlled) setInner(next)
      onIndexChange?.(next)
      setAnnouncement(`${next + 1} of ${count}`)
    },
    [controlled, count, onIndexChange],
  )

  const onScroll = () => {
    if (frame.current) return
    frame.current = requestAnimationFrame(() => {
      frame.current = 0
      const track = trackRef.current
      if (!track) return
      const left = track.scrollLeft
      let best = 0
      let bestDistance = Infinity
      slides().forEach((slide, i) => {
        const distance = Math.abs(slide.offsetLeft - bleed - left)
        if (distance < bestDistance) {
          best = i
          bestDistance = distance
        }
      })
      change(best)
    })
  }

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      const next = Math.min(count - 1, Math.max(0, activeRef.current + (e.key === 'ArrowRight' ? 1 : -1)))
      scrollToCard(next)
      change(next)
    }
  }

  const goTo = (i: number) => {
    scrollToCard(i)
    change(i)
  }

  return (
    <Box
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      sx={[{ minWidth: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      <Box
        ref={trackRef}
        role="group"
        aria-label={label}
        tabIndex={0}
        data-testid="swipe-track"
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        sx={{
          position: 'relative',
          display: 'flex',
          gap: `${gap}px`,
          m: `0 -${bleed}px`,
          p: `0 ${bleed}px`,
          overflowX: 'auto',
          scrollSnapType: count > 1 ? 'x mandatory' : 'none',
          scrollPaddingLeft: `${bleed}px`,
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
          '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: -2 },
        }}
      >
        {cards.map((card, i) => (
          <Box
            key={(React.isValidElement(card) && card.key) || i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            data-swipe-slide
            sx={{ flex: 'none', width: itemWidth, minWidth: 0, scrollSnapAlign: count > 1 ? 'start' : 'none' }}
          >
            {card}
          </Box>
        ))}
      </Box>
      {dots && count > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: `${spacing.sm}px`, mt: `${spacing.mdPlus}px` }}>
          {cards.map((_, i) => (
            <Box
              // eslint-disable-next-line react/no-array-index-key
              key={i}
              component="button"
              type="button"
              aria-label={`Show card ${i + 1}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => goTo(i)}
              data-testid="swipe-dot"
              sx={{
                position: 'relative',
                flex: 'none',
                p: 0,
                m: 0,
                border: 'none',
                cursor: 'pointer',
                width: i === active ? 18 : 6,
                height: 6,
                borderRadius: '3px',
                bgcolor: i === active ? colors.green : colors.border,
                '&::after': { content: '""', position: 'absolute', top: '50%', left: -3, right: -3, height: 48, transform: 'translateY(-50%)' },
                '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 },
              }}
            />
          ))}
        </Box>
      )}
      <Box role="status" sx={visuallyHidden}>
        {announcement}
      </Box>
    </Box>
  )
}

export default SwipeRow