import React, { useEffect, useRef } from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useTheme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { StatusPanelProps, StatusTone } from './StatusPanel.types'

const { colors, spacing, radius } = tokens
const { textStyles } = tokens.typography
type TextStyle = (typeof textStyles)[keyof typeof textStyles]
const text = (s: TextStyle) => ({
  fontFamily: s.fontFamily,
  fontSize: s.fontSize,
  fontWeight: s.fontWeight,
  lineHeight: s.lineHeight,
  letterSpacing: s.letterSpacing,
})

const TONES: Record<StatusTone, [string, string]> = {
  done: [colors.greenLight, colors.greenDark],
  info: [colors.infoLight, colors.infoDark],
  warn: [colors.warningLight, colors.warningText],
  error: [colors.errorLight, colors.errorDark],
  earth: [colors.earthLight, colors.earthDark],
}

/** Size of the spinner drawn alone with shape="none". */
const BARE_SIZE = 44

const PHONE = '@media (max-width:899.95px)'

/** `actionsLayout="inline"` sits in a row from this width. */
const INLINE_QUERY = '(min-width:600px)'

/** Actions: a full-width column (`stack`), or `inline`: a centred row from 600 px, the button with the link centred under it below. */
function actionsSx(inline: boolean, row: boolean) {
  if (!inline) return { width: '100%', display: 'flex', flexDirection: 'column', gap: `${spacing.base}px`, alignItems: 'stretch' } as const
  if (row) {
    return {
      width: '100%',
      display: 'flex',
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      alignItems: 'center',
      gap: `${spacing.lgPlus}px`,
      '& > *': { flex: 'none', width: 'auto' },
    } as const
  }
  return {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: `${spacing.lg}px`,
    alignItems: 'stretch',
    '& > *:not(:first-of-type)': { alignSelf: 'center' },
  } as const
}

/** Name of the actions layout in force, for tests and styling hooks. */
function layoutName(inline: boolean, row: boolean) {
  if (!inline) return 'stack'
  return row ? 'row' : 'inline-stacked'
}

function Ring({ size }: { size: number }) {
  return (
    <Box
      component="span"
      aria-hidden
      data-testid="status-spinner"
      sx={{
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: '50%',
        boxSizing: 'border-box',
        border: `3px solid ${colors.greenLight}`,
        borderTopColor: colors.greenDark,
        transform: 'rotate(40deg)',
        animation: 'mitumba-status-spin 0.8s linear infinite',
        '@keyframes mitumba-status-spin': { from: { transform: 'rotate(40deg)' }, to: { transform: 'rotate(400deg)' } },
        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
      }}
    />
  )
}

/** A centred result or wait: a round status icon (or spinner), a title, one line, optional content and actions. */
export function StatusPanel({
  icon,
  tone = 'info',
  shape = 'circle',
  iconSize,
  title,
  description,
  children,
  actions,
  titleLevel = 2,
  role = 'status',
  actionsLayout = 'stack',
}: StatusPanelProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true })
  }, [])

  const theme = useTheme()
  const wide = useMediaQuery(theme.breakpoints.up('md'))
  const row = useMediaQuery(INLINE_QUERY)
  const inline = actionsLayout === 'inline'
  const rounded = shape === 'rounded'
  const bare = shape === 'none'
  const [soft, strong] = TONES[tone]
  let box = wide ? 68 : 60
  if (rounded) box = 64
  if (bare) box = BARE_SIZE
  if (iconSize) box = iconSize

  let mark: React.ReactNode = null
  if (icon && bare) {
    mark = (
      <Box aria-hidden data-shape={shape} sx={{ display: 'inline-flex', flex: 'none', color: strong }}>
        {icon === 'spinner' ? <Ring size={box} /> : <MaterialSymbol name={icon} size={box} filled={icon === 'verified'} />}
      </Box>
    )
  } else if (icon) {
    mark = (
      <Box
        aria-hidden
        data-shape={shape}
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flex: 'none',
          width: box,
          height: box,
          borderRadius: rounded ? `${radius.cardLg}px` : `${radius.full}px`,
          bgcolor: soft,
          color: strong,
        }}
      >
        {icon === 'spinner' ? (
          <Ring size={Math.round(box * 0.55)} />
        ) : (
          <MaterialSymbol name={icon} size={Math.round(box * 0.52)} filled={icon === 'verified'} />
        )}
      </Box>
    )
  }

  return (
    <Box
      role={role}
      aria-live={role === 'alert' ? 'assertive' : 'polite'}
      sx={{ display: 'grid', justifyItems: 'center', textAlign: 'center', gap: `${spacing.lgPlus}px`, width: '100%' }}
    >
      <Box sx={{ display: 'grid', justifyItems: 'center', gap: `${spacing.mdPlus}px`, width: '100%' }}>
        {mark}
        <Box
          component={`h${titleLevel}` as React.ElementType}
          ref={titleRef}
          tabIndex={-1}
          sx={{
            m: 0,
            ...text(textStyles.headline),
            [PHONE]: text(textStyles.headlineSm),
            color: colors.textPrimary,
            outline: 'none',
          }}
        >
          {title}
        </Box>
        {description && (
          <Box component="p" sx={{ m: 0, ...text(textStyles.bodyLg), color: colors.textSecondary }}>
            {description}
          </Box>
        )}
      </Box>
      {children && <Box sx={{ width: '100%', textAlign: 'left', display: 'grid', gap: `${spacing.lg}px` }}>{children}</Box>}
      {actions && (
        <Box data-actions-layout={layoutName(inline, row)} sx={actionsSx(inline, row)}>
          {actions}
        </Box>
      )}
    </Box>
  )
}

export default StatusPanel
