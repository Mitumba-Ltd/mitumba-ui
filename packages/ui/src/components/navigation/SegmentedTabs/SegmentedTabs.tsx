import React, { useLayoutEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { focusRing, hitArea48 } from '../../../internal/LabelledField'
import type { SegmentedTab, SegmentedTabsProps } from './SegmentedTabs.types'

const { colors, radius, shadows, motion } = tokens
const { body, heading } = tokens.typography.fontFamilies

// Plain dimensions the designs draw and no token covers: 28, 30 and 34 px segments, 9 and 10 px corners,
// 3 px track padding, 13 px side padding, 12.5 and 13 px text, the 7 px icon gap.
const FONT = { 28: 12, 30: 12.5, 34: 13 } as const
const PAD = { 28: 12, 30: 13, 34: 14 } as const

interface Look {
  track: Record<string, string | number>
  seg: { fontSize: number; px: number; radius: number; height?: number; font?: string }
  on: { background: string; color: string; shadow?: string }
  off: { background: string; color: string }
}

function look({ appearance, size, fullWidth, trackless }: Required<Pick<SegmentedTabsProps, 'appearance' | 'size' | 'fullWidth' | 'trackless'>>): Look {
  const segRadius = size === 34 ? 10 : 9
  if (appearance === 'pill') {
    return {
      track: { p: '4px', gap: '4px', borderRadius: '22px', backgroundColor: colors.background, border: `1px solid ${colors.divider}` },
      seg: { fontSize: 14, px: 12, radius: 16, height: 32, font: heading },
      on: { background: colors.white, color: colors.greenDark, shadow: shadows.thumb },
      off: { background: 'transparent', color: colors.textSecondary },
    }
  }
  if (appearance === 'track') {
    const phone = fullWidth
    return {
      track: {
        p: '4px',
        gap: phone ? 0 : '4px',
        borderRadius: `${radius.control}px`,
        backgroundColor: phone ? colors.segmentTrack : colors.backgroundSunken,
      },
      seg: { fontSize: phone ? 12.5 : FONT[size], px: 14, radius: segRadius },
      on: { background: colors.white, color: colors.textPrimary, shadow: phone ? shadows.thumbPhone : shadows.thumb },
      off: { background: 'transparent', color: colors.textSecondary },
    }
  }
  if (trackless) {
    return {
      track: { gap: '6px' },
      seg: { fontSize: size === 34 ? 12.5 : 12, px: 12, radius: segRadius },
      on: { background: colors.textPrimary, color: colors.white },
      off: { background: colors.background, color: colors.textPrimary },
    }
  }
  return {
    track: {
      p: '3px',
      borderRadius: `${radius.lg}px`,
      backgroundColor: colors.white,
      border: `1px solid ${colors.divider}`,
    },
    seg: { fontSize: FONT[size], px: PAD[size], radius: segRadius },
    on: { background: colors.textPrimary, color: colors.white },
    off: { background: 'transparent', color: colors.textPrimary },
  }
}

function accessibleName(tab: SegmentedTab, showCount: boolean): string | undefined {
  return showCount ? `${tab.label}, ${tab.count}` : undefined
}

/**
 * A compact segmented control that switches a view: two to five segments on a track.
 * `mode="switch"` (default) is a radio group; `mode="tabs"` is a tablist whose tabs control panels.
 */
export function SegmentedTabs({
  tabs,
  value,
  onChange,
  label,
  appearance = 'ink',
  size = 30,
  fullWidth = false,
  countOnSelectedOnly = false,
  mode = 'switch',
  panelId = (v) => `${v}-panel`,
  trackless = false,
}: SegmentedTabsProps) {
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const trackRef = useRef<HTMLDivElement>(null)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)', { noSsr: true })
  const [thumb, setThumb] = useState<{ left: number; top: number; width: number; height: number } | null>(null)
  const l = look({ appearance, size, fullWidth, trackless })
  const isTabs = mode === 'tabs'
  // A sliding thumb is drawn behind the segments on the bordered tracks; trackless segments carry their own fill.
  const slides = !trackless
  const enabled = tabs.map((t, i) => (t.disabled ? -1 : i)).filter((i) => i >= 0)
  const selected = tabs.findIndex((t) => t.value === value)
  const stop = selected >= 0 && !tabs[selected].disabled ? selected : enabled[0]

  useLayoutEffect(() => {
    if (!slides) return
    const el = refs.current[selected]
    if (!el || !el.offsetWidth) {
      setThumb(null)
      return
    }
    setThumb({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight })
  }, [selected, slides, tabs.length, size, fullWidth])

  useLayoutEffect(() => {
    if (!slides || typeof ResizeObserver === 'undefined' || !trackRef.current) return undefined
    const ro = new ResizeObserver(() => {
      const el = refs.current[selected]
      if (el?.offsetWidth) setThumb({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight })
    })
    ro.observe(trackRef.current)
    return () => ro.disconnect()
  }, [selected, slides])

  const onKey = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const at = enabled.indexOf(index)
    if (at < 0 || !enabled.length) return
    let target = -1
    const next = isTabs ? ['ArrowRight'] : ['ArrowRight', 'ArrowDown']
    const prev = isTabs ? ['ArrowLeft'] : ['ArrowLeft', 'ArrowUp']
    if (next.includes(e.key)) target = enabled[(at + 1) % enabled.length]
    else if (prev.includes(e.key)) target = enabled[(at - 1 + enabled.length) % enabled.length]
    else if (e.key === 'Home') [target] = enabled
    else if (e.key === 'End') target = enabled[enabled.length - 1]
    if (target < 0) return
    e.preventDefault()
    refs.current[target]?.focus()
    if (tabs[target].value !== value) onChange(tabs[target].value)
  }

  const transition = reduced ? 'none' : `transform ${motion.durations.fast} ${motion.easings.standard}, width ${motion.durations.fast} ${motion.easings.standard}`
  const thumbShown = slides && thumb !== null

  return (
    <Box
      ref={trackRef}
      role={isTabs ? 'tablist' : 'radiogroup'}
      aria-label={label}
      data-testid="segmented-tabs"
      data-reduced-motion={reduced ? 'true' : undefined}
      sx={{
        position: 'relative',
        display: fullWidth ? 'flex' : 'inline-flex',
        alignItems: 'center',
        boxSizing: 'border-box',
        ...l.track,
      }}
    >
      {thumbShown && (
        <Box
          aria-hidden
          data-testid="segmented-tabs-thumb"
          sx={{
            position: 'absolute',
            left: 0,
            top: thumb.top,
            width: thumb.width,
            height: thumb.height,
            transform: `translateX(${thumb.left}px)`,
            borderRadius: `${l.seg.radius}px`,
            backgroundColor: l.on.background,
            boxShadow: l.on.shadow ?? 'none',
            transition,
            pointerEvents: 'none',
          }}
        />
      )}
      {tabs.map((t, i) => {
        const on = i === selected
        const hasCount = t.count !== undefined && (!countOnSelectedOnly || on)
        const disabled = Boolean(t.disabled)
        let color = on ? l.on.color : l.off.color
        if (disabled) color = colors.textTertiary
        let background = on ? l.on.background : l.off.background
        if (on && thumbShown) background = 'transparent'
        return (
          <Box
            key={t.value}
            component="button"
            type="button"
            id={isTabs ? `${panelId(t.value)}-tab` : undefined}
            ref={(el: HTMLButtonElement | null) => {
              refs.current[i] = el
            }}
            role={isTabs ? 'tab' : 'radio'}
            aria-selected={isTabs ? on : undefined}
            aria-checked={isTabs ? undefined : on}
            aria-controls={isTabs ? panelId(t.value) : undefined}
            aria-label={accessibleName(t, hasCount)}
            disabled={disabled}
            tabIndex={i === stop ? 0 : -1}
            onClick={() => {
              if (!on) onChange(t.value)
            }}
            onKeyDown={(e: React.KeyboardEvent<HTMLButtonElement>) => onKey(e, i)}
            sx={{
              zIndex: 1,
              flex: fullWidth ? '1 1 0' : 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '7px',
              height: l.seg.height ?? size,
              m: 0,
              px: fullWidth ? 0 : `${l.seg.px}px`,
              boxSizing: 'border-box',
              border: 0,
              borderRadius: `${l.seg.radius}px`,
              backgroundColor: background,
              boxShadow: on && !thumbShown && l.on.shadow ? l.on.shadow : 'none',
              color,
              fontFamily: l.seg.font ?? body,
              fontSize: l.seg.fontSize,
              fontWeight: 700,
              lineHeight: 1,
              whiteSpace: 'nowrap',
              cursor: disabled ? 'default' : 'pointer',
              transition: reduced ? 'none' : `color ${motion.durations.fast} ${motion.easings.standard}`,
              ...hitArea48,
              ...focusRing,
            }}
          >
            {t.icon && <MaterialSymbol name={t.icon} size={17} />}
            <span>
              {t.label}
              {hasCount && (
                <Box
                  component="span"
                  aria-hidden
                  data-testid="segmented-tabs-count"
                  sx={{ ml: '4px', ...(countOnSelectedOnly ? { color: colors.warningText } : { opacity: 0.7 }) }}
                >
                  {t.count}
                </Box>
              )}
            </span>
          </Box>
        )
      })}
    </Box>
  )
}

export default SegmentedTabs
