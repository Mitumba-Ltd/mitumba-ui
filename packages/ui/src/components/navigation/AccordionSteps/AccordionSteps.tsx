import React, { useEffect, useRef } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { focusRing, hitArea48 } from '../../../internal/LabelledField'
import type { AccordionStep, AccordionStepsProps } from './AccordionSteps.types'

const { colors, spacing, radius, typography } = tokens
const { fontFamilies, textStyles } = typography

/*
 * Values from the chosen design as plain dimensions: the rows are padded 11 px x `basePlus` (`base` is 12), the
 * title is 14.5 px at line height 1.2 (`textStyles.body` is at 1.45), the summary is 13 px at 1.3
 * (`textStyles.bodySm` is 13.5 px at 1.45), Edit is 14 px at 1.2, "N more done" is 13.5 px at weight 600 and
 * line height 1, the open part's number is Manrope 800 14 px and its title Manrope 800 19 px (`textStyles.title`
 * is 20 px, `textStyles.label` is Open Sans 700), and the to-do number is Manrope 800 12.5 px.
 */
const ROW_PAD_Y = 11
const rowBase = {
  display: 'flex',
  alignItems: 'center',
  gap: `${spacing.base}px`,
  py: `${ROW_PAD_Y}px`,
  px: `${spacing.basePlus}px`,
  borderRadius: `${radius.control}px`,
  boxSizing: 'border-box',
} as const
const hidden = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' } as const

