import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { JourneyStatus, JourneyStep, JourneyTimelineProps } from './JourneyTimeline.types'

const { colors, spacing, radius, typography } = tokens
const { fontFamilies } = typography

const DEFAULT_STATUS_LABELS: Record<JourneyStatus, string> = { done: 'done', current: 'current step', todo: 'to do' }

const visuallyHidden = { position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 } as const

/*
 * Values from the chosen designs as plain dimensions, because no token matches them: the connector is 2 px
 * (the dot rings are 2 px too), the connector runs 6 px past the row, the `sm` and `plan` text sizes are
 * 13 px, 11.5 px, 12.5 px and 13.5 px at their own line heights, and the `plan` rows pad 6 px.
 * To-do labels are `textSecondary`, not the design's `textTertiary` (2.8:1 on white is below AA).
 */

interface DotSpec {
  size: number
  check: number
  more: number
  ring: number
  halo: number
}
const DOTS: Record<'md' | 'sm', DotSpec> = {
  md: { size: 28, check: 17, more: 18, ring: 2, halo: 5 },
  // The drawer draws finished steps only; its current and to-do dots keep the same proportions.
  sm: { size: 20, check: 13, more: 14, ring: 2, halo: 4 },
}

function Dot({ status, spec }: { status: JourneyStatus; spec: DotSpec }) {
  const base = {
    position: 'relative',
    zIndex: 1,
    flex: 'none',
    display: 'inline-flex',
    width: spec.size,
    height: spec.size,
    borderRadius: `${radius.full}px`,
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
  } as const
  if (status === 'done') {
    return (
      <Box component="span" aria-hidden sx={{ ...base, bgcolor: colors.green, color: colors.white }}>
        <MaterialSymbol name="check" size={spec.check} />
      </Box>
    )
  }
  if (status === 'current') {
    return (
      <Box component="span" aria-hidden sx={{ ...base, bgcolor: colors.greenDark, color: colors.white, boxShadow: `0 0 0 ${spec.halo}px ${colors.greenLight}` }}>
        <MaterialSymbol name="more_horiz" size={spec.more} />
      </Box>
    )
  }
  return (
    <Box component="span" aria-hidden sx={{ ...base, bgcolor: colors.white, boxShadow: `inset 0 0 0 ${spec.ring}px ${colors.border}` }}>
      <MaterialSymbol name="circle" size={8} color={colors.textTertiary} />
    </Box>
  )
}

