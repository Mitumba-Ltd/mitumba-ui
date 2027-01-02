/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import { focusRing } from '../../shell/internal/shared'
import { MitumbaBanner } from '../../feedback/MitumbaBanner'
import type { SavedOnDeviceProps } from './SavedOnDevice.types'

const { colors, radius, sizes, spacing, typography } = tokens
const { heading, body } = typography.fontFamilies

/**
 * The chosen signed-out Saved page (`saved-signedout`): what the visitor tapped on this device, a note that it is kept here only,
 * and one full-width action to sign in and keep it. It is a page body, not a prompt: the pieces are the content.
 */
export function SavedOnDevice({ title, titleLevel = 1, note, children, action, linkComponent }: SavedOnDeviceProps) {
  const actionProps = action.href ? { component: linkComponent ?? 'a', href: action.href } : { component: 'button', type: 'button' }
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: `${spacing.xxl}px`, md: `${spacing.xxxl}px` }, fontFamily: body, color: colors.textPrimary }}>
      <SemanticTitle titleLevel={titleLevel} fallbackComponent="h1" sx={{ fontFamily: heading, fontWeight: 800, fontSize: { xs: typography.fontSizes.xxl, md: typography.fontSizes.xxxl }, letterSpacing: '-0.2px', lineHeight: 1.25, m: 0 }}>{title}</SemanticTitle>
      <MitumbaBanner appearance="inline" severity="info">{note}</MitumbaBanner>
      {children}
      <Box
        {...actionProps}
        onClick={action.onClick}
        sx={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: sizes.actionTall, border: 0, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark, color: colors.textOnActionPrimary, cursor: 'pointer', textDecoration: 'none', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:hover': { bgcolor: colors.actionPrimaryHover }, '&:focus-visible': focusRing }}
      >
        {action.label}
      </Box>
    </Box>
  )
}

export default SavedOnDevice
