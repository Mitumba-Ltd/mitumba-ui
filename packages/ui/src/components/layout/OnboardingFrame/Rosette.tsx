import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'

const { colors } = tokens

function hypotrochoid(R: number, r: number, d: number, turns: number, steps = 900): string {
  const points: string[] = []
  for (let i = 0; i <= steps; i += 1) {
    const t = (i / steps) * Math.PI * 2 * turns
    const x = (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t)
    const y = (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t)
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return `M${points.join('L')}Z`
}

function rose(k: number, a: number, steps = 720): string {
  const points: string[] = []
  for (let i = 0; i <= steps; i += 1) {
    const t = (i / steps) * Math.PI * 2
    const r = a * Math.cos(k * t)
    points.push(`${(r * Math.cos(t)).toFixed(1)},${(r * Math.sin(t)).toFixed(1)}`)
  }
  return `M${points.join('L')}Z`
}

const circle = (r: number) => `M${r},0A${r},${r} 0 1,0 ${-r},0A${r},${r} 0 1,0 ${r},0`

/** The curves, in drawing order: path, stroke colour, stroke opacity. */
const CURVES: ReadonlyArray<readonly [string, string, number]> = [
  [hypotrochoid(300, 110, 190, 11), colors.green, 0.16],
  [hypotrochoid(240, 90, 150, 9), colors.earth, 0.13],
  [rose(6, 330), colors.green, 0.1],
  [circle(420), colors.green, 0.08],
  [circle(260), colors.green, 0.08],
  [circle(160), colors.green, 0.08],
]

export interface RosetteProps {
  /** Width and height in px. */
  size: number
  /** Centre, as CSS left and top values. */
  cx?: string
  cy?: string
  /** Draw every curve white at 55% opacity, for the green band. */
  white?: boolean
}

/** A decorative figure of hypotrochoids, a rose curve and rings. Not announced, not clickable. */
export function Rosette({ size, cx = '50%', cy = '50%', white = false }: RosetteProps) {
  return (
    <Box
      component="svg"
      viewBox="-600 -600 1200 1200"
      aria-hidden
      focusable="false"
      data-testid="rosette"
      sx={{
        position: 'absolute',
        left: cx,
        top: cy,
        width: size,
        height: size,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        opacity: white ? 0.55 : 1,
      }}
    >
      {CURVES.map(([d, stroke, opacity]) => (
        <path key={d.slice(0, 40) + stroke + opacity} d={d} fill="none" stroke={white ? colors.white : stroke} strokeOpacity={opacity} strokeWidth={2.2} />
      ))}
    </Box>
  )
}

export default Rosette