/** A vertical list of steps joined by a line: finished steps ticked with their time, the current step marked and able to hold an open card, later steps waiting. */
export function JourneyTimeline({ steps, size = 'md', label, statusLabels, look = 'default' }: JourneyTimelineProps) {
  const words = { ...DEFAULT_STATUS_LABELS, ...statusLabels }
  const last = steps.length - 1

  const status = (step: JourneyStep) => (
    <Box component="span" sx={visuallyHidden}>{`, ${words[step.status]}`}</Box>
  )

  const renderPlan = (step: JourneyStep, index: number) => (
    <Box
      key={step.id}
      component="li"
      aria-current={step.status === 'current' ? 'step' : undefined}
      sx={{ display: 'flex', gap: `${spacing.base}px`, py: '6px', m: 0 }}
    >
      <Box component="span" sx={{ flex: 'none', width: 44, fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 700, lineHeight: 1.3, color: colors.textSecondary }}>
        {step.when}
      </Box>
      <Box component="span" aria-hidden sx={{ flex: 'none', width: 2, alignSelf: 'stretch', bgcolor: step.status !== 'todo' || index === 0 ? colors.green : colors.divider }} />
      <Box component="span" sx={{ display: 'grid', gap: `${spacing.xxs}px`, minWidth: 0 }}>
        <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 700, lineHeight: 1.25, color: colors.textPrimary }}>
          {step.label}
          {status(step)}
        </Box>
        {step.detail && (
          <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 500, lineHeight: 1.35, color: colors.textSecondary }}>
            {step.detail}
          </Box>
        )}
      </Box>
    </Box>
  )

  const renderDotted = (step: JourneyStep, index: number) => {
    const spec = DOTS[size === 'sm' ? 'sm' : 'md']
    const sm = size === 'sm'
    const done = step.status === 'done'
    const current = step.status === 'current'
    const hasContent = current && step.content != null
    const rowGap = sm ? spacing.base : spacing.lg
    let bottom: number = current ? spacing.lgPlus : spacing.lg
    if (sm) bottom = index < last ? spacing.base : 0
    const labelFont = sm ? { fontSize: 13, lineHeight: 1.25 } : { fontSize: 14, lineHeight: 1.3 }
    const todo = step.status === 'todo'
    const labelEl = (
      <Box component="span" sx={hasContent ? visuallyHidden : { fontFamily: fontFamilies.body, ...labelFont, fontWeight: todo ? 600 : 700, color: todo ? colors.textSecondary : colors.textPrimary }}>
        {step.label}
        {status(step)}
      </Box>
    )
    let body: React.ReactNode
    if (hasContent) {
      body = (
        <Box sx={{ flex: 1, minWidth: 0, mt: '-4px' }}>
          {labelEl}
          {step.content}
        </Box>
      )
    } else if (sm) {
      const line = step.detail ?? (done ? step.time : undefined)
      body = (
        <Box component="span" sx={{ display: 'grid', gap: '1px', minWidth: 0 }}>
          {labelEl}
          {line && (
            <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 11.5, fontWeight: 500, lineHeight: 1.3, color: colors.textSecondary }}>
              {line}
            </Box>
          )}
        </Box>
      )
    } else {
      body = (
        <Box sx={{ flex: 1, minWidth: 0, display: 'flex', justifyContent: 'space-between', gap: `${spacing.mdPlus}px`, pt: `${spacing.xs}px` }}>
          {labelEl}
          {done && step.time && (
            <Box component="span" sx={{ ...typography.textStyles.caption, color: colors.textSecondary, textAlign: 'right' }}>
              {step.time}
            </Box>
          )}
        </Box>
      )
    }

    return (
      <Box
        key={step.id}
        component="li"
        aria-current={current ? 'step' : undefined}
        sx={{ position: 'relative', display: 'flex', gap: `${rowGap}px`, m: 0, p: 0, pb: `${bottom}px` }}
      >
        {index < last && (
          <Box
            component="span"
            aria-hidden
            sx={{
              position: 'absolute',
              left: spec.size / 2 - 1,
              top: spec.size,
              bottom: sm ? 0 : -6,
              width: 2,
              bgcolor: done ? colors.green : colors.divider,
            }}
          />
        )}
        <Dot status={step.status} spec={spec} />
        {body}
      </Box>
    )
  }

  const renderMarketplace = (step: JourneyStep, index: number) => {
    const done = step.status === 'done'
    const current = step.status === 'current'
    const todo = step.status === 'todo'
    const open = current && step.content != null
    const showMeta = done || current
    let dotLook: Record<string, string> = { border: `2px solid ${colors.border}` }
    if (done) dotLook = { bgcolor: colors.greenDark, color: colors.white }
    if (current) dotLook = { bgcolor: colors.white, border: `3px solid ${colors.greenDark}` }
    let weight = 600
    if (done) weight = 700
    if (current) weight = 800
    return (
      <Box key={step.id} component="li" aria-current={current ? 'step' : undefined} sx={{ display: 'flex', gap: '14px', m: 0, p: 0 }}>
        <Box component="span" aria-hidden sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 'none' }}>
          <Box component="span" sx={{ width: 28, height: 28, flex: 'none', boxSizing: 'border-box', borderRadius: `${radius.full}px`, display: 'grid', placeItems: 'center', ...dotLook }}>
            {done ? <MaterialSymbol name="check" size={16} /> : null}
            {current ? <Box component="span" sx={{ width: 10, height: 10, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark }} /> : null}
          </Box>
          {index < last ? <Box component="span" sx={{ width: 2, flex: 1, minHeight: open ? 12 : 20, bgcolor: done ? colors.greenDark : colors.divider }} /> : null}
        </Box>
        <Box sx={{ flex: 1, minWidth: 0, pb: open ? '8px' : '14px' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'baseline' }}>
            <Box component="span" sx={{ fontFamily: fontFamilies.heading, fontWeight: weight, fontSize: current ? 17 : 15, color: todo ? colors.textSecondary : colors.textPrimary }}>
              {step.label}
              {status(step)}
            </Box>
            {showMeta && step.time ? <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 12, color: colors.textSecondary, whiteSpace: 'nowrap' }}>{step.time}</Box> : null}
          </Box>
          {showMeta && step.detail ? <Box component="span" sx={{ display: 'block', fontFamily: fontFamilies.body, fontSize: 13, color: colors.textSecondary }}>{step.detail}</Box> : null}
          {open ? <Box sx={{ mt: '8px' }}>{step.content}</Box> : null}
        </Box>
      </Box>
    )
  }

  if (look === 'marketplace') {
    return (
      <Box component="ol" aria-label={label} sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {steps.map((step, index) => renderMarketplace(step, index))}
      </Box>
    )
  }

  return (
    <Box component="ol" aria-label={label} sx={{ listStyle: 'none', m: 0, p: 0 }}>
      {steps.map((step, index) => (size === 'plan' ? renderPlan(step, index) : renderDotted(step, index)))}
    </Box>
  )
}

export default JourneyTimeline
