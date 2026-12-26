import React, { useEffect, useId, useRef } from 'react'
import Box from '@mui/material/Box'
import Popover from '@mui/material/Popover'
import Drawer from '@mui/material/Drawer'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { MitumbaSwitch } from '../../selection/MitumbaSwitch/MitumbaSwitch'
import type { LayoutPickerProps, ViewMenuButtonProps, ViewOption } from './ViewMenu.types'

const { colors, radius, shadows, spacing } = tokens
const { fontFamilies, textStyles } = tokens.typography

/** Plain dimensions from the design with no token: the 11 px tag, the 22 px sheet radius and the scrim. */
const TAG_FONT_SIZE = 11
const SHEET_RADIUS = '22px 22px 0 0'
const SCRIM = 'rgba(18,18,16,.32)'
const THUMB = { popover: { w: 196, h: 104 }, sheet: { w: 154, h: 82 } } as const

const focusRing = { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } as const

/**
 * A page's view switch, closed: a button naming the current view, with an Auto tag while the page picks for
 * itself and a "Back to auto" link once a view is kept. It opens a `LayoutPicker`.
 */
export function ViewMenuButton({ current, auto, onOpen, onBackToAuto, expanded, density = 'laptop', labels, sx }: ViewMenuButtonProps) {
  const phone = density === 'phone'
  const word = labels?.view ?? 'View'
  const autoText = labels?.auto ?? 'Auto'
  const backText = labels?.backToAuto ?? 'Back to auto'
  const back =
    !auto && onBackToAuto ? (
      <Box
        component="button"
        type="button"
        onClick={onBackToAuto}
        sx={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          gap: `${spacing.xs}px`,
          flex: 'none',
          p: 0,
          border: 0,
          bgcolor: 'transparent',
          cursor: 'pointer',
          fontFamily: fontFamilies.body,
          fontSize: 13,
          fontWeight: 700,
          lineHeight: 1,
          color: colors.greenDark,
          '&::after': { content: '""', position: 'absolute', inset: '-17px -6px' },
          '&:focus-visible': focusRing,
        }}
      >
        <MaterialSymbol name="auto_awesome" size={14} filled />
        {backText}
      </Box>
    ) : null
  return (
    <Box
      data-density={density}
      sx={[
        { display: phone ? 'flex' : 'inline-flex', flexDirection: phone ? 'column' : 'row', alignItems: phone ? 'stretch' : 'center', gap: phone ? `${spacing.base}px` : `${spacing.base}px` },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {!phone && back}
      <Box
        component="button"
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-expanded={expanded}
        aria-label={`${word}: ${current.label}${auto ? `, ${autoText}` : ''}`}
        sx={{
          position: 'relative',
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: phone ? `${spacing.mdPlus}px` : `${spacing.md}px`,
          height: phone ? 44 : 38,
          p: `0 ${spacing.base}px 0 ${spacing.basePlus}px`,
          borderRadius: `${phone ? radius.control : radius.lg}px`,
          bgcolor: colors.white,
          border: `1px solid ${colors.border}`,
          cursor: 'pointer',
          fontFamily: fontFamilies.body,
          fontSize: phone ? 14 : 13.5,
          fontWeight: 700,
          lineHeight: 1,
          color: colors.textPrimary,
          textAlign: 'left',
          '&::after': { content: '""', position: 'absolute', inset: phone ? '-2px 0' : '-5px 0' },
          '&:focus-visible': focusRing,
        }}
      >
        <MaterialSymbol name={current.icon} size={phone ? 19 : 18} />
        <Box component="span" sx={{ flex: phone ? 1 : 'none', minWidth: 0 }}>
          {current.label}
        </Box>
        {auto && (
          <Box
            component="span"
            data-testid="auto-tag"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: `${spacing.xs}px`,
              height: 22,
              p: `0 ${spacing.md}px`,
              borderRadius: '11px',
              bgcolor: colors.greenLight,
              color: colors.greenDark,
              fontSize: TAG_FONT_SIZE,
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            <MaterialSymbol name="auto_awesome" size={12} filled />
            {autoText}
          </Box>
        )}
        <MaterialSymbol name="expand_more" size={phone ? 22 : 20} color={colors.textSecondary} />
      </Box>
      {phone && back && <Box sx={{ alignSelf: 'flex-end' }}>{back}</Box>}
    </Box>
  )
}

interface TileProps {
  option: ViewOption
  chosen: boolean
  tabbable: boolean
  size: { w: number; h: number }
  onPick: () => void
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => void
  buttonRef: (el: HTMLButtonElement | null) => void
}

function Tile({ option, chosen, tabbable, size, onPick, onKeyDown, buttonRef }: TileProps) {
  const scale = size.w / THUMB.popover.w
  return (
    <Box
      component="button"
      type="button"
      role="radio"
      aria-checked={chosen}
      tabIndex={tabbable ? 0 : -1}
      ref={buttonRef}
      onClick={onPick}
      onKeyDown={onKeyDown}
      sx={{
        display: 'grid',
        gap: `${spacing.md}px`,
        minWidth: 0,
        p: `${spacing.sm}px`,
        m: 0,
        border: 0,
        borderRadius: `${radius.xl}px`,
        cursor: 'pointer',
        textAlign: 'left',
        font: 'inherit',
        color: colors.textPrimary,
        bgcolor: chosen ? colors.greenLight : 'transparent',
        boxShadow: chosen ? `0 0 0 2px ${colors.green}` : 'none',
        '&:focus-visible': focusRing,
      }}
    >
      <Box
        aria-hidden="true"
        data-testid="view-thumbnail"
        sx={{ position: 'relative', width: size.w, height: size.h, borderRadius: `${radius.lg}px`, bgcolor: colors.white, border: `1px solid ${colors.divider}`, overflow: 'hidden', maxWidth: '100%' }}
      >
        <Box sx={{ position: 'absolute', top: 0, left: 0, width: THUMB.popover.w, height: THUMB.popover.h, transform: `scale(${scale})`, transformOrigin: '0 0' }}>{option.thumbnail}</Box>
      </Box>
      <Box component="span" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.sm}px`, p: `0 ${spacing.xs}px ${spacing.xxs}px` }}>
        <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 700, lineHeight: 1.2 }}>
          {option.label}
        </Box>
        {chosen && <MaterialSymbol name="check_circle" size={18} color={colors.greenDark} filled />}
      </Box>
    </Box>
  )
}

type PickerContent = Omit<LayoutPickerProps, 'open' | 'onClose' | 'anchor' | 'presentation'>\n\nfunction PickerBody({ content, sheet, titleId }: { content: PickerContent; sheet: boolean; titleId: string }) {\n  const { auto, onAutoChange, autoTitle, autoRule, options, value, onChange, footer } = content
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const chosenIndex = Math.max(0, options.findIndex((o) => o.value === value))
  useEffect(() => {
    refs.current[chosenIndex]?.focus()
    // Focus moves to the chosen tile once, when the picker opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const size = sheet ? THUMB.sheet : THUMB.popover
  const pick = (o: ViewOption) => {
    onChange(o.value)
    onAutoChange(false)
  }
  const move = (from: number, e: React.KeyboardEvent<HTMLButtonElement>) => {
    const n = options.length
    let to = -1
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = (from + 1) % n
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = (from - 1 + n) % n
    else if (e.key === 'Home') to = 0
    else if (e.key === 'End') to = n - 1
    if (to < 0) return
    e.preventDefault()
    refs.current[to]?.focus()
    onChange(options[to].value)
    onAutoChange(false)
  }
  const px = sheet ? 20 : 16
  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px`, p: sheet ? `${spacing.xs}px ${px}px ${spacing.base}px` : `${spacing.lg}px ${px}px ${spacing.base}px` }}>
        <Box sx={{ display: 'grid', gap: `${spacing.xs}px`, minWidth: 0 }}>
          <Box id={titleId} component="h2" sx={{ m: 0, fontFamily: fontFamilies.heading, fontSize: sheet ? textStyles.titleSm.fontSize : 15, fontWeight: 800, lineHeight: 1.2, color: colors.textPrimary }}>
            {autoTitle}
          </Box>
          <Box sx={{ fontFamily: fontFamilies.body, fontSize: sheet ? 13 : 12.5, fontWeight: 500, lineHeight: 1.4, color: colors.textSecondary }}>{autoRule}</Box>
        </Box>
        <MitumbaSwitch size="sm" on={auto} onChange={onAutoChange} ariaLabel={autoTitle} />
      </Box>
      <Box
        role="radiogroup"
        aria-labelledby={titleId}
        sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: sheet ? `${spacing.md}px` : `${spacing.base}px`, p: sheet ? `0 ${spacing.basePlus}px ${spacing.sm}px` : `0 ${spacing.mdPlus}px ${spacing.mdPlus}px` }}
      >
        {options.map((o, i) => (
          <Tile
            key={o.value}
            option={o}
            chosen={i === chosenIndex}
            tabbable={i === chosenIndex}
            size={size}
            onPick={() => pick(o)}
            onKeyDown={(e) => move(i, e)}
            buttonRef={(el) => {
              refs.current[i] = el
            }}
          />
        ))}
      </Box>
      {footer && (
        <Box sx={{ p: sheet ? `${spacing.mdPlus}px ${px}px ${spacing.xs}px` : `${spacing.mdPlus}px ${px}px ${spacing.basePlus}px`, borderTop: sheet ? 0 : `1px solid ${colors.divider}`, fontFamily: fontFamilies.body, fontSize: sheet ? 12.5 : 12, fontWeight: 500, lineHeight: 1.45, color: colors.textSecondary }}>
          {footer}
        </Box>
      )}
    </>
  )
}

