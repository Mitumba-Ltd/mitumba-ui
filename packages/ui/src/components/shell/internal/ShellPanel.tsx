import React, { useId } from 'react'
import Box from '@mui/material/Box'
import Popover from '@mui/material/Popover'
import Drawer from '@mui/material/Drawer'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { PHONE_QUERY, heading, focusRing } from './shared'

const { colors, radius, shadows, spacing } = tokens

export interface ShellPanelProps {
  open: boolean
  onClose: () => void
  /** The button the popover hangs from. Without one, or on a phone, the panel is a bottom sheet. */
  anchorEl?: HTMLElement | null
  /** The accessible name of the dialog. */
  label: string
  /** Laptop width in px. */
  width: number
  /** Where the popover aligns to its anchor. */
  align?: 'left' | 'right'
  /** A visible title on a sheet (default: the label). `null` shows none, for content that has its own heading. */
  title?: React.ReactNode | null
  closeLabel?: string
  /** Remove the 8 px inner padding (a panel that draws its own rows to the edge). */
  flush?: boolean
  /** `aria-describedby` of the dialog: the id of a description inside the panel. */
  describedBy?: string
  /** On a sheet, draw no title and close row of its own: the content draws them (a title row with the close control in it). */
  contentOwnsHeader?: boolean
  /** Keep focus where it is (the search panel keeps it in the field). */
  keepFocus?: boolean
  children: React.ReactNode
}

/**
 * The surface under the shell's header panels: a popover on a laptop, a bottom sheet on a phone.
 * It is a labelled `dialog`; Escape and an outside click close it.
 */
export function ShellPanel({
  open, onClose, anchorEl, label, width, align = 'right', title, closeLabel = 'Close', flush, keepFocus, describedBy, contentOwnsHeader, children,
}: ShellPanelProps) {
  const phone = useMediaQuery(PHONE_QUERY)
  const titleId = useId()
  const sheet = phone || !anchorEl
  if (sheet) {
    return (
      <Drawer
        anchor="bottom"
        open={open}
        onClose={onClose}
        ModalProps={{ disableAutoFocus: keepFocus, disableEnforceFocus: keepFocus }}
        PaperProps={{
          role: 'dialog',
          'aria-label': label,
          'aria-describedby': describedBy,
          sx: {
            maxHeight: '86%',
            borderRadius: `${radius.cardLg}px ${radius.cardLg}px 0 0`,
            boxShadow: shadows.bottomSheet,
            px: `${spacing.lg}px`,
            pt: `${spacing.mdPlus}px`,
            pb: `${spacing.xxlPlus}px`,
          },
        }}
      >
        <Box aria-hidden sx={{ width: 40, height: 4, borderRadius: `${radius.xxs}px`, bgcolor: colors.border, mx: 'auto', mb: `${spacing.base}px`, flex: 'none' }} />
        {contentOwnsHeader ? null : <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: `${spacing.sm}px`, flex: 'none' }}>
          {title === null ? <span /> : (
            <Box id={titleId} component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: 19, lineHeight: 1.2 }}>
              {title ?? label}
            </Box>
          )}
          <Box
            component="button"
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            sx={{ width: 44, height: 44, display: 'grid', placeItems: 'center', border: 0, bgcolor: 'transparent', borderRadius: '50%', cursor: 'pointer', color: colors.textPrimary, '&:focus-visible': focusRing }}
          >
            <MaterialSymbol name="close" size={24} />
          </Box>
        </Box>}
        <Box sx={{ overflowY: 'auto', minHeight: 0 }}>{children}</Box>
      </Drawer>
    )
  }
  return (
    <Popover
      open={open}
      onClose={onClose}
      anchorEl={anchorEl}
      anchorOrigin={{ vertical: 'bottom', horizontal: align }}
      transformOrigin={{ vertical: 'top', horizontal: align }}
      marginThreshold={12}
      disableAutoFocus={keepFocus}
      disableEnforceFocus={keepFocus}
      slotProps={{
        paper: {
          role: 'dialog',
          'aria-label': label,
          'aria-describedby': describedBy,
          sx: {
            mt: `${spacing.md}px`,
            width,
            maxWidth: 'calc(100vw - 24px)',
            maxHeight: 'calc(100vh - 96px)',
            p: flush ? 0 : `${spacing.md}px`,
            borderRadius: `${radius.xl}px`,
            boxShadow: shadows.deep,
            border: `1px solid ${colors.divider}`,
            boxSizing: 'border-box',
          },
        },
      }}
    >
      {children}
    </Popover>
  )
}
