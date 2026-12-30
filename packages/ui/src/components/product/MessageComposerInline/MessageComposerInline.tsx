/* eslint-disable react/jsx-props-no-spreading */
import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { MessageComposerInlineProps } from './MessageComposerInline.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/**
 * The "Message the shop" block on the product page: quick-question chips that fill the field, a text field and Send.
 * After sending it shows a link to the conversation, announced politely. Enter sends only with Ctrl or Cmd (the field is multi-line).
 */
export function MessageComposerInline({ quickQuestions, value, onChange, onSend, sending, sent, error, disabled, maxLength, signedOutPrompt, linkComponent, labels }: MessageComposerInlineProps) {
  const fieldId = useId()
  const errorId = useId()
  const Link = (linkComponent ?? 'a') as React.ElementType
  const send = () => { if (sending || disabled || !value.trim()) return; (signedOutPrompt ?? onSend)() }
  return (
    <Box component="section" aria-label={labels.title} sx={{ boxSizing: 'border-box', p: `${spacing.lg}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box component="h3" sx={{ m: 0, mb: `${spacing.md}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{labels.title}</Box>
      <Box role="status" aria-live="polite">
        {sent ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.greenLight, fontSize: typography.fontSizes.base }}>
            {labels.sent ? <span>{labels.sent}</span> : null}
            <Box component={Link} href={sent.href} sx={{ fontFamily: heading, fontWeight: 700, color: colors.greenDark, '&:focus-visible': ring }}>{sent.label}</Box>
          </Box>
        ) : null}
      </Box>
      {sent ? null : (
        <>
          <Box role="group" aria-label={labels.title} sx={{ display: 'flex', flexWrap: 'wrap', gap: `${spacing.md}px`, mb: `${spacing.base}px` }}>
            {quickQuestions.map((q) => (
              <Box key={q} component="button" type="button" disabled={disabled || sending} aria-pressed={value === q} onClick={() => onChange(q)} sx={{ minHeight: 36, px: `${spacing.base}px`, borderRadius: `${radius.full}px`, border: `1px solid ${value === q ? colors.greenDark : colors.border}`, bgcolor: value === q ? colors.greenLight : colors.surface, color: value === q ? colors.greenDark : colors.textPrimary, cursor: 'pointer', fontWeight: 600, fontSize: typography.fontSizes.base, '&:disabled': { opacity: 0.5, cursor: 'default' }, '&:focus-visible': ring }}>{q}</Box>
            ))}
          </Box>
          <Box sx={{ display: 'flex', gap: `${spacing.md}px`, alignItems: 'flex-end' }}>
            <Box
              component="textarea"
              id={fieldId}
              aria-label={labels.placeholder}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              placeholder={labels.placeholder}
              value={value}
              rows={2}
              maxLength={maxLength}
              disabled={disabled || sending}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
              onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send() } }}
              sx={{ flex: 1, minWidth: 0, boxSizing: 'border-box', p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${error ? colors.error : colors.border}`, font: 'inherit', fontSize: typography.fontSizes.base, color: colors.textPrimary, resize: 'vertical', '&:focus-visible': ring }}
            />
            <Box component="button" type="button" disabled={disabled || sending || !value.trim()} aria-busy={sending || undefined} onClick={send} sx={{ height: 44, px: `${spacing.xl}px`, border: 0, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark, color: colors.surface, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, '&:disabled': { opacity: 0.5, cursor: sending ? 'progress' : 'not-allowed' }, '&:focus-visible': ring }}>{labels.send}</Box>
          </Box>
          {error ? <Box id={errorId} role="alert" sx={{ mt: `${spacing.md}px`, fontSize: typography.fontSizes.base, color: colors.error }}>{error}</Box> : null}
        </>
      )}
    </Box>
  )
}
