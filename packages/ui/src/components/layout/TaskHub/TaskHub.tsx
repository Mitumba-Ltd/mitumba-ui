import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { alpha } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton/MitumbaPrimaryButton'
import type { TaskHubChipTone, TaskHubProps } from './TaskHub.types'

const { colors, spacing, radius } = tokens
const { heading, body } = tokens.typography.fontFamilies
const { textStyles, fontWeights } = tokens.typography

/*
 * Sizes taken from the chosen design (round2 "C Hub", phone) as plain dimensions, because no token has them:
 * the band title is 19 px (`title` is 20), the ring numeral is 16 px (`titleSm` is 17), the row title is
 * 15 px at weight 700 and line height 1.2 (`bodyLg` is weight 500, line height 1.5), and the summary
 * line height is 1.3 (`caption` is 1.4).
 */
const BAND_TITLE = 19
const RING_NUMERAL = 16
const ROW_TITLE_LINE = 1.2
const SUMMARY_LINE = 1.3
const RING_SIZE = 58
const RING_STROKE = 6

const CHIP_COLORS: Record<TaskHubChipTone, { bg: string; fg: string }> = {
  error: { bg: colors.errorLight, fg: colors.errorDark },
  warning: { bg: colors.warningLight, fg: colors.warningText },
  success: { bg: colors.successLight, fg: colors.successDark },
  neutral: { bg: colors.background, fg: colors.textSecondary },
}

const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  p: 0,
  m: '-1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
} as const

/** The progress ring: a track, an arc drawn from the top, and "n/total" in the middle. */
function Ring({ done, total }: { done: number; total: number }) {
  const r = RING_SIZE / 2 - 5
  const len = 2 * Math.PI * r
  const arc = total > 0 ? (len * done) / total : 0
  return (
    <Box component="span" role="img" aria-label={`${done} of ${total} done`} sx={{ position: 'relative', display: 'inline-flex', flex: 'none', width: RING_SIZE, height: RING_SIZE }}>
      <svg width={RING_SIZE} height={RING_SIZE} aria-hidden style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={r} fill="none" stroke={alpha(colors.white, 0.25)} strokeWidth={RING_STROKE} />
        <circle
          data-testid="task-hub-arc"
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={r}
          fill="none"
          stroke={colors.white}
          strokeWidth={RING_STROKE}
          strokeLinecap="round"
          strokeDasharray={`${arc} ${len}`}
        />
      </svg>
      <Box
        component="span"
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: textStyles.titleSm.fontFamily,
          fontSize: RING_NUMERAL,
          fontWeight: fontWeights.extrabold,
          lineHeight: 1,
          color: colors.white,
        }}
      >
        {done}/{total}
      </Box>
    </Box>
  )
}

/**
 * The hub for opening a shop on a phone: a green band with a progress ring and the tasks below it, in any
 * order. Each row calls `onOpenTask`; the app shows the task's form in a sheet. The main action stays
 * disabled until every task is done.
 */
