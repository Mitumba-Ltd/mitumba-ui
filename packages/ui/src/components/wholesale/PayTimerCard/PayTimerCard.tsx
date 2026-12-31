import React, { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { PayTimerCardProps } from './PayTimerCard.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const URGENT_MS = 10 * 60 * 1000
const pad = (n: number) => String(n).padStart(2, '0')
const clock = (ms: number) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${pad(Math.floor(s / 60))}:${pad(s % 60)}` }

/**
 * The pay page of a bale checkout: a countdown to the payment deadline above the invoice and the pay action. Under ten minutes the timer turns urgent.
 * The countdown is announced only at 10, 5 and 1 minutes, not every second; `onExpire` is called once.
 */
export function PayTimerCard({ expiresAt, now = Date.now, invoice, action, onExpire, expired, expiredContent, labels, look = 'clock', hint }: PayTimerCardProps) {
  const end = new Date(expiresAt).getTime()
  const [left, setLeft] = useState(() => end - now())
  const [announce, setAnnounce] = useState('')
  const fired = useRef(false)
  const said = useRef<Set<number>>(new Set())
  useEffect(() => {
    const tick = () => {
      const remaining = end - now()
      setLeft(remaining)
      if (remaining <= 0 && !fired.current) { fired.current = true; onExpire() }
      ;[10, 5, 1].forEach((m) => { if (remaining > 0 && remaining <= m * 60000 && !said.current.has(m)) { said.current.add(m); setAnnounce(labels.announce(m)) } })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [end, now, onExpire, labels])
  const over = expired || left <= 0
  const urgent = !over && left <= URGENT_MS
  if (over) {
    return (
      <Box role="status" data-state="expired" sx={{ display: 'grid', gap: `${spacing.base}px`, p: `${spacing.xl}px`, borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.errorLight, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
        <Box component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl }}>{labels.expired}</Box>
        {expiredContent}
      </Box>
    )
  }
  if (look === 'marketplace') {
    const minutes = Math.max(1, Math.ceil(left / 60000))
    const ringColour = urgent ? colors.error : colors.warning
    return (
      <Box component="section" data-state={urgent ? 'urgent' : 'open'} sx={{ display: 'grid', gap: '16px', fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '16px', p: '20px', borderRadius: `${radius.xl}px`, border: `1.5px solid ${ringColour}`, bgcolor: colors.surface }}>
          <Box aria-hidden sx={{ flex: 'none', width: 72, height: 72, boxSizing: 'border-box', display: 'grid', placeItems: 'center', borderRadius: '50%', border: `8px solid ${ringColour}`, fontFamily: heading, fontWeight: 800, fontSize: 22 }}>{minutes}</Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box component="time" dateTime={expiresAt} data-testid="pay-countdown" sx={{ display: 'block', fontFamily: heading, fontWeight: 800, fontSize: 20 }}>{labels.title ? labels.title(minutes) : clock(left)}</Box>
            {hint ? <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{hint}</Box> : null}
          </Box>
        </Box>
        <Box role="status" aria-live="polite" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{announce}</Box>
        <Box sx={{ display: 'grid', gap: '16px', p: '20px', borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface }}>
          <Box>{invoice}</Box>
          <Box>{action}</Box>
        </Box>
      </Box>
    )
  }
  return (
    <Box component="section" data-state={urgent ? 'urgent' : 'open'} sx={{ display: 'grid', gap: `${spacing.lg}px`, p: `${spacing.xl}px`, borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.base}px ${spacing.lg}px`, borderRadius: `${radius.lg}px`, bgcolor: urgent ? colors.errorLight : colors.warningLight, color: urgent ? colors.errorDark : colors.warningDark }}>
        <MaterialSymbol name="timer" size={26} />
        <Box sx={{ flex: 1 }}>
          <Box sx={{ fontSize: typography.fontSizes.base }}>{labels.remaining}</Box>
          <Box component="time" dateTime={expiresAt} data-testid="pay-countdown" sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xxxl, fontVariantNumeric: 'tabular-nums' }}>{clock(left)}</Box>
        </Box>
      </Box>
      <Box role="status" aria-live="polite" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{announce}</Box>
      <Box>{invoice}</Box>
      <Box>{action}</Box>
    </Box>
  )
}
