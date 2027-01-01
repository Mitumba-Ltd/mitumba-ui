import React, { useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline'
import { tokens } from '@mitumba/tokens'
import { MitumbaModal } from '../MitumbaModal'
import { MitumbaBanner } from '../MitumbaBanner'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { BlockerList } from '../BlockerList'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import { DestructiveConfirmConsole } from './DestructiveConfirmConsole'
import type { DestructiveConfirmDialogProps } from './DestructiveConfirmDialog.types'

/**
 * Destructive action confirmation dialog.
 * Red/danger styling with optional blockers, confirm phrase, and TOTP verification.
 * `look="console"` is the console's confirmation: a 22 px card on a laptop and a sheet on a phone.
 */
export function DestructiveConfirmDialog({
  open,
  onClose,
  title,
  description,
  blockers = [],
  confirmPhrase,
  requireTotp = false,
  onConfirm,
  submitting = false,
  confirmLabel = 'Delete',
  titleLevel,
  look = 'classic',
  phraseLabel,
  children,
  dismissLabel = 'Cancel',
  confirmDisabled = false,
  error,
  width,
}: DestructiveConfirmDialogProps) {
  const [phrase, setPhrase] = useState('')
  const [code, setCode] = useState('')
  const blockersLabelId = React.useId()

  const hasBlockers = blockers.length > 0
  const textBlockers = blockers.filter((b): b is string => typeof b === 'string')
  const objectBlockers = blockers.filter((b): b is Exclude<typeof b, string> => typeof b !== 'string')
  const phraseMatch = !confirmPhrase || phrase === confirmPhrase
  const codeValid = !requireTotp || code.replace(/\s/g, '').length === 6
  const canConfirm = !hasBlockers && phraseMatch && codeValid && !submitting && !confirmDisabled

  const handleConfirm = () => {
    if (!canConfirm) return
    onConfirm({ code: requireTotp ? code.replace(/\s/g, '') : undefined, phrase: confirmPhrase ? phrase : undefined })
  }

  const blockersEl = hasBlockers && (
    <Box sx={{ display: 'grid', gap: `${tokens.spacing.base}px` }}>
      {textBlockers.length > 0 && (
        <Box
          role="alert"
          aria-labelledby={blockersLabelId}
          sx={{
            bgcolor: tokens.colors.errorLight,
            borderRadius: `${tokens.radius.md}px`,
            p: `${tokens.spacing.base}px`,
            border: `1px solid ${tokens.colors.error}25`,
          }}
        >
          <Typography
            id={blockersLabelId}
            sx={{
              fontSize: tokens.typography.fontSizes.sm,
              fontWeight: tokens.typography.fontWeights.bold,
              color: tokens.colors.error,
              mb: `${tokens.spacing.sm}px`,
            }}
          >
            You must resolve these first:
          </Typography>
          <Box component="ul" sx={{ m: 0, pl: `${tokens.spacing.lg}px` }}>
            {textBlockers.map((b) => (
              <Typography
                component="li"
                key={b}
                sx={{ fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.textPrimary, mb: '4px' }}
              >
                {b}
              </Typography>
            ))}
          </Box>
        </Box>
      )}
      {objectBlockers.length > 0 && <BlockerList blockers={objectBlockers} />}
    </Box>
  )

  const phraseEl = confirmPhrase && !hasBlockers && (
    <Box>
      <Typography sx={{ fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.textSecondary, mb: `${tokens.spacing.xs}px` }}>
        {/* Documented monospace exception: the exact confirm phrase is shown
            monospaced so users can visually match it character-for-character. */}
        Type{' '}
        <Box component="strong" sx={{ fontFamily: 'monospace' }}>
          {confirmPhrase}
        </Box>{' '}
        to confirm:
      </Typography>
      <TextField
        fullWidth
        size="small"
        value={phrase}
        onChange={(e) => setPhrase(e.target.value)}
        placeholder={confirmPhrase}
        autoComplete="off"
        sx={{
          // Documented monospace exception: the confirm-phrase input.
          '& input': { fontFamily: 'monospace' },
          '& .MuiOutlinedInput-root': {
            borderRadius: `${tokens.radius.md}px`,
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: phraseMatch && phrase ? tokens.colors.error : tokens.colors.border,
            },
          },
        }}
        inputProps={{ 'aria-label': 'Confirmation phrase' }}
      />
    </Box>
  )

  const totpEl = requireTotp && !hasBlockers && (
    <Box>
      <Typography sx={{ fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.textSecondary, mb: `${tokens.spacing.xs}px` }}>
        Enter your 6-digit authentication code:
      </Typography>
      <TextField
        fullWidth
        size="small"
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))}
        placeholder="000000"
        autoComplete="one-time-code"
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: `${tokens.radius.md}px`,
            fontFamily: 'monospace',
            letterSpacing: '0.3em',
            textAlign: 'center',
          },
        }}
        inputProps={{ 'aria-label': 'Authentication code', maxLength: 6 }}
      />
    </Box>
  )

  if (look === 'inline') {
    if (!open) return null
    const { colors: c, typography: ty } = tokens
    const field = { width: '100%', height: 48, boxSizing: 'border-box', px: '14px', border: `1.5px solid ${c.border}`, borderRadius: '12px', bgcolor: c.surface, fontFamily: ty.fontFamilies.body, fontSize: 16, color: c.textPrimary, '&:focus-visible': { outline: `2px solid ${c.greenDark}`, outlineOffset: 2 } } as const
    const fieldId = `${blockersLabelId}-phrase`
    const codeId = `${blockersLabelId}-code`
    return (
      <Box component="section" aria-label={title} sx={{ display: 'grid', gap: '14px', width: '100%', maxWidth: width ?? 736, boxSizing: 'border-box' }}>
        <Box sx={{ display: 'grid', gap: '6px' }}>
          <SemanticTitle titleLevel={titleLevel} sx={{ m: 0, fontFamily: ty.fontFamilies.heading, fontWeight: 800, fontSize: { xs: 22, md: 28 }, lineHeight: 1.25, letterSpacing: '-0.2px', color: c.textPrimary }}>{title}</SemanticTitle>
          {description ? <Typography sx={{ fontFamily: ty.fontFamilies.body, fontSize: 15, lineHeight: 1.5, color: c.textSecondary }}>{description}</Typography> : null}
        </Box>
        {children ? <Box sx={{ display: 'grid', gap: '14px', gridTemplateColumns: { xs: '1fr', md: React.Children.count(children) > 1 ? 'repeat(2, minmax(0, 1fr))' : '1fr' }, alignItems: 'start' }}>{children}</Box> : null}
        <Box sx={{ display: 'grid', gap: '14px', p: '20px', bgcolor: c.surface, border: `1px solid ${c.divider}`, borderRadius: '16px' }}>
          {blockersEl}
          {confirmPhrase && !hasBlockers ? (
            <Box sx={{ display: 'grid', gap: '6px' }}>
              <Box component="label" htmlFor={fieldId} sx={{ fontFamily: ty.fontFamilies.body, fontWeight: 600, fontSize: ty.fontSizes.base, color: c.textPrimary }}>{phraseLabel ?? `Type ${confirmPhrase} to confirm`}</Box>
              <Box component="input" id={fieldId} value={phrase} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhrase(e.target.value)} autoComplete="off" sx={field} />
            </Box>
          ) : null}
          {requireTotp && !hasBlockers ? (
            <Box sx={{ display: 'grid', gap: '6px' }}>
              <Box component="label" htmlFor={codeId} sx={{ fontFamily: ty.fontFamilies.body, fontWeight: 600, fontSize: ty.fontSizes.base, color: c.textPrimary }}>Enter your 6-digit authentication code</Box>
              <Box component="input" id={codeId} inputMode="numeric" value={code} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCode(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))} autoComplete="one-time-code" sx={field} />
            </Box>
          ) : null}
          {error ? <MitumbaBanner appearance="strip" severity="error">{error}</MitumbaBanner> : null}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
            <Box component="button" type="button" onClick={onClose} disabled={submitting} sx={{ height: 44, px: '20px', border: 0, borderRadius: '22px', bgcolor: c.background, cursor: 'pointer', fontFamily: ty.fontFamilies.heading, fontWeight: 700, fontSize: 15, color: c.textPrimary, '&:focus-visible': { outline: `2px solid ${c.greenDark}`, outlineOffset: 2 } }}>{dismissLabel}</Box>
            <Box component="button" type="button" onClick={handleConfirm} disabled={!canConfirm} aria-busy={submitting || undefined} sx={{ height: 44, px: '20px', border: 0, borderRadius: '22px', bgcolor: canConfirm ? c.error : c.border, color: c.surface, cursor: canConfirm ? 'pointer' : 'not-allowed', fontFamily: ty.fontFamilies.heading, fontWeight: 700, fontSize: 15, '&:focus-visible': { outline: `2px solid ${c.greenDark}`, outlineOffset: 2 } }}>{confirmLabel}</Box>
          </Box>
        </Box>
      </Box>
    )
  }

  if (look === 'console') {
    return (
      <DestructiveConfirmConsole
        open={open}
        onClose={onClose}
        title={title}
        titleLevel={titleLevel}
        description={description}
        body={blockersEl || phraseEl || totpEl ? (<>{blockersEl}{phraseEl}{totpEl}</>) : null}
        error={error}
        dismissLabel={dismissLabel}
        confirmLabel={confirmLabel}
        canConfirm={canConfirm}
        submitting={submitting}
        onConfirm={handleConfirm}
        width={width ?? 480}
      >
        {children}
      </DestructiveConfirmConsole>
    )
  }

  return (
    <MitumbaModal
      open={open}
      onClose={onClose}
      title={title}
      titleLevel={titleLevel}
      maxWidth={width ?? 440}
      actions={
        <Box sx={{ display: 'flex', gap: `${tokens.spacing.base}px`, width: '100%' }}>
          <MitumbaPrimaryButton label={dismissLabel} variant="outline" onClick={onClose} disabled={submitting} fullWidth />
          <MitumbaPrimaryButton
            label={confirmLabel}
            variant="error"
            onClick={handleConfirm}
            disabled={!canConfirm}
            loading={submitting}
            fullWidth
          />
        </Box>
      }
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: `${tokens.spacing.lg}px` }}>
        {/* Warning icon + description */}
        <Box sx={{ display: 'flex', gap: `${tokens.spacing.base}px`, alignItems: 'flex-start' }}>
          <ErrorOutlineIcon sx={{ color: tokens.colors.error, fontSize: 24, mt: '2px', flexShrink: 0 }} />
          <Typography sx={{ fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.textSecondary, lineHeight: 1.5 }}>
            {description}
          </Typography>
        </Box>
        {children}
        {blockersEl}
        {phraseEl}
        {totpEl}
        {error && (
          <MitumbaBanner appearance="strip" severity="error">
            {error}
          </MitumbaBanner>
        )}
      </Box>
    </MitumbaModal>
  )
}

export default DestructiveConfirmDialog
