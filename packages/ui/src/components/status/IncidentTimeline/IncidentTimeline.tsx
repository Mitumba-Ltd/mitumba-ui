import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { useStatusPalette } from '../palette'
import type { IncidentTimelineProps } from './IncidentTimeline.types'

const { spacing, typography } = tokens

/**
 * IncidentTimeline: the timestamped updates of an incident, newest first, each with a status word, a time and a short text.
 * An ordered list with a dot marker and no connector line. The dot is decorative; the status word carries the meaning.
 */
export function IncidentTimeline({ updates, formatTime, label }: IncidentTimelineProps) {
  const p = useStatusPalette()
  const sorted = [...updates].sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
  return (
    <Box
      component="ol"
      aria-label={label}
      sx={{ listStyle: 'none', p: 0, m: 0, mt: `${spacing.base}px`, borderTop: `1px solid ${p.divider}`, fontFamily: typography.fontFamilies.body, color: p.text }}
    >
      {sorted.map((u) => (
        <Box component="li" key={`${u.at}-${u.status}`} sx={{ display: 'flex', gap: `${spacing.base}px`, pt: `${spacing.base}px` }}>
          <Box aria-hidden sx={{ flex: 'none', width: 10, height: 10, mt: '7px', borderRadius: '5px', bgcolor: p.textSecondary }} />
          <Box sx={{ minWidth: 0, overflowWrap: 'anywhere' }}>
            <Box component="b" sx={{ fontFamily: typography.fontFamilies.heading, fontWeight: 800 }}>{u.status}</Box>
            <Box component="time" dateTime={u.at} sx={{ ml: `${spacing.xs}px`, fontSize: typography.fontSizes.smPlus, lineHeight: 1.4, color: p.textSecondary }}>{formatTime(u.at)}</Box>
            <Box component="p" sx={{ m: 0, mt: `${spacing.xxs}px`, fontSize: typography.fontSizes.basePlus, lineHeight: 1.5 }}>{u.body}</Box>
          </Box>
        </Box>
      ))}
    </Box>
  )
}

export default IncidentTimeline
