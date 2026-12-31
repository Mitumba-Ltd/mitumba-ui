/* eslint-disable react/jsx-props-no-spreading */
import React, { useEffect, useId, useRef } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { MediaLead, MediaRowMenuButtonProps, MediaRowProps, MediaSelect, MediaTitleStyle } from './MediaRow.types'

const { colors, radius, spacing } = tokens
const { body: bodyFont, heading: headingFont } = tokens.typography.fontFamilies

// Plain dimensions the designs draw and no token covers: 5, 9, 11 and 13 px radii, the 12.5 px meta, the 34 px menu button.
const PHOTO_RADIUS = { 30: 9, 36: 9, 38: 9, 46: 12, 52: 12, 56: 12 } as const
const ICON_RADIUS = { 36: 10, 38: 11, 46: 13 } as const

const TITLE: Record<MediaTitleStyle, { fontFamily: string; fontSize: number; fontWeight: number; lineHeight: number }> = {
  row: { fontFamily: bodyFont, fontSize: 14, fontWeight: 700, lineHeight: 1.25 },
  'row-sm': { fontFamily: bodyFont, fontSize: 13.5, fontWeight: 700, lineHeight: 1.25 },
  shop: { fontFamily: headingFont, fontSize: 15, fontWeight: 800, lineHeight: 1.2 },
  activity: { fontFamily: bodyFont, fontSize: 13.5, fontWeight: 500, lineHeight: 1.35 },
}

const visuallyHidden = { position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 } as const

/** Everything inside a row that is a control stays clickable above the whole-row link. */
export const CONTROLS = 'button, a, input, select, label, [role="button"], [role="combobox"], [role="checkbox"], [role="switch"], [role="menuitem"]'

const CHECK = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7'/%3E%3C/svg%3E\")"
const DASH = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.5' stroke-linecap='round'%3E%3Cpath d='M6 12h12'/%3E%3C/svg%3E\")"

interface RowCheckboxProps extends Omit<MediaSelect, 'onChange'> {
  indeterminate?: boolean
  onChange: (checked: boolean) => void
}

/** An 18 px square checkbox (radius 5, 2 px border; checked is dark green with a white check) with a 48 px hit area. */
export function RowCheckbox({ checked, label, indeterminate = false, onChange }: RowCheckboxProps) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate
  }, [indeterminate])
  const on = checked || indeterminate
  let mark = 'none'
  if (on) mark = indeterminate && !checked ? DASH : CHECK
  return (
    <Box component="label" sx={{ position: 'relative', flex: 'none', display: 'inline-flex', width: 18, height: 18, cursor: 'pointer', '&::after': { content: '""', position: 'absolute', top: -15, left: -15, right: -15, bottom: -15 } }}>
      <Box
        ref={ref}
        component="input"
        type="checkbox"
        checked={checked}
        aria-label={label}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.checked)}
        sx={{
          appearance: 'none',
          WebkitAppearance: 'none',
          m: 0,
          width: 18,
          height: 18,
          boxSizing: 'border-box',
          borderRadius: '5px',
          border: `2px solid ${on ? colors.greenDark : colors.border}`,
          backgroundColor: on ? colors.greenDark : colors.white,
          backgroundImage: mark,
          backgroundSize: '14px 14px',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          cursor: 'pointer',
          '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 },
        }}
      />
    </Box>
  )
}

