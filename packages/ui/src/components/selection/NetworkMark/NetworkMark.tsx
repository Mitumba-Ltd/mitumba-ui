import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { NetworkMarkProps } from './NetworkMark.types'
import { networkMarkText, networkMarkTone } from './networkMarkText'

const { fontFamilies, fontWeights } = tokens.typography

/*
 * Values from the chosen design (onboarding round 3, the payout mark) as plain dimensions where no token has them: a 44 px tile with
 * radius 13 and its text 10.5 px / 800 / 1 in the heading family. Other sizes scale the radius and the text with the side.
 */
const BASE = 44

/**
 * A small tile that marks a payment or payout network from data: the text comes from the label and the tone from the brand id,
 * so an app draws any market's networks without naming one. Decorative (the label is read beside it), so it is hidden from
 * assistive technology.
 */
export function NetworkMark({ label, mark, size = BASE }: NetworkMarkProps) {
  const tone = networkMarkTone(mark ?? label)
  const scale = size / BASE
  return (
    <Box
      component="span"
      aria-hidden
      sx={{
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: `${13 * scale}px`,
        boxSizing: 'border-box',
        bgcolor: tone.background,
        color: tone.foreground,
        fontFamily: fontFamilies.heading,
        fontSize: 10.5 * scale,
        fontWeight: fontWeights.extrabold,
        lineHeight: 1,
        letterSpacing: '-0.01em',
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      {networkMarkText(label)}
    </Box>
  )
}
