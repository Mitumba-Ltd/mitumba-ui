/* eslint-disable react/jsx-props-no-spreading */
import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import { focusRing } from '../../shell/internal/shared'
import type { SignInOverPageProps } from './SignInOverPage.types'

const { colors, radius, shadows, sizes, spacing, typography, zIndex } = tokens
const { heading, body } = typography.fontFamilies
/**
 * `inert` is set through the DOM so one code path is correct under React 18 (which warns about a boolean `inert` prop)
 * and React 19 (which drops `inert=""` as false). The attribute survives re-renders because React does not manage it.
 */
const makeInert = (node: HTMLElement | null) => { if (node) node.setAttribute('inert', '') }

/**
 * The chosen signed-out state of a private page (`ac-st-out`): the page itself, dimmed and not usable, with one sign-in card over it.
 * On a laptop the card is a centred 420 px dialog with the icon at the left; on a phone it is a sheet at the bottom with a handle,
 * the title, an optional close button and a full-width Sign in. The page stays in the reading order for context but is `inert`.
 */
export function SignInOverPage({ children, title, subtitle, action, icon, titleLevel = 2, onClose, closeLabel, linkComponent, minHeight }: SignInOverPageProps) {
  const titleId = useId()
  const actionProps = action.href ? { component: linkComponent ?? 'a', href: action.href } : { component: 'button', type: 'button' }
  return (
    <Box sx={{ position: 'relative', minHeight, overflow: 'hidden', fontFamily: body }}>
      <Box aria-hidden ref={makeInert} sx={{ opacity: 0.5, pointerEvents: 'none', userSelect: 'none' }}>{children}</Box>
      <Box sx={{ position: 'absolute', inset: 0, bgcolor: colors.scrim, zIndex: zIndex.modal - 1 }} />
      <Box sx={{ position: 'absolute', inset: 0, zIndex: zIndex.modal, display: 'flex', alignItems: { xs: 'flex-end', md: 'center' }, justifyContent: 'center', pointerEvents: 'none' }}>
        <Box
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          sx={{
            pointerEvents: 'auto', boxSizing: 'border-box', bgcolor: colors.surface, color: colors.textPrimary, textAlign: { xs: 'start', md: 'center' },
            width: { xs: '100%', md: sizes.signInCardWidth }, p: { xs: `${spacing.mdPlus}px ${spacing.lg}px ${spacing.xxxl}px`, md: `${spacing.xxlPlus}px` },
            borderRadius: { xs: `${radius.cardLg}px ${radius.cardLg}px 0 0`, md: `${radius.cardLg}px` }, boxShadow: { xs: shadows.bottomSheet, md: shadows.deep },
          }}
        >
          <Box aria-hidden sx={{ display: { xs: 'block', md: 'none' }, width: sizes.tapTarget - spacing.xxxl + spacing.xxl, height: spacing.xs, mx: 'auto', mb: `${spacing.base}px`, borderRadius: `${spacing.xxs}px`, bgcolor: colors.border }} />
          <Box sx={{ display: { xs: 'none', md: 'grid' }, placeItems: 'center', width: sizes.signInCardIcon, height: sizes.signInCardIcon, borderRadius: '50%', bgcolor: colors.greenLight, color: colors.greenDark, mb: `${spacing.base}px` }}>
            {icon ?? <MaterialSymbol name="lock" size={30} />}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px`, mb: { xs: `${spacing.base}px`, md: `${spacing.xs}px` } }}>
            <SemanticTitle id={titleId} titleLevel={titleLevel} sx={{ flex: 1, fontFamily: heading, fontWeight: 800, fontSize: { xs: typography.fontSizes.xl, md: typography.fontSizes.xxl }, letterSpacing: '-0.2px', lineHeight: 1.25, m: 0 }}>{title}</SemanticTitle>
            {onClose ? (
              <Box component="button" type="button" aria-label={closeLabel} onClick={onClose} sx={{ display: { xs: 'grid', md: 'none' }, placeItems: 'center', width: sizes.tapTarget, height: sizes.tapTarget, border: 0, borderRadius: '50%', bgcolor: 'transparent', color: colors.textPrimary, cursor: 'pointer', '&:focus-visible': focusRing }}>
                <MaterialSymbol name="close" size={24} />
              </Box>
            ) : null}
          </Box>
          <Box component="p" sx={{ m: `0 0 ${spacing.lg}px`, fontSize: typography.fontSizes.basePlus, lineHeight: 1.5, color: colors.textSecondary }}>{subtitle}</Box>
          <Box
            {...actionProps}
            onClick={action.onClick}
            sx={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: { xs: sizes.searchField, md: sizes.actionTall }, border: 0, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark, color: colors.textOnActionPrimary, cursor: 'pointer', textDecoration: 'none', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:hover': { bgcolor: colors.actionPrimaryHover }, '&:focus-visible': focusRing }}
          >
            {action.label}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default SignInOverPage
