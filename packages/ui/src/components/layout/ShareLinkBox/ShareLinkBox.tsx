import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton/MitumbaPrimaryButton'
import type { ShareLinkBoxProps } from './ShareLinkBox.types'

const { colors, spacing, radius } = tokens
const { textStyles, fontFamilies, fontWeights } = tokens.typography

/*
 * Values from the chosen design (round2 shop-open) as plain dimensions, because no token has them:
 * the label's line height is 1 (`caption` is 1.4), the buttons' text is 14.5 px (`label` is 14), their
 * horizontal padding is 22 px and the gap between icon and text is 9 px.
 */
const BUTTON_TEXT = 14.5
const BUTTON_PADDING = 22
const BUTTON_ICON_GAP = 9

const visuallyHidden = {
  position: 'absolute',
  width: 1,
  height: 1,
  p: 0,
  m: '-1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
} as const

/** Selects the text of an element so it can be copied by hand. */
function selectText(el: HTMLElement) {
  const selection = window.getSelection()
  if (!selection) return
  const range = document.createRange()
  range.selectNodeContents(el)
  selection.removeAllRanges()
  selection.addRange(range)
}

/**
 * Shows an address (the shop's public link) with Copy and Share buttons. The address is selectable text.
 * Copy writes it to the clipboard and announces `copiedAnnouncement` in a polite live region; if the clipboard
 * is blocked the text is selected so it can be copied by hand.
 */
export function ShareLinkBox({ label, url, copyLabel, shareLabel, copiedAnnouncement, onCopy, onShare }: ShareLinkBoxProps) {
  const linkRef = React.useRef<HTMLSpanElement>(null)
  const [announcement, setAnnouncement] = React.useState('')
  const canShare = !!onShare || (typeof navigator !== 'undefined' && typeof navigator.share === 'function')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setAnnouncement('')
      // A fresh text node each time, so repeated copies are announced again.
      window.setTimeout(() => setAnnouncement(copiedAnnouncement), 30)
      onCopy?.()
    } catch {
      if (linkRef.current) selectText(linkRef.current)
    }
  }

  const share = () => {
    if (onShare) onShare()
    else navigator.share({ url }).catch(() => {})
  }

  const pill = { flex: 1, px: `${BUTTON_PADDING}px`, gap: `${BUTTON_ICON_GAP}px`, fontSize: BUTTON_TEXT, fontFamily: fontFamilies.body }

  return (
    <Box
      sx={{
        display: 'grid',
        gap: `${spacing.mdPlus}px`,
        p: `${spacing.basePlus}px ${spacing.lg}px`,
        borderRadius: `${radius.xl}px`,
        bgcolor: colors.background,
        border: `1px solid ${colors.divider}`,
      }}
    >
      <Box component="span" sx={{ fontFamily: textStyles.caption.fontFamily, fontSize: textStyles.caption.fontSize, fontWeight: fontWeights.bold, lineHeight: 1, color: colors.textSecondary }}>
        {label}
      </Box>
      <Box
        component="span"
        ref={linkRef}
        sx={{
          fontFamily: textStyles.button.fontFamily,
          fontSize: textStyles.bodyLg.fontSize,
          [`@media (min-width:${tokens.breakpoints.md}px)`]: { fontSize: textStyles.button.fontSize },
          fontWeight: fontWeights.bold,
          lineHeight: 1.3,
          color: colors.textPrimary,
          wordBreak: 'break-all',
          userSelect: 'text',
        }}
      >
        {url}
      </Box>
      <Box sx={{ display: 'flex', gap: `${spacing.mdPlus}px` }}>
        <MitumbaPrimaryButton
          variant="outline"
          height={42}
          label={copyLabel}
          icon={<MaterialSymbol name="content_copy" size={20} />}
          onClick={copy}
          sx={pill}
        />
        {canShare && (
          <MitumbaPrimaryButton variant="outline" height={42} label={shareLabel} icon={<MaterialSymbol name="share" size={20} />} onClick={share} sx={pill} />
        )}
      </Box>
      <Box role="status" aria-live="polite" sx={visuallyHidden}>
        {announcement}
      </Box>
    </Box>
  )
}

export default ShareLinkBox