export function TaskHub({ title, description, tasks, onOpenTask, action, disabledReason = 'Finish all tasks' }: TaskHubProps) {
  const reasonId = useId()
  const done = tasks.filter((t) => t.status === 'done').length
  const total = tasks.length
  return (
    <Box sx={{ borderRadius: `${radius.cardLg}px`, border: `1px solid ${colors.divider}`, overflow: 'hidden', bgcolor: colors.surface }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.basePlus}px`, p: `${spacing.lgPlus}px`, bgcolor: colors.greenDark, color: colors.white }}>
        <Ring done={done} total={total} />
        <Box sx={{ display: 'grid', gap: '4px', minWidth: 0 }}>
          <Box component="h2" sx={{ m: 0, fontFamily: heading, fontSize: BAND_TITLE, fontWeight: fontWeights.extrabold, lineHeight: textStyles.title.lineHeight }}>
            {title}
          </Box>
          <Box component="p" sx={{ m: 0, fontFamily: body, fontSize: textStyles.bodySm.fontSize, fontWeight: textStyles.bodySm.fontWeight, lineHeight: 1.35, color: alpha(colors.white, 0.9) }}>
            {description}
            <Box component="span" sx={visuallyHidden}>{` ${done} of ${total} done.`}</Box>
          </Box>
        </Box>
      </Box>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {tasks.map((task) => {
          const isDone = task.status === 'done'
          return (
            <Box component="li" key={task.id} sx={{ borderTop: `1px solid ${colors.divider}` }}>
              <Box
                component="button"
                type="button"
                data-task-id={task.id}
                aria-label={`${task.title}, ${task.chip ? `${task.chip.label}, ` : ''}${task.summary}`}
                onClick={() => onOpenTask(task.id)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: `${spacing.base}px`,
                  width: '100%',
                  minHeight: 48,
                  p: `${spacing.basePlus}px ${spacing.lg}px`,
                  m: 0,
                  border: 0,
                  bgcolor: 'transparent',
                  color: colors.textPrimary,
                  textAlign: 'left',
                  cursor: 'pointer',
                  font: 'inherit',
                  // Drawn inside the row: the frame clips an outline that sits outside it.
                  '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: -4 },
                }}
              >
                <Box
                  component="span"
                  data-testid={isDone ? 'task-done-icon' : 'task-icon'}
                  sx={{
                    flex: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 40,
                    height: 40,
                    borderRadius: `${radius.lg}px`,
                    bgcolor: isDone ? colors.greenLight : colors.background,
                    color: isDone ? colors.greenDark : colors.textPrimary,
                  }}
                >
                  {isDone ? <MaterialSymbol name="check" size={22} /> : <MaterialSymbol name={task.icon} size={21} />}
                </Box>
                <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '3px' }}>
                  <Box component="span" sx={{ fontFamily: body, fontSize: textStyles.bodyLg.fontSize, fontWeight: fontWeights.bold, lineHeight: ROW_TITLE_LINE, color: colors.textPrimary }}>
                    {task.title}
                  </Box>
                  <Box
                    component="span"
                    sx={{
                      fontFamily: body,
                      fontSize: textStyles.caption.fontSize,
                      fontWeight: textStyles.caption.fontWeight,
                      lineHeight: SUMMARY_LINE,
                      color: colors.textSecondary,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {task.summary}
                  </Box>
                </Box>
                {task.chip && (
                  <Box
                    component="span"
                    data-testid="task-chip"
                    data-tone={task.chip.tone ?? 'error'}
                    sx={{
                      flex: 'none',
                      px: '8px',
                      py: '2px',
                      borderRadius: `${radius.full}px`,
                      bgcolor: CHIP_COLORS[task.chip.tone ?? 'error'].bg,
                      color: CHIP_COLORS[task.chip.tone ?? 'error'].fg,
                      fontFamily: body,
                      fontSize: textStyles.caption.fontSize,
                      fontWeight: fontWeights.bold,
                      lineHeight: 1.3,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {task.chip.label}
                  </Box>
                )}
                <Box component="span" sx={{ flex: 'none', display: 'inline-flex', color: colors.textSecondary }}>
                  <MaterialSymbol name="chevron_right" size={24} />
                </Box>
              </Box>
            </Box>
          )
        })}
      </Box>
      <Box sx={{ p: `${spacing.basePlus}px ${spacing.lg}px`, borderTop: `1px solid ${colors.divider}` }}>
        <MitumbaPrimaryButton
          variant="greenDark"
          height={48}
          fullWidth
          label={action.label}
          icon={action.icon ? <MaterialSymbol name={action.icon} size={20} /> : undefined}
          disabled={action.disabled}
          aria-describedby={action.disabled ? reasonId : undefined}
          onClick={action.onClick}
        />
        {action.disabled && <Box component="span" id={reasonId} sx={visuallyHidden}>{disabledReason}</Box>}
      </Box>
    </Box>
  )
}

export default TaskHub
