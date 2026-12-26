/* eslint-disable react/jsx-props-no-spreading, react/no-unused-prop-types, react/destructuring-assignment */
import React from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useTheme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton/MitumbaPrimaryButton'
import { MitumbaSkeleton } from '../../feedback/MitumbaSkeleton/MitumbaSkeleton'
import { Numbered } from './SetupChecklistNumbered'
import type { SetupChecklistItem, SetupChecklistLabels, SetupChecklistProps } from './SetupChecklist.types'

const { colors, spacing, radius, shadows } = tokens
const { textStyles, fontFamilies, fontWeights } = tokens.typography

/*
 * Values from the chosen designs (round2, "get ready to sell") as plain dimensions, because no token has them:
 * item titles are 14.5 px at line height 1.25 (`label` is 14 / 1.2), tile and row descriptions 12.5 / 13 px
 * (`caption` is 13), the "Checking" chip has 13 px corners and 12.5 px text, the `next` and all-done titles
 * are 16 px (`titleSm` is 17), and the small links are 13 / 13.5 px.
 */
const ITEM_TITLE = { fontSize: 14.5, lineHeight: 1.25 }
const TILE_LINE = { fontSize: 12.5, lineHeight: 1.35 }
const ROW_LINE = { fontSize: 13, lineHeight: 1.35 }
const CHIP = { height: 26, radius: 13, fontSize: 12.5 }
const CARD_TITLE = 16

// The spoken status after each item's title. `width` and `height` are strings: MUI reads the number 1 as
// 100%, which made the span as wide and tall as its containing block. Every item that holds one is
// `position: relative`, so the span's containing block is the item, not the page.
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

const fill = (template: string, done: number, total: number, item?: string) =>
  template.replace(/\{done\}/g, String(done)).replace(/\{total\}/g, String(total)).replace(/\{item\}/g, item ?? '')

const focusRing = { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 }
const hitArea = { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' } as const

function StatusIcon({ status, size }: { status: SetupChecklistItem['status']; size: number }) {
  if (status === 'done') return <MaterialSymbol name="check_circle" size={size} color={colors.greenDark} filled />
  if (status === 'waiting') return <MaterialSymbol name="schedule" size={size} color={colors.infoDark} />
  return <MaterialSymbol name="radio_button_unchecked" size={size} color={colors.textTertiary} />
}

/** The small pill that runs an item's action: filled for the main one, white with a border for the others. */
function ActionPill({ label, solid, height, onClick }: { label: string; solid: boolean; height: number; onClick: () => void }) {
  return (
    <Box
      component="button"
      type="button"
      onClick={onClick}
      sx={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 'none',
        height,
        p: `0 ${spacing.lg}px`,
        m: 0,
        boxSizing: 'border-box',
        borderRadius: `${height / 2}px`,
        border: solid ? 'none' : `1px solid ${colors.border}`,
        bgcolor: solid ? colors.greenDark : colors.white,
        color: solid ? colors.white : colors.greenDark,
        fontFamily: textStyles.buttonSm.fontFamily,
        fontSize: textStyles.buttonSm.fontSize,
        fontWeight: textStyles.buttonSm.fontWeight,
        lineHeight: textStyles.buttonSm.lineHeight,
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        '&::after': hitArea,
        '&:focus-visible': focusRing,
      }}
    >
      {label}
    </Box>
  )
}

/** A small underlined link. */
function SmallLink({ children, size, onClick }: { children: React.ReactNode; size: number; onClick?: () => void }) {
  return (
    <Box
      component="button"
      type="button"
      onClick={onClick}
      sx={{
        position: 'relative',
        p: 0,
        m: 0,
        border: 0,
        bgcolor: 'transparent',
        cursor: 'pointer',
        fontFamily: fontFamilies.body,
        fontSize: size,
        fontWeight: fontWeights.bold,
        lineHeight: 1.2,
        color: colors.greenDark,
        textDecorationLine: 'underline',
        textUnderlineOffset: '3px',
        textDecorationThickness: '1px',
        whiteSpace: 'nowrap',
        '&::after': hitArea,
        '&:focus-visible': { ...focusRing, borderRadius: `${radius.xs}px` },
      }}
    >
      {children}
    </Box>
  )
}

