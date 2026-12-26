import React, { useId, useRef } from 'react'
import Dialog from '@mui/material/Dialog'
import Slide from '@mui/material/Slide'
import IconButton from '@mui/material/IconButton'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import type { TransitionProps } from '@mui/material/transitions'
import { alpha, useTheme } from '@mui/material/styles'
import type { SxProps, Theme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { MitumbaBanner } from '../MitumbaBanner'
import type { HeadingLevel } from '../../../types/semantic'

const { colors, spacing, radius, shadows, typography } = tokens
const { fontFamilies } = typography

// eslint-disable-next-line prefer-arrow-callback
const SlideUp = React.forwardRef(function SlideUp(props: TransitionProps & { children: React.ReactElement }, ref: React.Ref<unknown>) {
  // eslint-disable-next-line react/jsx-props-no-spreading
  return <Slide direction="up" ref={ref} {...props} />
})

export interface DestructiveConfirmConsoleProps {
  open: boolean
  onClose: () => void
  title: string
  titleLevel?: HeadingLevel
  description: string
  /** The blockers, the typed-phrase field and the code field, already built by the dialog. */
  body: React.ReactNode
  children?: React.ReactNode
  error?: string
  dismissLabel: string
  confirmLabel: string
  canConfirm: boolean
  submitting: boolean
  onConfirm: () => void
  width: number
}

/*
 * Values from the chosen design as plain dimensions: the dialog's radius is 22 px (`dialog` is 26), its padding 24 px
 * (20 px 18 px as a sheet), the description is 13.5 px at line height 1.5, and the 22 px close icon keeps a 48 px target.
 */

/** The console's confirmation: a 22 px card on a laptop, a bottom sheet on a phone. */
export function DestructiveConfirmConsole({
  open,
  onClose,
  title,
  titleLevel = 2,
  description,
  body,
  children,
  error,
  dismissLabel,
  confirmLabel,
  canConfirm,
  submitting,
  onConfirm,
  width,
}: DestructiveConfirmConsoleProps) {
  const theme = useTheme()
  const phone = useMediaQuery(theme.breakpoints.down('sm'))
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const uid = useId().replace(/:/g, '')
  const titleId = `destructive-${uid}-title`
  const descriptionId = `destructive-${uid}-description`
  const content = useRef<HTMLDivElement | null>(null)
  const dismiss = useRef<HTMLSpanElement | null>(null)

  // Focus starts on the chosen (or first) choice in the content, or on dismiss when there is none.
  const focusStart = () => {
    const target =
      content.current?.querySelector<HTMLElement>('[role="radio"][tabindex="0"]') ??
      content.current?.querySelector<HTMLElement>('input:not([type="hidden"]), textarea, select, [role="radio"], button, a[href]') ??
      dismiss.current?.querySelector<HTMLElement>('button')
    target?.focus()
  }

  const handleClose = () => {
    if (!submitting) onClose()
  }

  const paper = phone
    ? {
        m: 0,
        width: '100%',
        maxWidth: 'none',
        boxSizing: 'border-box',
        borderRadius: `${radius.xxl}px ${radius.xxl}px 0 0`,
        boxShadow: 'none',
        backgroundColor: colors.white,
        backgroundImage: 'none',
        overflowY: 'auto',
        maxHeight: '92vh',
      }
    : {
        m: `${spacing.lg}px`,
        width,
        maxWidth: `calc(100% - ${spacing.lg * 2}px)`,
        boxSizing: 'border-box',
        borderRadius: '22px',
        boxShadow: shadows.dialogConsole,
        backgroundColor: colors.white,
        backgroundImage: 'none',
        overflowY: 'auto',
      }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      TransitionComponent={phone ? SlideUp : undefined}
      transitionDuration={reducedMotion ? 0 : undefined}
      TransitionProps={{ onEntered: focusStart }}
      sx={phone ? { '& .MuiDialog-container': { alignItems: 'flex-end' } } : undefined}
      slotProps={{ backdrop: { sx: { backgroundColor: alpha(colors.backgroundDark, 0.4) } } }}
      PaperProps={{ role: 'alertdialog', sx: paper }}
    >
      {phone && <Box aria-hidden sx={{ width: 40, height: 5, borderRadius: '3px', bgcolor: colors.border, m: '10px auto 0' }} />}
      <Box sx={{ p: phone ? '20px 18px' : `${spacing.xxl}px` }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: `${spacing.base}px` }}>
          <SemanticTitle titleLevel={titleLevel} id={titleId} sx={{ ...typography.textStyles.title, m: 0, color: colors.textPrimary }}>
            {title}
          </SemanticTitle>
          {!phone && (
            <IconButton
              aria-label="Close"
              onClick={handleClose}
              disableRipple
              sx={{
                flex: 'none',
                width: 48,
                height: 48,
                m: '-13px -13px 0 0',
                p: 0,
                color: colors.textSecondary,
                '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 },
              }}
            >
              <MaterialSymbol name="close" size={22} />
            </IconButton>
          )}
        </Box>
        <Box id={descriptionId} sx={{ mt: `${spacing.md}px`, fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 500, lineHeight: 1.5, color: colors.textSecondary }}>
          {description}
        </Box>
        {body && <Box sx={{ mt: `${spacing.lg}px`, display: 'grid', gap: `${spacing.base}px` }}>{body}</Box>}
        {children != null && (
          <Box ref={content} sx={{ mt: `${spacing.lg}px` }}>
            {children}
          </Box>
        )}
        {error && (
          <Box sx={{ mt: `${spacing.basePlus}px` }}>
            <MitumbaBanner appearance="strip" severity="error">
              {error}
            </MitumbaBanner>
          </Box>
        )}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: `${spacing.mdPlus}px`, mt: '18px' }}>
          <Box component="span" ref={dismiss} sx={{ display: 'inline-flex', flex: phone ? 1 : undefined, '& > *': phone ? { flex: 1 } : undefined }}>
            <MitumbaPrimaryButton variant="ghost" height={44} label={dismissLabel} onClick={onClose} disabled={submitting} />
          </Box>
          <Box component="span" sx={{ display: 'inline-flex', flex: phone ? 1 : undefined, '& > *': phone ? { flex: 1 } : undefined }}>
            <MitumbaPrimaryButton variant="destructive" height={44} label={confirmLabel} onClick={onConfirm} disabled={!canConfirm} loading={submitting} />
          </Box>
        </Box>
      </Box>
    </Dialog>
  )
}

export default DestructiveConfirmConsole
