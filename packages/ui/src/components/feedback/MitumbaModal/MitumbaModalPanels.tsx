import React from 'react'
import Dialog from '@mui/material/Dialog'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Slide from '@mui/material/Slide'
import useMediaQuery from '@mui/material/useMediaQuery'
import type { TransitionProps } from '@mui/material/transitions'
import { alpha, useTheme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import type { MitumbaModalProps } from './MitumbaModal.types'

const { colors, spacing, radius, shadows, typography } = tokens

/*
 * Values from the chosen designs as plain dimensions: the tall sheet and the split dialog round at 22 px (`dialog` is 26),
 * the handle is 40 x 5 px with a 3 px radius, and the close buttons draw 36 px with a 48 px target.
 */

const NORMAL_MS = parseInt(tokens.motion.durations.normal, 10)
let panelIdCounter = 0

// eslint-disable-next-line prefer-arrow-callback
const SlideLeft = React.forwardRef(function SlideLeft(props: TransitionProps & { children: React.ReactElement }, ref: React.Ref<unknown>) {
  // eslint-disable-next-line react/jsx-props-no-spreading
  return <Slide direction="left" ref={ref} {...props} />
})
// eslint-disable-next-line prefer-arrow-callback
const SlideUp = React.forwardRef(function SlideUp(props: TransitionProps & { children: React.ReactElement }, ref: React.Ref<unknown>) {
  // eslint-disable-next-line react/jsx-props-no-spreading
  return <Slide direction="up" ref={ref} {...props} />
})

/** The page behind a modal panel is inert while it is open. */
function useInertPage(open: boolean, paperEl: HTMLElement | null) {
  React.useEffect(() => {
    if (!open || !paperEl) return undefined
    const root = Array.from(document.body.children).find((el) => el.contains(paperEl))
    const changed: Element[] = []
    Array.from(document.body.children).forEach((el) => {
      if (el !== root && !el.hasAttribute('inert') && el.tagName !== 'SCRIPT') {
        el.setAttribute('inert', '')
        changed.push(el)
      }
    })
    return () => changed.forEach((el) => el.removeAttribute('inert'))
  }, [open, paperEl])
}

function usePanelIds() {
  const id = React.useMemo(() => {
    panelIdCounter += 1
    return `mitumba-panel-${panelIdCounter}`
  }, [])
  return { titleId: `${id}-title`, descriptionId: `${id}-description` }
}

/** A close button that draws 36 px and keeps a 48 px target. */
function PanelClose({ onClose, label, style }: { onClose: () => void; label: string; style?: React.CSSProperties }) {
  return (
    <IconButton
      aria-label={label}
      onClick={onClose}
      disableRipple
      style={style}
      sx={{
        flex: 'none',
        position: 'relative',
        width: 36,
        height: 36,
        p: 0,
        color: colors.textPrimary,
        borderRadius: `${radius.full}px`,
        '&::after': { content: '""', position: 'absolute', inset: -6 },
        '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 },
      }}
    >
      <MaterialSymbol name="close" size={20} />
    </IconButton>
  )
}

type PanelProps = MitumbaModalProps

/** A panel from the right edge: a record's details over a list. */
export function DrawerPanel({
  open,
  onClose,
  title,
  children,
  actions,
  drawerWidth = 440,
  hideTitle = false,
  ariaLabel,
  headerContent,
  showClose = true,
  closeOnBackdrop = true,
  closeLabel = 'Close modal',
  scrimOpacity = 0.36,
  titleLevel,
}: PanelProps) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const { titleId } = usePanelIds()
  const [paperEl, setPaperEl] = React.useState<HTMLElement | null>(null)
  useInertPage(open, paperEl)
  return (
    <Dialog
      open={open}
      onClose={closeOnBackdrop ? onClose : undefined}
      TransitionComponent={SlideLeft}
      transitionDuration={reducedMotion ? 0 : NORMAL_MS}
      sx={{ '& .MuiDialog-container': { justifyContent: 'flex-end', alignItems: 'stretch' } }}
      slotProps={{ backdrop: { sx: { backgroundColor: alpha(colors.backgroundDark, scrimOpacity) } } }}
      PaperProps={{
        ref: setPaperEl,
        'aria-labelledby': hideTitle ? undefined : titleId,
        'aria-label': hideTitle ? (ariaLabel ?? title) : undefined,
        sx: {
          m: 0,
          width: drawerWidth,
          maxWidth: '100%',
          height: '100%',
          maxHeight: 'none',
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateRows: 'auto minmax(0, 1fr) auto',
          alignContent: 'start',
          gap: `${spacing.lg}px`,
          p: `${spacing.xl}px ${spacing.xxl}px`,
          borderRadius: 0,
          boxShadow: shadows.drawer,
          backgroundColor: colors.white,
          backgroundImage: 'none',
          overflow: 'hidden',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px` }}>
        <Box sx={{ minWidth: 0 }}>
          {headerContent}
          {!hideTitle && (
            <SemanticTitle titleLevel={titleLevel} id={titleId} sx={{ ...typography.textStyles.titleSm, m: 0, color: colors.textPrimary }}>
              {title}
            </SemanticTitle>
          )}
        </Box>
        {showClose && <PanelClose onClose={onClose} label={closeLabel} />}
      </Box>
      <Box sx={{ minHeight: 0, overflowY: 'auto', display: 'grid', gap: `${spacing.lg}px`, alignContent: 'start' }}>{children}</Box>
      {actions && <Box sx={{ display: 'grid', gap: `${spacing.base}px` }}>{actions}</Box>}
    </Dialog>
  )
}

/** A tall bottom sheet on the page background, closed by dragging its handle down or pressing it. */
export function TallSheetPanel({
  open,
  onClose,
  title,
  children,
  actions,
  topOffset = 70,
  hideTitle = false,
  surface = 'white',
  ariaLabel,
  closeOnBackdrop = true,
  closeLabel = 'Close',
  scrimOpacity = 0.35,
  titleLevel,
}: PanelProps) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const { titleId } = usePanelIds()
  const [paperEl, setPaperEl] = React.useState<HTMLElement | null>(null)
  const [drag, setDrag] = React.useState(0)
  const gesture = React.useRef<{ startY: number; moved: boolean } | null>(null)
  const justDragged = React.useRef(false)
  useInertPage(open, paperEl)

  const onPointerDown = (e: React.PointerEvent) => {
    gesture.current = { startY: e.clientY, moved: false }
    justDragged.current = false
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const g = gesture.current
    if (!g) return
    const dy = Math.max(0, e.clientY - g.startY)
    if (dy > 4) g.moved = true
    if (g.moved) setDrag(dy)
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const g = gesture.current
    gesture.current = null
    if (!g || !g.moved) return
    justDragged.current = true
    const height = paperEl?.getBoundingClientRect().height || 1
    const dy = Math.max(0, e.clientY - g.startY)
    setDrag(0)
    // A drag under 30% of the sheet's height snaps back.
    if (dy > height * 0.3) onClose()
  }

  return (
    <Dialog
      open={open}
      onClose={closeOnBackdrop ? onClose : undefined}
      TransitionComponent={SlideUp}
      transitionDuration={reducedMotion ? 0 : NORMAL_MS}
      sx={{ '& .MuiDialog-container': { alignItems: 'flex-end' } }}
      slotProps={{ backdrop: { sx: { backgroundColor: alpha(colors.backgroundDark, scrimOpacity) } } }}
      PaperProps={{
        ref: setPaperEl,
        'aria-labelledby': hideTitle ? undefined : titleId,
        'aria-label': hideTitle ? (ariaLabel ?? title) : undefined,
        sx: {
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 0,
          top: topOffset,
          m: 0,
          width: '100%',
          maxWidth: 'none',
          maxHeight: 'none',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '22px 22px 0 0',
          boxShadow: 'none',
          backgroundColor: surface === 'background' ? colors.background : colors.white,
          backgroundImage: 'none',
          overflow: 'hidden',
          transform: drag ? `translateY(${drag}px)` : undefined,
          transition: drag || reducedMotion ? 'none' : 'transform 200ms ease',
        },
      }}
    >
      <Box
        component="button"
        type="button"
        aria-label={closeLabel}
        onClick={() => {
          if (justDragged.current) {
            justDragged.current = false
            return
          }
          onClose()
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          gesture.current = null
          setDrag(0)
        }}
        sx={{
          position: 'relative',
          flex: 'none',
          alignSelf: 'center',
          display: 'block',
          width: 40,
          height: 5,
          m: '10px auto 0',
          p: 0,
          border: 0,
          borderRadius: '3px',
          bgcolor: colors.border,
          cursor: 'grab',
          touchAction: 'none',
          // The 5 px handle has a 48 px target.
          '&::after': { content: '""', position: 'absolute', left: -24, right: -24, top: -22, bottom: -21 },
          '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 },
        }}
      />
      {!hideTitle && (
        <SemanticTitle titleLevel={titleLevel} id={titleId} sx={{ ...typography.textStyles.titleSm, m: 0, p: `${spacing.base}px ${spacing.lg}px 0`, color: colors.textPrimary }}>
          {title}
        </SemanticTitle>
      )}
      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          display: 'grid',
          gap: `${spacing.base}px`,
          alignContent: 'start',
          p: `${spacing.basePlus}px ${spacing.lg}px ${actions ? '96px' : `${spacing.lg}px`}`,
        }}
      >
        {children}
      </Box>
      {actions}
    </Dialog>
  )
}

/** A fixed-size dialog with two panes: a list beside a preview or an editor. Full screen, panes stacked, below 900 px. */
export function SplitPanel({
  open,
  onClose,
  title,
  split,
  ariaLabel,
  closeOnBackdrop = true,
  closeLabel = 'Close modal',
  scrimOpacity = 0.4,
  showClose = true,
}: PanelProps) {
  const theme = useTheme()
  const belowMd = useMediaQuery(theme.breakpoints.down('md'))
  const [paperEl, setPaperEl] = React.useState<HTMLElement | null>(null)
  useInertPage(open, paperEl)
  if (!split) return null
  const close = showClose && (
    <Box sx={{ position: 'absolute', top: spacing.base, right: spacing.base, zIndex: 2 }}>
      <PanelClose onClose={onClose} label={closeLabel} />
    </Box>
  )
  return (
    <Dialog
      open={open}
      onClose={closeOnBackdrop ? onClose : undefined}
      fullScreen={belowMd}
      slotProps={{ backdrop: { sx: { backgroundColor: alpha(colors.backgroundDark, scrimOpacity) } } }}
      PaperProps={{
        ref: setPaperEl,
        'aria-labelledby': undefined,
        'aria-label': ariaLabel ?? title,
        sx: belowMd
          ? { display: 'block', overflowY: 'auto', borderRadius: 0, backgroundColor: colors.background, backgroundImage: 'none' }
          : {
              position: 'relative',
              display: 'flex',
              m: `${spacing.lg}px`,
              width: split.width,
              maxWidth: `calc(100% - ${spacing.lg * 2}px)`,
              height: split.height,
              maxHeight: `calc(100% - ${spacing.lg * 2}px)`,
              boxSizing: 'border-box',
              borderRadius: '22px',
              boxShadow: shadows.dialogConsole,
              backgroundColor: colors.background,
              backgroundImage: 'none',
              overflow: 'hidden',
            },
      }}
    >
      {close}
      <Box
        sx={{
          flex: 'none',
          width: belowMd ? '100%' : split.startWidth,
          boxSizing: 'border-box',
          bgcolor: colors.white,
          borderRight: belowMd ? 0 : `1px solid ${colors.divider}`,
          overflowY: belowMd ? 'visible' : 'auto',
        }}
      >
        {split.start}
      </Box>
      <Box sx={{ flex: 1, minWidth: 0, bgcolor: colors.background, overflowY: belowMd ? 'visible' : 'auto' }}>{split.end}</Box>
    </Dialog>
  )
}