/** A long form in numbered parts on one page: done parts fold to a summary, the open part shows its content, the rest wait. */
export function AccordionSteps({
  eyebrow,
  steps,
  children,
  collapseDoneAt = 3,
  moreDoneLabel,
  editLabel,
  addLabel,
  onEdit,
  headingLevel = 2,
  statusLabels,
  look = 'rows',
}: AccordionStepsProps) {
  const cards = look === 'cards'
  const labels = { done: 'Done', needsAttention: 'Needs attention', todo: 'To do', ...statusLabels }
  const headingRef = useRef<HTMLElement | null>(null)
  const openId = steps.find((s) => s.status === 'open')?.id
  const seenOpen = useRef<string | undefined>(openId)

  // Move focus to the open part's heading when a different part opens (not on first render).
  useEffect(() => {
    if (openId && seenOpen.current !== openId) headingRef.current?.focus()
    seenOpen.current = openId
  }, [openId])

  const done = steps.filter((s) => s.status === 'done')
  const fold = done.length >= collapseDoneAt && Boolean(moreDoneLabel)
  const lastDone = done[done.length - 1]
  const folded = fold ? done.filter((s) => s !== lastDone && !s.problem) : []
  const foldedIds = new Set(folded.map((s) => s.id))
  const level = `h${headingLevel}` as const

  const renderDone = (step: AccordionStep) => {
    const bad = Boolean(step.problem)
    const link = bad ? addLabel ?? editLabel : editLabel
    return (
      <Box key={step.id} component="li" sx={cards ? { ...rowBase, py: '14px', px: '20px', gap: '12px', borderRadius: `${radius.xl}px`, bgcolor: colors.surface, border: `1px solid ${colors.divider}` } : { ...rowBase, bgcolor: colors.background }}>
        <MaterialSymbol name={bad ? 'error' : 'check_circle'} size={cards ? 28 : 21} color={bad ? colors.errorDark : colors.greenDark} filled />
        <Box sx={{ flex: 1, minWidth: 0, display: 'grid', gap: `${spacing.xxs}px` }}>
          <Box component="span" sx={{ fontFamily: cards ? fontFamilies.heading : fontFamilies.body, fontSize: cards ? 17 : 14.5, fontWeight: cards ? 800 : 700, lineHeight: 1.2, color: colors.textPrimary }}>
            {step.title}
          </Box>
          <Box
            component="span"
            sx={{
              fontFamily: fontFamilies.body,
              fontSize: 13,
              fontWeight: 500,
              lineHeight: 1.3,
              color: bad ? colors.errorDark : colors.textSecondary,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            <Box component="span" sx={hidden}>{`${bad ? labels.needsAttention : labels.done}. `}</Box>
            {bad ? step.problem : step.summary}
          </Box>
        </Box>
        <Box
          component="button"
          type="button"
          aria-label={`${link} ${step.title}`}
          onClick={() => onEdit(step.id)}
          sx={{
            flex: 'none',
            p: 0,
            border: 'none',
            bgcolor: 'transparent',
            cursor: 'pointer',
            fontFamily: fontFamilies.body,
            fontSize: 14,
            fontWeight: textStyles.buttonSm.fontWeight,
            lineHeight: 1.2,
            color: colors.greenDark,
            textDecoration: cards ? 'none' : 'underline',
            textUnderlineOffset: '3px',
            textDecorationThickness: '1px',
            ...hitArea48,
            ...focusRing,
          }}
        >
          {link}
        </Box>
      </Box>
    )
  }

  return (
    <Box sx={{ display: 'grid', gap: `${spacing.base}px`, alignContent: 'start' }}>
      {eyebrow && (
        <Box component="span" sx={{ ...textStyles.eyebrow, color: colors.textSecondary }}>
          {eyebrow}
        </Box>
      )}
      <Box component="ol" sx={{ display: 'grid', gap: `${spacing.base}px`, alignContent: 'start', m: 0, p: 0, listStyle: 'none' }}>
        {steps.map((step, index) => {
          if (foldedIds.has(step.id)) return null
          const showMore = fold && step === lastDone && folded.length > 0
          const more = showMore && moreDoneLabel ? (
            <Box
              key={`${step.id}-more`}
              component="li"
              sx={{ fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 600, lineHeight: 1, color: colors.textSecondary }}
            >
              <Box component="span" sx={{ display: 'inline-block', verticalAlign: '-4px', mr: `${spacing.xs}px` }}>
                <MaterialSymbol name="check_circle" size={17} color={colors.greenDark} filled />
              </Box>
              {moreDoneLabel(folded.length)}
            </Box>
          ) : null
          if (step.status === 'done') {
            return (
              <React.Fragment key={step.id}>
                {more}
                {renderDone(step)}
              </React.Fragment>
            )
          }
          if (step.status === 'open') {
            return (
              <Box key={step.id} component="li" aria-current="step" sx={cards ? { display: 'grid', gap: `${spacing.basePlus}px`, p: '16px 20px 20px', borderRadius: `${radius.xl}px`, bgcolor: colors.surface, border: `2px solid ${colors.greenDark}` } : { display: 'grid', gap: `${spacing.basePlus}px` }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px` }}>
                  <Box
                    component="span"
                    aria-hidden
                    sx={{
                      flex: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 28,
                      height: 28,
                      borderRadius: `${radius.full}px`,
                      bgcolor: colors.greenDark,
                      color: colors.white,
                      fontFamily: fontFamilies.heading,
                      fontSize: 14,
                      fontWeight: 800,
                      lineHeight: 1,
                    }}
                  >
                    {index + 1}
                  </Box>
                  <Box
                    component={level}
                    ref={headingRef}
                    tabIndex={-1}
                    sx={{ m: 0, fontFamily: fontFamilies.heading, fontSize: cards ? 17 : 19, fontWeight: 800, lineHeight: 1.2, color: colors.textPrimary, outline: 'none' }}
                  >
                    {step.title}
                  </Box>
                </Box>
                {children}
              </Box>
            )
          }
          return (
            <Box key={step.id} component="li" sx={{ ...rowBase, bgcolor: colors.surface, border: `1px solid ${colors.divider}`, ...(cards ? { py: '14px', px: '20px', gap: '12px', borderRadius: `${radius.xl}px` } : {}) }}>
              <Box
                component="span"
                aria-hidden
                sx={{
                  flex: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: cards ? 28 : 26,
                  height: cards ? 28 : 26,
                  borderRadius: `${radius.full}px`,
                  ...(cards ? { bgcolor: colors.divider } : { border: `2px solid ${colors.border}` }),
                  boxSizing: 'border-box',
                  color: colors.textSecondary,
                  fontFamily: fontFamilies.heading,
                  fontSize: cards ? 14 : 12.5,
                  fontWeight: 800,
                  lineHeight: 1,
                }}
              >
                {index + 1}
              </Box>
              <Box component="span" sx={cards ? { fontFamily: fontFamilies.heading, fontSize: 17, fontWeight: 800, lineHeight: 1.2, color: colors.textPrimary } : { fontFamily: fontFamilies.body, fontSize: 14.5, fontWeight: 600, lineHeight: 1, color: colors.textSecondary }}>
                <Box component="span" sx={hidden}>{`${labels.todo}. `}</Box>
                {step.title}
              </Box>
            </Box>
          )
        })}
      </Box>
    </Box>
  )
}

export default AccordionSteps