function Chip({ label }: { label: string }) {
  return (
    <Box
      component="span"
      sx={{
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        height: CHIP.height,
        p: `0 ${spacing.mdPlus}px`,
        borderRadius: `${CHIP.radius}px`,
        bgcolor: colors.infoLight,
        color: colors.infoDark,
        fontFamily: fontFamilies.body,
        fontSize: CHIP.fontSize,
        fontWeight: fontWeights.bold,
        lineHeight: 1,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </Box>
  )
}

/** One 6 px segment per required item: done, waiting, to do. The whole meter has a text alternative. */
function Meter({ items, width, text }: { items: SetupChecklistItem[]; width: number; text: string }) {
  const required = items.filter((i) => i.required)
  const segment = Math.round(width / required.length) - 4
  const color = { done: colors.green, waiting: colors.infoSoft, todo: colors.backgroundSunken, locked: colors.backgroundSunken }
  return (
    <Box component="span" role="img" aria-label={text} sx={{ flex: 'none', display: 'inline-flex', gap: `${spacing.xs}px` }}>
      {required.map((i) => (
        <Box key={i.id} component="span" data-status={i.status} sx={{ width: segment, height: 6, borderRadius: '3px', bgcolor: color[i.status] }} />
      ))}
    </Box>
  )
}

function Card({ children, sx }: { children: React.ReactNode; sx?: Record<string, unknown> }) {
  return (
    <Box sx={{ borderRadius: `${radius.cardLg}px`, bgcolor: colors.surface, border: `1px solid ${colors.divider}`, boxShadow: shadows.hairline, ...sx }}>{children}</Box>
  )
}

function LockNote({ text, sx }: { text: string; sx?: Record<string, unknown> }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.mdPlus}px`, p: `${spacing.mdPlus}px ${spacing.basePlus}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.background, color: colors.textSecondary, ...sx }}>
      <MaterialSymbol name="lock" size={18} />
      <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: textStyles.bodySm.fontSize, fontWeight: fontWeights.semibold, lineHeight: 1.4 }}>
        {text}
      </Box>
    </Box>
  )
}

interface Shared {
  items: SetupChecklistItem[]
  labels: SetupChecklistLabels
  compact: boolean
  readOnly: boolean
  done: number
  total: number
  progress: string
  onAction: (id: string) => void
  onHide?: (id: string) => void
  onSeeAll?: () => void
}

function statusWord(item: SetupChecklistItem, labels: SetupChecklistLabels) {
  if (item.status === 'done') return labels.statusDone ?? 'done'
  if (item.status === 'waiting') return labels.waitingChip.toLowerCase()
  if (item.status === 'locked') return labels.statusLocked ?? 'locked'
  return labels.statusTodo ?? 'to do'
}

