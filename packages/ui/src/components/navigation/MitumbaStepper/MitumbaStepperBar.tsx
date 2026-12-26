import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { MitumbaStepperProps } from './MitumbaStepper.types'

const { colors, spacing, radius, typography } = tokens
const { fontFamilies } = typography

/*
 * Values from the chosen designs as plain dimensions: the compact circle is 26 px with 12 px / 800 numbers, its
 * connector 36 x 2 px and its label 13.5 px; the mini icons are 16 px, its connector 28 x 2 px, its label 12 px / 700
 * at line height 1 and the gap inside a step 6 px. Later steps use `textSecondary`, not the design's `textTertiary`
 * (2.8:1 on white is below AA).
 */

const visuallyHidden = { position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 } as const

type BarProps = Pick<MitumbaStepperProps, 'activeStep' | 'steps' | 'sx' | 'onStepClick' | 'label' | 'statusLabels' | 'goBackLabel'> & { look: 'compact' | 'mini' }

/** The compact and mini looks of the stepper: labels beside small circles or icons, joined by short connectors. */
export function MitumbaStepperBar({ look, activeStep, steps, sx, onStepClick, label = 'Steps', statusLabels, goBackLabel }: BarProps) {
  const words = { done: 'done', current: 'current step', todo: 'to do', ...statusLabels }
  const mini = look === 'mini'
  const last = steps.length - 1

  const mark = (index: number) => {
    const done = index < activeStep
    const current = index === activeStep && !mini
    if (mini) {
      return (
        <Box component="span" aria-hidden sx={{ display: 'inline-flex', color: done ? colors.greenDark : colors.textSecondary }}>
          <MaterialSymbol name={done ? 'check_circle' : 'radio_button_unchecked'} size={16} filled={done} />
        </Box>
      )
    }
    let look2: Record<string, unknown> = { bgcolor: colors.white, boxShadow: `inset 0 0 0 2px ${colors.border}`, color: colors.textSecondary }
    if (done) look2 = { bgcolor: colors.green, color: colors.white }
    else if (current) look2 = { bgcolor: colors.greenDark, color: colors.white }
    return (
      <Box
        component="span"
        aria-hidden
        sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 26, height: 26, borderRadius: `${radius.full}px`, fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 800, ...look2 }}
      >
        {done ? <MaterialSymbol name="check" size={16} /> : index + 1}
      </Box>
    )
  }

  return (
    <Box
      component="ol"
      aria-label={label}
      sx={[{ listStyle: 'none', m: 0, p: 0, display: 'flex', alignItems: 'center', gap: `${spacing.md}px` }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      {steps.map((step, index) => {
        const done = index < activeStep
        const current = index === activeStep
        let status = words.todo
        if (done) status = words.done
        else if (current) status = words.current
        const clickable = done && onStepClick != null
        const textSx = mini
          ? { fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 700, lineHeight: 1, color: done ? colors.greenDark : colors.textSecondary }
          : {
              fontFamily: fontFamilies.body,
              fontSize: 13.5,
              fontWeight: current ? 800 : 600,
              color: index <= activeStep ? colors.textPrimary : colors.textSecondary,
            }
        const inner = (
          <>
            {mark(index)}
            <Box component="span" sx={textSx}>{step.label}</Box>
            <Box component="span" sx={visuallyHidden}>{`, ${status}`}</Box>
          </>
        )
        const connectorOn = mini ? index + 1 < activeStep : done
        return (
          <Box
            key={step.label}
            component="li"
            aria-current={current ? 'step' : undefined}
            sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, m: 0, p: 0 }}
          >
            {clickable ? (
              <Box
                component="button"
                type="button"
                aria-label={goBackLabel ? goBackLabel(step.label) : `Go back to ${step.label}`}
                onClick={() => onStepClick?.(index)}
                sx={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: mini ? `${spacing.sm}px` : `${spacing.md}px`,
                  m: 0,
                  p: 0,
                  border: 0,
                  bgcolor: 'transparent',
                  cursor: 'pointer',
                  borderRadius: `${radius.xs}px`,
                  // The step is a button with a 48 px hit area.
                  '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' },
                  '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
                }}
              >
                {inner}
              </Box>
            ) : (
              <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: mini ? `${spacing.sm}px` : `${spacing.md}px` }}>
                {inner}
              </Box>
            )}
            {index < last && (
              <Box
                component="span"
                aria-hidden
                sx={{ flex: 'none', width: mini ? 28 : 36, height: 2, bgcolor: connectorOn ? colors.green : colors.divider }}
              />
            )}
          </Box>
        )
      })}
    </Box>
  )
}

export default MitumbaStepperBar
