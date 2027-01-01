/* eslint-disable react/jsx-props-no-spreading -- link props come from the app's link component */
import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { ShellPanel } from '../internal/ShellPanel'
import { bodyFont, focusRing, heading, linkAttrs } from '../internal/shared'
import { Thumb, rowSx } from './PanelParts'
import type { AccountMenuPanelProps, AccountMenuRow } from './HeaderPanels.types'

const { colors, radius, spacing, typography } = tokens

const buttonSx = (ghost?: boolean) => ({
  display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', width: '100%', minHeight: 44, borderRadius: `${radius.full}px`, cursor: 'pointer', textDecoration: 'none',
  fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.basePlus, m: 0,
  ...(ghost ? { bgcolor: colors.surface, color: colors.greenDark, border: `1.5px solid ${colors.greenDark}` } : { bgcolor: colors.greenDark, color: colors.white, border: 0 }),
  '&:focus-visible': focusRing,
}) as const

/**
 * The account menu of the shell: who is signed in and grouped rows (orders, saved, messages, settings, sell, help), or, signed
 * out, Sign in, Create account and a Sell row. A popover on a laptop, a sheet on a phone.
 */
export function AccountMenuPanel({
  open, onClose, anchorEl, user, groups, signedOut, onSignOut, linkComponent, labels,
}: AccountMenuPanelProps) {
  const row = (r: AccountMenuRow) => (
    <Box
      key={r.id}
      {...linkAttrs(r.href, linkComponent)}
      {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      sx={{ ...rowSx, minHeight: 48, ...(r.emphasis ? { bgcolor: colors.greenLight, color: colors.greenDark } : {}) }}
    >
      <MaterialSymbol name={r.icon} size={22} color={r.emphasis ? colors.greenDark : colors.textSecondary} />
      <Box component="span" sx={{ flex: 1, minWidth: 0, fontFamily: heading, fontWeight: r.emphasis ? 800 : 600, fontSize: typography.fontSizes.basePlus }}>{r.label}</Box>
      {r.value ? <Box component="span" sx={{ fontFamily: bodyFont, fontSize: 13, color: colors.textSecondary }}>{r.value}</Box> : null}
      {r.count ? (
        <Box component="span" sx={{ minWidth: 22, height: 22, px: `${spacing.sm}px`, boxSizing: 'border-box', borderRadius: '11px', bgcolor: colors.greenDark, color: colors.white, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.sm, display: 'grid', placeItems: 'center' }}>{r.count}</Box>
      ) : null}
      {r.external ? (
        <>
          <MaterialSymbol name="open_in_new" size={18} color={colors.textSecondary} />
          <Box component="span" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{labels?.externalLink ?? 'Opens in a new tab'}</Box>
        </>
      ) : null}
    </Box>
  )
  const divider = <Box sx={{ height: 1, bgcolor: colors.divider, mx: `${spacing.base}px` }} />

  return (
    <ShellPanel open={open} onClose={onClose} anchorEl={anchorEl} label={labels?.menu ?? 'Account menu'} title={null} closeLabel="Close" width={330} flush>
      <Box sx={{ p: `${spacing.xs}px`, fontFamily: bodyFont, color: colors.textPrimary }}>
        {signedOut ? (
          <Box sx={{ p: `${spacing.lg}px ${spacing.lg}px ${spacing.base}px` }}>
            {signedOut.why ? <Box sx={{ mb: `${spacing.basePlus}px`, fontSize: typography.fontSizes.base, lineHeight: 1.45, color: colors.textSecondary }}>{signedOut.why}</Box> : null}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: `${spacing.md}px` }}>
              <Box {...linkAttrs(signedOut.signIn.href, linkComponent)} sx={buttonSx()}>{signedOut.signIn.label}</Box>
              <Box {...linkAttrs(signedOut.create.href, linkComponent)} sx={buttonSx(true)}>{signedOut.create.label}</Box>
            </Box>
          </Box>
        ) : null}
        {!signedOut && user ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.base}px` }}>
            {user.avatarUrl ? <Thumb src={user.avatarUrl} size={44} round /> : (
              <Box component="span" aria-hidden sx={{ width: 44, height: 44, flex: 'none', borderRadius: '50%', bgcolor: colors.greenLight, color: colors.greenDark, display: 'grid', placeItems: 'center', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg }}>{user.name.slice(0, 1).toUpperCase()}</Box>
            )}
            <Box sx={{ minWidth: 0 }}>
              <Box sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</Box>
              {user.subtitle ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.subtitle}</Box> : null}
            </Box>
          </Box>
        ) : null}
        {signedOut ? divider : null}
        {signedOut ? <Box sx={{ py: `${spacing.sm}px` }}>{row({ id: 'sell', label: signedOut.sell.label, icon: 'storefront', href: signedOut.sell.href, emphasis: true })}</Box> : null}
        {groups.map((group, index) => (
          <React.Fragment key={group.id}>
            {index > 0 || user || signedOut ? divider : null}
            <Box role="group" sx={{ py: `${spacing.sm}px`, position: 'relative' }}>{group.rows.map(row)}</Box>
          </React.Fragment>
        ))}
        {onSignOut ? (
          <>
            {divider}
            <Box sx={{ py: `${spacing.sm}px` }}>
              <Box component="button" type="button" onClick={onSignOut} sx={{ ...rowSx, minHeight: 48, border: 0, bgcolor: 'transparent', cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>
                <MaterialSymbol name="logout" size={22} color={colors.textSecondary} />
                <Box component="span" sx={{ fontFamily: heading, fontWeight: 600, fontSize: typography.fontSizes.basePlus }}>{labels?.signOut ?? 'Sign out'}</Box>
              </Box>
            </Box>
          </>
        ) : null}
      </Box>
    </ShellPanel>
  )
}
