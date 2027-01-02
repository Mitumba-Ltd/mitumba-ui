import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ActionBarProps } from './ActionBar.types'

const { colors, shadows, zIndex, breakpoints, motion } = tokens
const { body } = tokens.typography.textStyles

/** The CSS variable that holds the bar's height, set on the document while it is open. */
export const ACTION_BAR_HEIGHT_VAR = '--action-bar-height'

const visuallyHidden = { position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 } as const

/**
 * A bar fixed to the bottom of a page or a sheet that holds its actions: a light bar with a secondary action at the start and
 * the primary at the end, or a dark bar that shows while a form has unsaved changes. It never saves by itself: the buttons are the caller's.
 */
export function ActionBar({
  tone = 'light',
  layout,
  start,
  end,
  message,
  messageIcon = 'edit_note',
  flex = [1, 1.4],
  position = 'fixed',
  open = true,
  label,
}: ActionBarProps) {
  const wide = useMediaQuery(`(min-width:${breakpoints.md}px)`, { defaultMatches: true })
  const resolved = layout ?? (wide ? 'laptop' : 'phone')
  const phone = resolved === 'phone'
  const dark = tone === 'dark'
  const barRef = useRef<HTMLDivElement>(null)
  const messageRef = useRef<HTMLSpanElement>(null)
  const [announced, setAnnounced] = useState('')
  const [lift, setLift] = useState(0)

  // Publish the bar's height so the page can leave room under its content.
  useLayoutEffect(() => {
    const el = barRef.current
    const root = document.documentElement
    if (!el || !open) {
      root.style.removeProperty(ACTION_BAR_HEIGHT_VAR)
      return undefined
    }
    const measure = () => root.style.setProperty(ACTION_BAR_HEIGHT_VAR, `${Math.round(el.getBoundingClientRect().height)}px`)
    measure()
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(measure)
    observer?.observe(el)
    return () => {
      observer?.disconnect()
      root.style.removeProperty(ACTION_BAR_HEIGHT_VAR)
    }
  }, [open, resolved, tone])

  // Announce the dark bar's summary once, when it opens, and not on every change of the text.
  useEffect(() => {
    if (dark && open) setAnnounced(messageRef.current?.textContent ?? '')
    else setAnnounced('')
  }, [dark, open])

  // Stay above the on-screen keyboard.
  useEffect(() => {
    const vv = typeof window === 'undefined' ? undefined : window.visualViewport
    if (!vv || position !== 'fixed') return undefined
    const update = () => setLift(Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)))
    update()
    vv.addEventListener('resize', update)
    vv.addEventListener('scroll', update)
    return () => {
      vv.removeEventListener('resize', update)
      vv.removeEventListener('scroll', update)
    }
  }, [position])

  const name = label ?? (dark ? 'Unsaved changes' : 'Page actions')
  let padding = '0 32px'
  if (phone) padding = dark ? '12px 14px calc(12px + env(safe-area-inset-bottom, 0px))' : '12px 14px calc(14px + env(safe-area-inset-bottom, 0px))'
  else if (dark) padding = '12px 32px'

  const share = (n: number) => ({ flex: `${n} 1 0`, minWidth: 0, display: 'flex', '& > *': { flex: 1, minWidth: 0 } })
  let content: React.ReactNode
  if (dark) {
    content = (
      <>
        <Box sx={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: '10px', ...body, fontSize: 13.5, fontWeight: 600, lineHeight: 1.35 }}>
          <MaterialSymbol name={messageIcon} size={20} />
          <Box component="span" ref={messageRef}>{message}</Box>
        </Box>
        <Box sx={{ flex: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>{start}{end}</Box>
      </>
    )
  } else if (phone) {
    content = (
      <>
        {start && <Box sx={share(end ? flex[0] : 1)}>{start}</Box>}
        {end && <Box sx={share(start ? flex[1] : 1)}>{end}</Box>}
      </>
    )
  } else if (message) {
    content = (
      <>
        <Box sx={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: '10px', ...body, fontSize: 14, fontWeight: 600, lineHeight: 1.35 }}>
          <Box component="span" sx={{ display: 'inline-flex', color: colors.warningText }}><MaterialSymbol name={messageIcon} size={20} /></Box>
          <Box component="span" ref={messageRef}>{message}</Box>
        </Box>
        <Box sx={{ flex: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>{start}{end}</Box>
      </>
    )
  } else {
    content = (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px' }}>{start}</Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', ml: 'auto' }}>{end}</Box>
      </>
    )
  }

  return (
    <>
      <Box
        ref={barRef}
        role="region"
        aria-label={name}
        aria-hidden={open ? undefined : true}
        data-testid="action-bar"
        data-tone={tone}
        data-layout={resolved}
        sx={{
          position,
          left: 0,
          right: 0,
          bottom: position === 'fixed' ? lift : 0,
          zIndex: zIndex.sticky,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          height: !phone && !dark ? 76 : undefined,
          padding,
          backgroundColor: dark ? colors.textPrimary : colors.white,
          color: dark ? colors.white : colors.textPrimary,
          borderTop: dark ? 'none' : `1px solid ${colors.divider}`,
          boxShadow: phone && !dark ? shadows.actionBar : 'none',
          transform: open ? 'translateY(0)' : 'translateY(100%)',
          visibility: open ? 'visible' : 'hidden',
          transition: `transform ${motion.durations.normal} ${motion.easings.standard}, visibility 0s linear ${open ? '0ms' : motion.durations.normal}`,
          '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
          ...(dark ? { '& a:focus-visible, & button:focus-visible': { outline: `2px solid ${colors.white}`, outlineOffset: 2 } } : {}),
        }}
      >
        {content}
      </Box>
      <Box role="status" aria-live="polite" sx={visuallyHidden}>{announced}</Box>
    </>
  )
}

export default ActionBar