export function RowLead({ lead }: { lead: MediaLead }) {
  if (lead.kind === 'mark') return <Box sx={{ flex: 'none', display: 'inline-flex' }}>{lead.node}</Box>
  if (lead.kind === 'photo') {
    const size = lead.size ?? 56
    const box = { flex: 'none', display: 'block', width: size, height: size, borderRadius: `${lead.radius ?? PHOTO_RADIUS[size]}px`, backgroundColor: colors.backgroundSunken, overflow: 'hidden' } as const
    if (!lead.src) return <Box component="span" aria-hidden data-testid="media-lead-photo" sx={box} />
    return (
      <Box component="span" data-testid="media-lead-photo" sx={box}>
        <Box component="img" src={lead.src} alt={lead.alt ?? ''} sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />
      </Box>
    )
  }
  if (lead.kind === 'avatar') {
    const size = lead.size ?? 36
    const brand = lead.tone === 'brand'
    return (
      <Box
        component="span"
        aria-hidden
        data-testid="media-lead-avatar"
        sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size, height: size, borderRadius: '50%', backgroundColor: brand ? colors.greenDark : colors.backgroundSunken, color: brand ? colors.white : colors.textPrimary, fontFamily: bodyFont, fontSize: size === 32 ? 12 : 13, fontWeight: 700, lineHeight: 1 }}
      >
        {lead.initials}
      </Box>
    )
  }
  if (lead.kind === 'icon') {
    const size = lead.size ?? 38
    const look = { neutral: { bg: colors.backgroundSunken, fg: colors.textPrimary }, done: { bg: colors.greenLight, fg: colors.greenDark }, brand: { bg: colors.greenDark, fg: colors.white } }[lead.tone ?? 'neutral']
    return (
      <Box
        component="span"
        data-testid="media-lead-icon"
        sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size, height: size, borderRadius: lead.shape === 'round' ? '50%' : `${ICON_RADIUS[size]}px`, backgroundColor: look.bg, color: look.fg }}
      >
        <MaterialSymbol name={lead.icon} size={size === 46 ? 24 : 20} />
      </Box>
    )
  }
  return (
    <Box component="span" aria-hidden data-testid="media-lead-add" sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 46, height: 46, boxSizing: 'border-box', borderRadius: '13px', border: `2px dashed ${colors.border}`, color: colors.greenDark }}>
      <MaterialSymbol name="add" size={24} />
    </Box>
  )
}

interface BodyProps extends Pick<MediaRowProps, 'lead' | 'title' | 'titleTag' | 'titleTagWrap' | 'meta' | 'chips' | 'titleStyle' | 'metaSize' | 'density'> {
  ids: { title: string; meta: string; chips: string }
  /** Draw the lead (the table draws it in its own cell). */
  withLead?: boolean
  /** Overrides the title size in px. */
  titleSize?: number
}