function Tiles({ items, labels, compact, readOnly, done, total, onAction, onSeeAll }: Shared) {
  const visible = compact ? items.filter((i) => i.required) : items
  const short = fill(labels.progressShort ?? '{done} of {total}', done, total)
  let right: React.ReactNode = null
  if (readOnly) {
    right = (
      <Box component="span" sx={{ fontFamily: textStyles.caption.fontFamily, fontSize: textStyles.caption.fontSize, fontWeight: textStyles.caption.fontWeight, lineHeight: textStyles.caption.lineHeight, color: colors.textSecondary }}>
        {labels.readOnlyShort ?? ''}
      </Box>
    )
  } else if (compact && labels.businessDetails) {
    right = <SmallLink size={13.5} onClick={onSeeAll}>{labels.businessDetails}</SmallLink>
  }
  return (
    <Box sx={{ display: 'grid', gap: `${spacing.base}px` }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px` }}>
        <Box component="h2" sx={{ m: 0, fontFamily: textStyles.titleSm.fontFamily, fontSize: textStyles.titleSm.fontSize, fontWeight: textStyles.titleSm.fontWeight, lineHeight: textStyles.titleSm.lineHeight, color: colors.textPrimary }}>
          {`${labels.title} · ${short}`}
        </Box>
        {right}
      </Box>
      <Box
        component="ul"
        sx={{
          listStyle: 'none',
          m: 0,
          p: 0,
          display: 'grid',
          gap: `${compact ? spacing.mdPlus : spacing.base}px`,
          gridTemplateColumns: `repeat(${compact ? 2 : visible.length}, minmax(0, 1fr))`,
        }}
      >
        {visible.map((item) => {
          const isDone = item.status === 'done'
          let line = item.description
          if (isDone) line = item.doneSummary ?? ''
          else if (!item.required) line = `${labels.optional.charAt(0).toUpperCase()}${labels.optional.slice(1)} · ${item.description}`
          let action: React.ReactNode = null
          if (item.status === 'waiting') action = <Chip label={labels.waitingChip} />
          else if (item.status === 'todo' && !readOnly && item.actionLabel) {
            action = <Box><ActionPill label={item.actionLabel} solid={!!item.primary} height={36} onClick={() => onAction(item.id)} /></Box>
          }
          return (
            <Box
              component="li"
              key={item.id}
              data-testid={`item-${item.id}`}
              sx={{
                position: 'relative',
                display: 'grid',
                gap: `${spacing.mdPlus}px`,
                alignContent: 'start',
                p: `${spacing.lg}px`,
                borderRadius: `${radius.card}px`,
                bgcolor: isDone ? colors.greenTint : colors.white,
                border: `1px ${item.required ? 'solid' : 'dashed'} ${isDone ? colors.successBorder : colors.border}`,
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40, borderRadius: `${radius.lg}px`, bgcolor: isDone ? colors.greenLight : colors.background, color: isDone ? colors.greenDark : colors.textPrimary }}>
                  <MaterialSymbol name={item.icon} size={22} />
                </Box>
                <StatusIcon status={item.status} size={22} />
              </Box>
              <Box component="span" sx={{ fontFamily: fontFamilies.body, ...ITEM_TITLE, fontWeight: fontWeights.bold, color: colors.textPrimary }}>
                {item.title}
                <Box component="span" sx={visuallyHidden}>{`, ${statusWord(item, labels)}`}</Box>
              </Box>
              <Box component="span" sx={{ fontFamily: fontFamilies.body, ...TILE_LINE, fontWeight: textStyles.caption.fontWeight, color: colors.textSecondary, minHeight: 34 }}>
                {line}
              </Box>
              {action}
            </Box>
          )
        })}
      </Box>
    </Box>
  )
}

function ListRows({ items, labels, compact, readOnly, onAction, onHide }: Shared) {
  return (
    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
      {items.map((item) => {
        const isDone = item.status === 'done'
        let right: React.ReactNode = null
        if (item.status === 'waiting') right = <Chip label={labels.waitingChip} />
        else if (isDone && !compact) {
          right = (
            <Box component="span" sx={{ fontFamily: fontFamilies.body, ...ROW_LINE, lineHeight: 1.3, fontWeight: textStyles.caption.fontWeight, color: colors.textSecondary, textAlign: 'right' }}>
              {item.doneSummary}
            </Box>
          )
        } else if (item.status === 'todo' && !readOnly && !compact && item.actionLabel) {
          right = <ActionPill label={item.actionLabel} solid={!!item.primary} height={38} onClick={() => onAction(item.id)} />
        }
        let second: React.ReactNode = null
        if (!isDone) second = item.description
        else if (compact) second = item.doneSummary
        return (
          <Box
            component="li"
            key={item.id}
            data-testid={`item-${item.id}`}
            sx={{
              position: 'relative',
              display: 'flex',
              gap: `${spacing.base}px`,
              alignItems: compact ? 'flex-start' : 'center',
              p: compact ? `13px ${spacing.lg}px` : `${spacing.basePlus}px ${spacing.xl}px`,
              borderTop: `1px solid ${colors.divider}`,
            }}
          >
            <StatusIcon status={item.status} size={22} />
            <Box sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '3px' }}>
              <Box
                component="span"
                sx={{
                  fontFamily: fontFamilies.body,
                  ...ITEM_TITLE,
                  fontWeight: fontWeights.bold,
                  color: isDone ? colors.textSecondary : colors.textPrimary,
                  textDecoration: isDone ? 'line-through' : 'none',
                  textDecorationColor: 'rgba(107,107,101,0.5)',
                }}
              >
                {item.title}
                {!item.required && (
                  <Box component="span" sx={{ fontWeight: fontWeights.medium, color: colors.textSecondary, textDecoration: 'none', display: 'inline-block' }}>{` · ${labels.optional}`}</Box>
                )}
                <Box component="span" sx={visuallyHidden}>{`, ${statusWord(item, labels)}`}</Box>
              </Box>
              {second && (
                <Box component="span" sx={{ fontFamily: fontFamilies.body, ...ROW_LINE, fontWeight: textStyles.caption.fontWeight, color: colors.textSecondary }}>
                  {second}
                </Box>
              )}
              {compact && item.status === 'todo' && !readOnly && item.actionLabel && (
                <Box sx={{ mt: '6px' }}>
                  <ActionPill label={item.actionLabel} solid={!!item.primary} height={36} onClick={() => onAction(item.id)} />
                </Box>
              )}
            </Box>
            {right}
            {!item.required && !readOnly && !compact && onHide && (
              <Box sx={{ ml: '4px' }}>
                <SmallLink size={textStyles.bodySm.fontSize} onClick={() => onHide(item.id)}>{labels.hide}</SmallLink>
              </Box>
            )}
          </Box>
        )
      })}
    </Box>
  )
}

function List(props: Shared) {
  const { labels, compact, readOnly, done, total, items } = props
  const summary = fill(labels.listSummary ?? '{done} of {total} done · you can sell now, payouts need all {total}', done, total)
  return (
    <Card>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px`, p: compact ? `${spacing.lg}px ${spacing.lg}px 14px` : `${spacing.lgPlus}px ${spacing.xl}px ${spacing.lg}px` }}>
        <Box sx={{ display: 'grid', gap: `${spacing.xs}px` }}>
          <Box component="h2" sx={{ m: 0, fontFamily: textStyles.titleSm.fontFamily, fontSize: textStyles.titleSm.fontSize, fontWeight: textStyles.titleSm.fontWeight, lineHeight: textStyles.titleSm.lineHeight, color: colors.textPrimary }}>
            {labels.title}
          </Box>
          <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: textStyles.bodySm.fontSize, fontWeight: textStyles.bodySm.fontWeight, lineHeight: 1.3, color: colors.textSecondary }}>
            {summary}
          </Box>
        </Box>
        <Meter items={items} width={compact ? 80 : 120} text={props.progress} />
      </Box>
      {readOnly && <LockNote text={labels.readOnlyNote} sx={{ mx: compact ? `${spacing.lg}px` : `${spacing.xl}px`, mb: '14px' }} />}
      <ListRows {...props} />
    </Card>
  )
}