/**
 * The open view switch: a switch to let the page pick, the rule, and the layouts as small pictures to choose from.
 * A popover under `anchor` on a laptop, a bottom sheet on a phone. It stores nothing: the caller saves the choice.
 */
export function LayoutPicker(props: LayoutPickerProps) {
  const { open, onClose, anchor, presentation = 'popover' } = props
  const content: PickerContent = { auto: props.auto, onAutoChange: props.onAutoChange, autoTitle: props.autoTitle, autoRule: props.autoRule, options: props.options, value: props.value, onChange: props.onChange, footer: props.footer }
  const titleId = useId()
  if (presentation === 'sheet') {
    return (
      <Drawer
        anchor="bottom"
        open={open}
        onClose={onClose}
        slotProps={{
          backdrop: { sx: { bgcolor: SCRIM } },
          paper: {
            role: 'dialog',
            'aria-modal': true,
            'aria-labelledby': titleId,
            sx: { p: `${spacing.mdPlus}px 0 ${spacing.lgPlus}px`, borderRadius: SHEET_RADIUS, bgcolor: colors.white, backgroundImage: 'none', boxShadow: 'none', maxHeight: '90vh' },
          } as object,
        }}
      >
        <Box aria-hidden="true" sx={{ width: 40, height: 4, borderRadius: `${radius.xxs}px`, bgcolor: colors.border, m: `0 auto ${spacing.mdPlus}px` }} />
        <PickerBody content={content} sheet titleId={titleId} />
      </Drawer>
    )
  }
  return (
    <Popover
      open={open}
      onClose={onClose}
      anchorEl={anchor ?? undefined}
      anchorReference={anchor ? 'anchorEl' : 'none'}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      slotProps={{
        paper: {
          role: 'dialog',
          'aria-labelledby': titleId,
          sx: { width: 460, maxWidth: 'calc(100vw - 16px)', mt: `${spacing.md}px`, boxSizing: 'border-box', borderRadius: `${radius.card}px`, bgcolor: colors.white, backgroundImage: 'none', boxShadow: shadows.popover },
        } as object,
      }}
    >
      <PickerBody content={content} sheet={false} titleId={titleId} />
    </Popover>
  )
}