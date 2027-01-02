import React, { useEffect, useId, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { tokens } from '@mitumba/tokens'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import type { StepLayoutProps } from './StepLayout.types'

const { colors, radius, shadows, spacing, typography } = tokens

/**
 * A single-task step screen: an elevated card with a brand panel (green to earth gradient) and one focused task side.
 * The card matches the `AuthPage` shell; the page is full-bleed on a phone and the panel is hidden.
 * When `stepKey` changes the content cross-fades (not with reduced motion) and focus moves to the heading.
 */
export function StepLayout({
  stepKey,
  aside,
  account,
  onSignOut,
  labels,
  stage,
  title,
  subtitle,
  children,
  primary,
  secondary,
  productName = 'Mitumba',
  titleLevel = 1,
}: StepLayoutProps) {
  const headingRef = useRef<HTMLElement>(null)
  const first = useRef(true)
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const menuId = useId()
  const accountLabel = labels?.account ?? 'Account menu'
  let stageText: string | undefined
  if (stage) stageText = labels?.step ? labels.step(stage.step, stage.total) : `Step ${stage.step} of ${stage.total}`

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    headingRef.current?.focus()
  }, [stepKey])

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: colors.background, p: { xs: 0, md: `${spacing.lg}px` } }}>
      <Box sx={{ position: 'relative', width: '100%', maxWidth: { xs: '100%', md: 1000 }, minHeight: { xs: '100vh', md: 600 }, display: 'flex', bgcolor: colors.surface, borderRadius: { xs: 0, md: `${radius.xl}px` }, boxShadow: { xs: 'none', md: shadows.elevated }, overflow: 'hidden' }}>
        <Box component="aside" data-testid="step-aside" sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column', justifyContent: 'center', width: '42%', flex: 'none', p: `${spacing.giant}px`, color: colors.white, background: `linear-gradient(135deg, ${colors.green}, ${colors.earth})` }}>
          <Box aria-hidden sx={{ mb: `${spacing.xl}px`, '& svg': { fontSize: 40 } }}>{aside.icon}</Box>
          <Box sx={{ fontFamily: typography.fontFamilies.heading, fontWeight: 700, fontSize: typography.fontSizes.sm, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.9 }}>{aside.eyebrow}</Box>
          <Box sx={{ mt: `${spacing.md}px`, fontFamily: typography.fontFamilies.heading, fontWeight: 800, fontSize: typography.fontSizes.xxxl, lineHeight: 1.2 }}>{aside.headline}</Box>
          {aside.points && aside.points.length > 0 ? (
            <Box component="ul" sx={{ m: 0, mt: `${spacing.xl}px`, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.md}px`, fontSize: typography.fontSizes.base }}>
              {aside.points.map((point) => <Box component="li" key={point}>{point}</Box>)}
            </Box>
          ) : null}
        </Box>

        <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', p: { xs: `${spacing.lg}px`, md: `${spacing.xxxl}px` } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px`, mb: `${spacing.xl}px` }}>
            <Box sx={{ fontFamily: typography.fontFamilies.heading, fontWeight: 800, fontSize: typography.fontSizes.md, color: colors.textPrimary }}>{productName}</Box>
            <ButtonBase
              aria-label={accountLabel}
              aria-haspopup="menu"
              aria-expanded={anchor ? true : undefined}
              aria-controls={anchor ? menuId : undefined}
              onClick={(e) => setAnchor(e.currentTarget)}
              sx={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: 44, px: '6px', borderRadius: `${radius.full}px`, textAlign: 'start', '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } }}
            >
              <Box aria-hidden sx={{ width: 32, height: 32, borderRadius: '50%', bgcolor: colors.greenLight, color: colors.greenDark, display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: typography.fontSizes.sm }}>{account.name.slice(0, 1).toUpperCase()}</Box>
              <Box sx={{ display: { xs: 'none', sm: 'block' }, minWidth: 0 }}>
                <Box sx={{ fontWeight: 700, fontSize: typography.fontSizes.sm, color: colors.textPrimary, lineHeight: 1.2 }}>{account.name}</Box>
                <Box sx={{ fontSize: typography.fontSizes.xs, color: colors.textSecondary }}>{account.role ? `${account.role} · ${account.email}` : account.email}</Box>
              </Box>
            </ButtonBase>
            <Menu id={menuId} anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
              <MenuItem onClick={() => { setAnchor(null); onSignOut() }}>{labels?.signOut ?? 'Sign out'}</MenuItem>
            </Menu>
          </Box>

          <Box key={stepKey} data-testid="step-content" sx={{ flex: 1, display: 'flex', flexDirection: 'column', animation: 'mitumbaStepFade 0.25s ease both', '@keyframes mitumbaStepFade': { from: { opacity: 0 }, to: { opacity: 1 } }, '@media (prefers-reduced-motion: reduce)': { animation: 'none' } }}>
            {stageText ? <Box sx={{ fontSize: typography.fontSizes.sm, fontWeight: 700, color: colors.textSecondary, mb: `${spacing.sm}px` }}>{stageText}</Box> : null}
            <Box ref={headingRef} tabIndex={-1} sx={{ outline: 'none' }}>
              <SemanticTitle titleLevel={titleLevel} sx={{ fontFamily: typography.fontFamilies.heading, fontWeight: 800, fontSize: { xs: typography.fontSizes.xxl, md: typography.fontSizes.xxxl }, lineHeight: 1.2, color: colors.textPrimary }}>{title}</SemanticTitle>
            </Box>
            {subtitle ? <Box sx={{ mt: `${spacing.md}px`, fontSize: typography.fontSizes.base, color: colors.textSecondary, lineHeight: 1.5 }}>{subtitle}</Box> : null}
            <Box sx={{ mt: `${spacing.xl}px`, flex: 1 }}>{children}</Box>
            {primary || secondary ? (
              <Box sx={{ mt: `${spacing.xl}px`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px` }}>
                <Box>{secondary ? <MitumbaPrimaryButton variant="ghost" fullWidth={false} height={44} label={secondary.label} onClick={secondary.onClick} /> : null}</Box>
                <Box>{primary ? <MitumbaPrimaryButton variant="greenDark" fullWidth={false} height={44} label={primary.label} onClick={primary.onClick} loading={primary.loading} disabled={primary.disabled} /> : null}</Box>
              </Box>
            ) : null}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default StepLayout