function Accordion(props: Shared) {
  const { labels, compact, readOnly, items } = props
  return (
    <Card>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: compact ? `${spacing.lg}px ${spacing.lg}px ${spacing.md}px` : `${spacing.lgPlus}px ${spacing.xl}px ${spacing.md}px` }}>
        <Box component="h2" sx={{ m: 0, fontFamily: textStyles.titleSm.fontFamily, fontSize: textStyles.titleSm.fontSize, fontWeight: textStyles.titleSm.fontWeight, lineHeight: textStyles.titleSm.lineHeight, color: colors.textPrimary }}>
          {labels.title}
        </Box>
        <Box component="span" sx={{ fontFamily: textStyles.buttonSm.fontFamily, fontSize: 13.5, fontWeight: textStyles.buttonSm.fontWeight, lineHeight: 1, color: colors.textSecondary }}>
          {props.progress}
        </Box>
      </Box>
      {readOnly && <LockNote text={labels.readOnlyNote} sx={{ mx: compact ? `${spacing.lg}px` : `${spacing.xl}px`, my: '4px' }} />}
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, pb: `${spacing.md}px` }}>
        {items.map((item) => {
          const isDone = item.status === 'done'
          return (
            <Box
              component="li"
              key={item.id}
              data-testid={`item-${item.id}`}
              sx={{ position: 'relative', display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.base}px ${compact ? spacing.lg : spacing.xl}px` }}
            >
              <StatusIcon status={item.status} size={20} />
              <Box
                component="span"
                sx={{
                  flex: 1,
                  fontFamily: fontFamilies.body,
                  fontSize: textStyles.body.fontSize,
                  lineHeight: 1.25,
                  fontWeight: isDone ? textStyles.body.fontWeight : fontWeights.semibold,
                  color: isDone ? colors.textSecondary : colors.textPrimary,
                }}
              >
                {item.title}
                {!item.required && <Box component="span" sx={{ fontWeight: fontWeights.medium, color: colors.textSecondary }}>{` · ${labels.optional}`}</Box>}
                <Box component="span" sx={visuallyHidden}>{`, ${statusWord(item, labels)}`}</Box>
              </Box>
              {item.status === 'waiting' && <Chip label={labels.waitingChip} />}
            </Box>
          )
        })}
      </Box>
    </Card>
  )
}

function Next({ items, labels, compact, readOnly, done, total, progress, onAction, onSeeAll }: Shared) {
  if (readOnly) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.lg}px`, borderRadius: `${radius.xl}px`, bgcolor: colors.background, border: `1px solid ${colors.divider}` }}>
        <MaterialSymbol name="lock" size={20} color={colors.textSecondary} />
        <Box component="span" sx={{ flex: 1, fontFamily: fontFamilies.body, fontSize: textStyles.label.fontSize, fontWeight: fontWeights.semibold, lineHeight: 1.4, color: colors.textPrimary }}>
          {labels.readOnlyNote}
        </Box>
        <Meter items={items} width={80} text={progress} />
      </Box>
    )
  }
  const next = items.find((i) => i.required && i.status === 'todo') ?? items.find((i) => i.status !== 'done')
  if (!next) return null
  const title = fill(labels.next ?? 'Next: {item}', done, total, next.title.toLowerCase())
  return (
    <Box
      sx={{
        display: compact ? 'grid' : 'flex',
        alignItems: 'center',
        gap: `${compact ? spacing.base : spacing.lg}px`,
        p: compact ? `${spacing.lg}px` : `${spacing.lg}px ${spacing.xl}px`,
        borderRadius: `${radius.card}px`,
        bgcolor: colors.surface,
        border: `1px solid ${colors.divider}`,
        borderLeft: `5px solid ${colors.green}`,
        boxShadow: shadows.raised,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, flex: 1, minWidth: 0 }}>
        <Box component="span" sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 44, height: 44, borderRadius: `${radius.control}px`, bgcolor: colors.greenLight, color: colors.greenDark }}>
          <MaterialSymbol name={next.icon} size={24} />
        </Box>
        <Box sx={{ display: 'grid', gap: '5px', minWidth: 0 }}>
          <Box component="h2" sx={{ m: 0, fontFamily: fontFamilies.heading, fontSize: CARD_TITLE, fontWeight: fontWeights.extrabold, lineHeight: 1.2, color: colors.textPrimary }}>
            {title}
          </Box>
          <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.mdPlus}px`, fontFamily: textStyles.caption.fontFamily, fontSize: textStyles.caption.fontSize, fontWeight: fontWeights.semibold, lineHeight: 1, color: colors.textSecondary }}>
            <Meter items={items} width={84} text={progress} />
            <span>{progress}</span>
            {labels.seeAll && (
              <>
                <span aria-hidden>·</span>
                <SmallLink size={textStyles.caption.fontSize} onClick={onSeeAll}>{labels.seeAll}</SmallLink>
              </>
            )}
          </Box>
        </Box>
      </Box>
      {next.actionLabel && (
        <Box sx={{ display: 'flex', flex: compact ? undefined : 'none' }}>
          <MitumbaPrimaryButton variant="greenDark" height={44} fullWidth={compact} label={next.actionLabel} onClick={() => onAction(next.id)} />
        </Box>
      )}
    </Box>
  )
}

function Folded(props: Shared) {
  const { items, labels, compact, progress } = props
  const [open, setOpen] = React.useState(false)
  // Pressing the row opens the list variant.
  if (open) return <List {...props} />
  return (
    <Box
      component="button"
      type="button"
      aria-expanded={false}
      onClick={() => setOpen(true)}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: `${spacing.base}px`,
        width: '100%',
        boxSizing: 'border-box',
        p: `${spacing.basePlus}px ${spacing.lgPlus}px`,
        m: 0,
        textAlign: 'left',
        cursor: 'pointer',
        font: 'inherit',
        borderRadius: `${radius.card}px`,
        bgcolor: colors.surface,
        border: `1px solid ${colors.divider}`,
        '&:focus-visible': focusRing,
      }}
    >
      <MaterialSymbol name="schedule" size={24} color={colors.infoDark} />
      <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '3px' }}>
        <Box component="span" sx={{ fontFamily: fontFamilies.body, ...ITEM_TITLE, fontWeight: fontWeights.bold, color: colors.textPrimary }}>{labels.foldedTitle}</Box>
        <Box component="span" sx={{ fontFamily: fontFamilies.body, ...ROW_LINE, fontWeight: textStyles.caption.fontWeight, color: colors.textSecondary }}>{labels.foldedDescription}</Box>
      </Box>
      {!compact && <Meter items={items} width={100} text={progress} />}
      <MaterialSymbol name="expand_more" size={22} color={colors.textSecondary} />
    </Box>
  )
}

/**
 * The "get ready to sell" list. One component draws the same items five ways (tiles, list, next, folded,
 * accordion), and the loading, error and all-done states. The app chooses the variant and handles every
 * action; the component never navigates.
 */
export function SetupChecklist({
  items,
  variant,
  compact,
  readOnly = false,
  onAction,
  onHide,
  onSeeAll,
  labels,
  state = 'ready',
  errorMessage,
  onRetry,
  retryLabel,
  allDoneTitle,
  allDoneDescription,
  onDismissAllDone,
  progress: progressProp,
}: SetupChecklistProps) {
  const theme = useTheme()
  const belowMd = useMediaQuery(theme.breakpoints.down('md'))
  const isCompact = compact ?? belowMd
  const required = items.filter((i) => i.required)
  const done = required.filter((i) => i.status === 'done').length
  const total = required.length
  const progress = fill(labels.progress, done, total)
  const shared: Shared = { items, labels, compact: isCompact, readOnly, done, total, progress, onAction, onHide, onSeeAll }

  let body: React.ReactNode
  if (state === 'loading') {
    body = (
      <Card>
        <Box role="status" aria-busy="true" aria-label={labels.loading ?? 'Loading'} sx={{ p: `${spacing.lgPlus}px ${spacing.xl}px`, display: 'grid', gap: `${spacing.basePlus}px` }}>
          <MitumbaSkeleton tone="default" width="40%" height={20} />
          {[0, 1, 2, 3].map((n) => (
            <Box key={n} sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px` }}>
              <MitumbaSkeleton tone="default" width={24} height={24} variant="circular" />
              <Box sx={{ flex: 1, display: 'grid', gap: '6px' }}>
                <MitumbaSkeleton tone="default" width="60%" height={14} />
                <MitumbaSkeleton tone="default" width="80%" height={12} />
              </Box>
            </Box>
          ))}
        </Box>
      </Card>
    )
  } else if (state === 'error') {
    body = (
      <Card>
        <Box sx={{ p: `${spacing.lgPlus}px ${spacing.xl}px`, display: 'grid', gap: `${spacing.base}px` }}>
          <Box
            role="alert"
            sx={{ display: 'flex', alignItems: 'flex-start', gap: `${spacing.mdPlus}px`, p: `${spacing.base}px ${spacing.basePlus}px`, borderRadius: `${radius.control}px`, bgcolor: colors.errorLight, color: colors.errorDark }}
          >
            <Box component="span" sx={{ mt: '1px', display: 'inline-flex' }}><MaterialSymbol name="error" size={20} filled /></Box>
            <Box component="span" sx={{ flex: 1, fontFamily: fontFamilies.body, fontSize: 14, fontWeight: fontWeights.semibold, lineHeight: 1.45 }}>{errorMessage}</Box>
          </Box>
          {onRetry && retryLabel && (
            <MitumbaPrimaryButton variant="outline" height={44} fullWidth label={retryLabel} icon={<MaterialSymbol name="refresh" size={20} />} onClick={onRetry} />
          )}
        </Box>
      </Card>
    )
  } else if (state === 'allDone') {
    body = (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.basePlus}px`, p: `${spacing.lg}px ${spacing.lgPlus}px`, borderRadius: `${radius.card}px`, bgcolor: colors.greenLight }}>
        <Box component="span" sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 44, height: 44, borderRadius: '50%', bgcolor: colors.greenDark, color: colors.white }}>
          <MaterialSymbol name="check" size={26} />
        </Box>
        <Box sx={{ flex: 1, display: 'grid', gap: '3px' }}>
          <Box component="h2" sx={{ m: 0, fontFamily: fontFamilies.heading, fontSize: CARD_TITLE, fontWeight: fontWeights.extrabold, lineHeight: 1.2, color: colors.textPrimary }}>{allDoneTitle}</Box>
          <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: textStyles.bodySm.fontSize, fontWeight: textStyles.bodySm.fontWeight, lineHeight: 1.4, color: colors.textSecondary }}>{allDoneDescription}</Box>
        </Box>
        {onDismissAllDone && (
          <Box
            component="button"
            type="button"
            aria-label={labels.dismiss ?? 'Dismiss'}
            onClick={onDismissAllDone}
            sx={{ flex: 'none', position: 'relative', display: 'inline-flex', p: 0, m: 0, border: 0, bgcolor: 'transparent', color: colors.textSecondary, cursor: 'pointer', '&::after': { ...hitArea, left: '50%', right: 'auto', width: 48, transform: 'translate(-50%, -50%)' }, '&:focus-visible': { ...focusRing, borderRadius: '50%' } }}
          >
            <MaterialSymbol name="close" size={22} />
          </Box>
        )}
      </Box>
    )
  } else if (variant === 'tiles') body = <Tiles {...shared} />
  else if (variant === 'list') body = <List {...shared} />
  else if (variant === 'next') body = <Next {...shared} />
  else if (variant === 'folded') body = <Folded {...shared} />
  else if (variant === 'numbered') body = <Numbered {...shared} meter={progressProp ?? { done, total, text: progress }} />
  else body = <Accordion {...shared} />

  return <Box component="section" aria-label={labels.title}>{body}</Box>
}

export default SetupChecklist