/** The lead, title, meta and chips of a row. Shared by the list row and the table's first cell. */
export function RowBody({ lead, title, titleTag, titleTagWrap, meta, chips, titleStyle = 'row', metaSize = 12.5, ids, withLead = true, titleSize }: BodyProps) {
  const t = TITLE[titleStyle]
  return (
    <>
      {withLead && lead && <RowLead lead={lead} />}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: titleTagWrap ? '4px 8px' : '8px', flexWrap: titleTagWrap ? 'wrap' : 'nowrap', minWidth: 0 }}>
          <Box id={ids.title} sx={{ ...t, ...(titleTagWrap ? { maxWidth: '100%' } : {}), ...(titleSize ? { fontSize: titleSize } : {}), color: colors.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>{title}</Box>
          {titleTag && <Box component="span" sx={{ flex: 'none', display: 'inline-flex' }}>{titleTag}</Box>}
        </Box>
        {meta && (
          <Box id={ids.meta} sx={{ mt: '3px', fontFamily: bodyFont, fontSize: metaSize, fontWeight: 500, lineHeight: 1.3, color: colors.textSecondary, ...(titleTagWrap ? { overflowWrap: 'anywhere' } : { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }), '& b, & strong': { fontWeight: 700 } }}>{meta}</Box>
        )}
        {chips && <Box id={ids.chips} sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', mt: '6px' }}>{chips}</Box>}
      </Box>
    </>
  )
}

interface OverlayProps extends Pick<MediaRowProps, 'href' | 'linkComponent' | 'onClick' | 'accessibleName'> {
  ids: { title: string; meta: string; chips: string }
  has: { meta: boolean; chips: boolean }
  current?: boolean
}

/** The whole-row link or button, stretched over the row so buttons inside the row are not nested in it. */
export function RowOverlay({ href, linkComponent, onClick, accessibleName, ids, has, current }: OverlayProps) {
  if (!href && !onClick) return null
  const labelledby = [ids.title, has.meta ? ids.meta : '', has.chips ? ids.chips : ''].filter(Boolean).join(' ')
  const common = {
    'aria-label': accessibleName,
    'aria-labelledby': accessibleName ? undefined : labelledby,
    'aria-current': current ? ('true' as const) : undefined,
    'data-testid': 'media-row-link',
    sx: {
      position: 'absolute',
      inset: 0,
      zIndex: 0,
      display: 'block',
      border: 0,
      m: 0,
      p: 0,
      background: 'transparent',
      cursor: 'pointer',
      textDecoration: 'none',
      color: 'inherit',
      borderRadius: 'inherit',
      '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '-2px' },
    },
  }
  if (href) {
    const Link = linkComponent ?? 'a'
    return <Box component={Link} href={href} {...common} />
  }
  return <Box component="button" type="button" onClick={onClick} {...common} />
}

/** A divided list row: a leading picture, a title with an optional tag, a meta line, chips and trailing content. */
export function MediaRow({
  lead,
  title,
  titleTag,
  titleTagWrap,
  meta,
  chips,
  trailing,
  chevron = false,
  href,
  linkComponent,
  onClick,
  selected = false,
  density = 'regular',
  separated = false,
  titleStyle = 'row',
  metaSize = 12.5,
  select,
  accessibleName,
  component = 'div',
}: MediaRowProps) {
  const uid = useId()
  const ids = { title: `${uid}-t`, meta: `${uid}-m`, chips: `${uid}-c` }
  const interactive = Boolean(href || onClick)
  const compact = density === 'compact'
  const shop = titleStyle === 'shop'
  const activity = titleStyle === 'activity'
  const gap = compact ? spacing.base : spacing.basePlus
  let py = '12px'
  if (shop && !compact) py = '14px'
  if (activity) py = '11px'
  const px = compact ? `${spacing.basePlus}px` : `${spacing.lgPlus}px`
  return (
    <Box
      component={component}
      data-testid="media-row"
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: `${gap}px`,
        boxSizing: 'border-box',
        py,
        px,
        listStyle: 'none',
        backgroundColor: selected ? colors.greenLight : colors.white,
        boxShadow: selected ? `inset 3px 0 0 ${colors.green}` : 'none',
        ...(separated
          ? { border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px` }
          : { '&:not(:first-of-type)': { borderTop: `1px solid ${colors.divider}` } }),
        ...(interactive && !selected ? { '&:hover': { backgroundColor: colors.background } } : {}),
      }}
    >
      <RowOverlay href={href} linkComponent={linkComponent} onClick={onClick} accessibleName={accessibleName} ids={ids} has={{ meta: Boolean(meta), chips: Boolean(chips) }} current={interactive && selected} />
      {select && (
        <Box sx={{ position: 'relative', zIndex: 1, flex: 'none', display: 'inline-flex' }}>
          <RowCheckbox checked={select.checked} label={select.label} onChange={select.onChange} />
        </Box>
      )}
      <RowBody lead={lead} title={title} titleTag={titleTag} titleTagWrap={titleTagWrap} meta={meta} chips={chips} titleStyle={titleStyle} titleSize={shop && compact ? 14.5 : undefined} metaSize={metaSize} ids={ids} />
      {trailing && (
        <Box sx={{ position: 'relative', zIndex: 1, flex: 'none', display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, pointerEvents: interactive ? 'none' : 'auto', [`& ${CONTROLS}`]: { pointerEvents: 'auto' } }}>
          {trailing}
        </Box>
      )}
      {chevron && (
        <Box component="span" sx={{ position: 'relative', zIndex: 1, flex: 'none', display: 'inline-flex', color: colors.textTertiary, pointerEvents: 'none' }}>
          <MaterialSymbol name="chevron_right" size={22} />
        </Box>
      )}
    </Box>
  )
}

/** The 34 px round "more" button at the end of a row. It has a 48 px hit area and announces a menu. */
export function MediaRowMenuButton({ label, onClick, expanded, icon = 'more_horiz' }: MediaRowMenuButtonProps) {
  return (
    <Box
      component="button"
      type="button"
      aria-label={label}
      aria-haspopup="menu"
      aria-expanded={expanded}
      onClick={onClick}
      sx={{
        position: 'relative',
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 34,
        height: 34,
        p: 0,
        border: 0,
        borderRadius: '50%',
        background: 'transparent',
        color: colors.textPrimary,
        cursor: 'pointer',
        '&::after': { content: '""', position: 'absolute', top: -7, left: -7, right: -7, bottom: -7 },
        '&:hover': { backgroundColor: colors.backgroundSunken },
        '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 1 },
      }}
    >
      <MaterialSymbol name={icon} size={19} />
    </Box>
  )
}

export { visuallyHidden }
export default MediaRow





