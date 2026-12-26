import React from 'react'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import CircularProgress from '@mui/material/CircularProgress'
import Slide from '@mui/material/Slide'
import type { TransitionProps } from '@mui/material/transitions'
import CloseIcon from '@mui/icons-material/Close'
import useMediaQuery from '@mui/material/useMediaQuery'
import { alpha, useTheme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { DrawerPanel, SplitPanel, TallSheetPanel } from './MitumbaModalPanels'
import type { MitumbaModalProps } from './MitumbaModal.types'

let modalIdCounter = 0

// eslint-disable-next-line prefer-arrow-callback
const SlideUp = React.forwardRef(function SlideUp(
  props: TransitionProps & { children: React.ReactElement },
  ref: React.Ref<unknown>,
) {
  // eslint-disable-next-line react/jsx-props-no-spreading
  return <Slide direction="up" ref={ref} {...props} />
})

/**
 * Universal modal base — all modals in the app extend this.
 * Desktop: centered dialog with backdrop blur.
 * Mobile (<600px): full-width bottom sheet that slides up.
 */
export function MitumbaModal(props: MitumbaModalProps) {
  const {
  open,
  onClose,
  title,
  subtitle,
  children,
  actions,
  maxWidth = 500,
  showClose = true,
  closeOnBackdrop = true,
  loading = false,
  titleLevel,
  presentation = 'dialog',
  closeLabel = 'Close modal',
  roomy = false,
  scrimOpacity = 0.4,
  } = props
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const baseId = React.useMemo(() => {
    modalIdCounter += 1
    return `mitumba-modal-${modalIdCounter}`
  }, [])
  const titleId = `${baseId}-title`
    const descriptionId = `${baseId}-description`
  const belowMd = useMediaQuery(theme.breakpoints.down('md'))
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  // `auto` is decided when the modal opens and does not change while it is open.
  const [openAsSheet, setOpenAsSheet] = React.useState<boolean | null>(null)
  React.useEffect(() => {
    setOpenAsSheet(open ? (previous) => previous ?? belowMd : null)
  }, [open, belowMd])
  let sheet = presentation === 'sheet' || (presentation === 'drawer' && isMobile)
  if (presentation === 'auto') sheet = openAsSheet ?? belowMd
  const [paperEl, setPaperEl] = React.useState<HTMLElement | null>(null)
  // The page behind a sheet is inert while it is open.
  React.useEffect(() => {
    if (!sheet || !open || !paperEl) return undefined
    const root = Array.from(document.body.children).find((el) => el.contains(paperEl))
    const changed: Element[] = []
    Array.from(document.body.children).forEach((el) => {
      if (el !== root && !el.hasAttribute('inert') && el.tagName !== 'SCRIPT') {
        el.setAttribute('inert', '')
        changed.push(el)
      }
    })
    return () => changed.forEach((el) => el.removeAttribute('inert'))
  }, [sheet, open, paperEl])

  /* eslint-disable react/jsx-props-no-spreading */
  if (presentation === 'drawer' && !isMobile) return <DrawerPanel {...props} />
  if (presentation === 'tallSheet') return <TallSheetPanel {...props} />
  if (presentation === 'split') return <SplitPanel {...props} />
  /* eslint-enable react/jsx-props-no-spreading */

  if (sheet) {
    const closeSheet = (_event: unknown, reason?: string) => {
      if (reason === 'backdropClick' && !closeOnBackdrop) return
      onClose()
    }
    return (
      <Dialog
        open={open}
        onClose={closeSheet}
        aria-labelledby={titleId}
        aria-describedby={subtitle ? descriptionId : undefined}
        TransitionComponent={SlideUp}
        transitionDuration={reducedMotion ? 0 : 200}
        sx={{ '& .MuiDialog-container': { alignItems: 'flex-end' } }}
        slotProps={{ backdrop: { sx: { backgroundColor: alpha(tokens.colors.backgroundDark, scrimOpacity) } } }}
        PaperProps={{
          ref: setPaperEl,
          sx: {
            m: 0,
            width: '100%',
            maxWidth: 'none',
            maxHeight: 640,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            gap: `${tokens.spacing.basePlus}px`,
            p: `${tokens.spacing.base}px ${tokens.spacing.lgPlus}px ${roomy ? tokens.spacing.xl : tokens.spacing.lgPlus}px`,
            borderRadius: `${tokens.radius.xxl}px ${tokens.radius.xxl}px 0 0`,
            boxShadow: 'none',
            backgroundColor: tokens.colors.surface,
            backgroundImage: 'none',
            overflow: 'hidden',
          },
        }}
      >
        {/* The handle is decoration. The chosen design rounds it at 3 px (`xs` is 4), so a plain dimension. */}
        <Box aria-hidden data-testid="sheet-handle" sx={{ alignSelf: 'center', flex: 'none', width: 40, height: 5, borderRadius: '3px', bgcolor: tokens.colors.border }} />
        <Box sx={{ flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${tokens.spacing.base}px` }}>
          <Box sx={{ minWidth: 0 }}>
            <SemanticTitle
              titleLevel={titleLevel}
              id={titleId}
              sx={{
                // The chosen sheets draw the title at 22 px (`headlineSm` is 24): a plain dimension.
                fontFamily: tokens.typography.fontFamilies.heading,
                fontSize: 22,
                fontWeight: tokens.typography.fontWeights.extrabold,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                color: tokens.colors.textPrimary,
                m: 0,
              }}
            >
              {title}
            </SemanticTitle>
            {subtitle && (
              <Typography id={descriptionId} sx={{ ...tokens.typography.textStyles.bodySm, color: tokens.colors.textSecondary, mt: '4px' }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          {showClose && (
            <IconButton
              aria-label={closeLabel}
              onClick={onClose}
              disableRipple
              sx={{
                flex: 'none',
                // A 48 px hit area around the 24 px icon, with margins that keep the drawn layout.
                width: 48,
                height: 48,
                m: '-12px',
                p: 0,
                color: tokens.colors.textSecondary,
                '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 },
              }}
            >
              <MaterialSymbol name="close" size={24} />
            </IconButton>
          )}
        </Box>
        <Box sx={{ flex: '0 1 auto', minHeight: 0, overflowY: 'auto', position: 'relative' }}>
          {children}
          {loading && (
            <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
              <CircularProgress size={28} sx={{ color: tokens.colors.green }} />
            </Box>
          )}
        </Box>
        {actions && <Box sx={{ flex: 'none', display: 'grid', gap: `${tokens.spacing.base}px` }}>{actions}</Box>}
      </Dialog>
    )
  }
  return (
    <Dialog
      open={open}
      onClose={closeOnBackdrop ? onClose : undefined}
      fullScreen={isMobile}
      aria-labelledby={titleId}
      aria-describedby={subtitle ? descriptionId : undefined}
      TransitionComponent={isMobile ? SlideUp : undefined}
      slotProps={{
        backdrop: {
          sx: { backgroundColor: 'rgba(0, 0, 0, 0.45)', backdropFilter: 'blur(4px)' },
        },
      }}
      PaperProps={{
        sx: {
          ...(isMobile
            ? {
                borderRadius: 0,
                borderTopLeftRadius: `${tokens.radius.xl}px`,
                borderTopRightRadius: `${tokens.radius.xl}px`,
                position: 'fixed',
                bottom: 0,
                m: 0,
                maxHeight: '92vh',
                width: '100%',
              }
            : {
                borderRadius: `${tokens.radius.xl}px`,
                maxWidth,
                width: '100%',
                m: `${tokens.spacing.lg}px`,
              }),
          boxShadow: tokens.shadows.deep,
          backgroundColor: tokens.colors.surface,
          backgroundImage: 'none',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      {/* Drag handle — mobile only */}
      {isMobile && (
        <Box sx={{ display: 'flex', justifyContent: 'center', pt: `${tokens.spacing.sm}px` }}>
          <Box
            sx={{
              width: 36,
              height: 4,
              borderRadius: tokens.radius.full,
              bgcolor: tokens.colors.divider,
            }}
          />
        </Box>
      )}

      {/* Header */}
      <DialogTitle
        component="div"
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          px: 3,
          pt: isMobile ? 2 : 3,
          pb: 1,
        }}
      >
        <Box sx={{ flex: 1, mr: showClose ? 1 : 0 }}>
          <SemanticTitle
            titleLevel={titleLevel}
            id={titleId}
            sx={{
              fontSize: tokens.typography.fontSizes.lg,
              fontWeight: tokens.typography.fontWeights.bold,
              color: tokens.colors.textPrimary,
              lineHeight: 1.2,
              m: 0,
            }}
          >
            {title}
          </SemanticTitle>
          {subtitle && (
            <Typography
              id={descriptionId}
              sx={{
                fontSize: tokens.typography.fontSizes.sm,
                color: tokens.colors.textSecondary,
                mt: '4px',
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>
        {showClose && (
          <IconButton
            aria-label={closeLabel}
            onClick={onClose}
            sx={{
              color: tokens.colors.textDisabled,
              backgroundColor: tokens.colors.background,
              p: 0.75,
              transition: tokens.motion.transitions.interaction,
              '&:hover': {
                color: tokens.colors.error,
                backgroundColor: tokens.colors.errorLight,
                transform: 'rotate(90deg)',
              },
            }}
          >
            <CloseIcon sx={{ fontSize: 18 }} />
          </IconButton>
        )}
      </DialogTitle>

      {/* Body — scrollable */}
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          px: 3,
          py: 2,
          position: 'relative',
        }}
      >
        {children}

        {/* Loading overlay */}
        {loading && (
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              bgcolor: 'rgba(255,255,255,0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              borderRadius: `${tokens.radius.md}px`,
            }}
          >
            <CircularProgress size={28} sx={{ color: tokens.colors.green }} />
          </Box>
        )}
      </Box>

      {/* Footer */}
      {actions && (
        <Box
          sx={{
            px: 3,
            py: 2,
            borderTop: `1px solid ${tokens.colors.divider}`,
            display: 'flex',
            gap: `${tokens.spacing.base}px`,
            justifyContent: 'flex-end',
          }}
        >
          {actions}
        </Box>
      )}
    </Dialog>
  )
}

export default MitumbaModal
