import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'

const { colors, typography } = tokens

/** Below this width the shell panels are bottom sheets and the header is the phone bar. */
export const PHONE_QUERY = '(max-width:767.95px)'

export const heading = typography.fontFamilies.heading
export const bodyFont = typography.fontFamilies.body

/** Props that make an element a link through the app's link component (default `a`). */
export function linkAttrs(href: string, linkComponent?: React.ElementType) {
  return { component: linkComponent ?? 'a', href } as const
}

/** The focus ring every shell control shares. */
export const focusRing = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

export interface IconButtonProps {
  label: string
  icon: string
  onClick?: () => void
  expanded?: boolean
  haspopup?: 'dialog' | 'menu' | 'listbox'
  controls?: string
  children?: React.ReactNode
}

/** A 44 px round icon button, the size of the header icons in the chosen shell. */
export const ShellIconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function ShellIconButton(
  { label, icon, onClick, expanded, haspopup, controls, children },
  ref,
) {
  return (
    <Box
      ref={ref}
      component="button"
      type="button"
      aria-label={label}
      aria-haspopup={haspopup}
      aria-expanded={expanded}
      aria-controls={controls}
      onClick={onClick}
      sx={{
        position: 'relative',
        width: 44,
        height: 44,
        flex: 'none',
        display: 'grid',
        placeItems: 'center',
        m: 0,
        p: 0,
        border: 0,
        borderRadius: '50%',
        bgcolor: 'transparent',
        color: colors.textPrimary,
        cursor: 'pointer',
        '&:hover': { bgcolor: colors.background },
        '&:focus-visible': focusRing,
      }}
    >
      <MaterialSymbol name={icon} size={24} />
      {children}
    </Box>
  )
})
