import React, { useEffect, useId, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { OTPInputProps } from './OTPInput.types'

const { colors, spacing, radius } = tokens
const { fontFamilies } = tokens.typography
const DIGITS = 6
const PHONE = '@media (max-width:899.95px)'

// Values from the design kit where it differs from the nearest token: the links are Open Sans
// 700 14.5 px (`textStyles.label` is 14) and the countdown is 14.5 px at line-height 1.4
// (`textStyles.body` is 1.45). The lines are 18 px apart (16 px on a phone), as the chosen code screen.

const linkSx = {
  position: 'relative',
  m: 0,
  p: 0,
  border: 'none',
  bgcolor: 'transparent',
  cursor: 'pointer',
  fontFamily: fontFamilies.body,
  fontSize: 14.5,
  fontWeight: 700,
  lineHeight: 1.2,
  color: colors.greenDark,
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
  textDecorationThickness: '1px',
  borderRadius: `${radius.xs}px`,
  '&::before': { content: '""', position: 'absolute', left: '50%', top: '50%', width: 'max(100%, 48px)', height: 48, transform: 'translate(-50%, -50%)' },
  '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
} as const

// The code panel (surface="panel", footerLayout="row") is drawn at 13.5 px: the footer row is
// Open Sans 500 13.5 px / 1 with a 17 px clock and its links are 700 13.5 px; the label is 600 14 px / 1.4.
// The error line is the kit's field error: a filled 17 px `error` icon and 600 13.5 px / 1.4 text in
// `errorDark`, 6 px apart. No `textStyles` entry has these sizes and weights, so they are plain values.
const rowLinkSx = { ...linkSx, fontSize: 13.5 } as const

const panelSx = {
  display: 'grid',
  gap: `${spacing.base}px`,
  justifyItems: 'start',
  p: `${spacing.basePlus}px ${spacing.lg}px ${spacing.lg}px`,
  borderRadius: `${radius.xl}px`,
  bgcolor: colors.background,
  border: `1px solid ${colors.divider}`,
} as const

const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** The six-box code field: one real input under six drawn boxes. */
export function OTPBoxes({
  value,
  onChange,
  onComplete,
  error: errorProp = false,
  loading = false,
  size = 52,
  gap,
  'aria-label': ariaLabel,
  errorId,
  autoFocus = false,
  resendIn,
  resendCountdownLabel = '{time}',
  resendLabel,
  onResend,
  changeNumberLabel,
  onChangeNumber,
  label,
  errorText,
  surface = 'plain',
  footerLayout = 'stacked',
}: OTPInputProps) {
  const uid = useId()
  const labelId = `${uid}-label`
  const errorTextId = errorId ?? `${uid}-error`
  const error = errorProp || Boolean(errorText)
  const row = footerLayout === 'row'
  const panel = surface === 'panel'
  const inputRef = useRef<HTMLInputElement>(null)
  const [focused, setFocused] = useState(false)
  const [pos, setPos] = useState(value.length)
  const [left, setLeft] = useState(resendIn ?? 0)
  const lastLength = useRef(value.length)

  // The parent can clear the field (a refused code): the next full code must complete again.
  useEffect(() => {
    lastLength.current = value.length
  }, [value])

  useEffect(() => {
    setLeft(resendIn ?? 0)
  }, [resendIn])

  useEffect(() => {
    if (left <= 0) return undefined
    const t = setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [left])

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus()
  }, [autoFocus])

  const update = (raw: string) => {
    const next = raw.replace(/\D/g, '').slice(0, DIGITS)
    onChange(next)
    if (next.length === DIGITS && lastLength.current < DIGITS) onComplete(next)
    lastLength.current = next.length
  }

  const syncPos = () => {
    const el = inputRef.current
    if (el) setPos(Math.min(el.selectionStart ?? value.length, DIGITS))
  }

  const height = Math.round(size * 1.15)
  const cursorAt = focused && !error && !loading && pos < DIGITS ? Math.min(pos, value.length) : -1
  const showLink = Boolean(onResend && resendLabel) && (error || left <= 0)
  let describedBy: string | undefined
  if (errorText) describedBy = errorTextId
  else if (error && errorId) describedBy = errorId

  const changeLink = changeNumberLabel ? (
    <Box component="button" type="button" onClick={onChangeNumber} sx={row ? rowLinkSx : linkSx}>
      {changeNumberLabel}
    </Box>
  ) : null
  const hasResend = resendIn !== undefined || showLink

  return (
    <Box
      data-testid="otp-field"
      data-surface={surface}
      sx={panel ? panelSx : { display: 'grid', gap: '18px', justifyItems: 'start', [PHONE]: { gap: '16px' } }}
    >
      {label && (
        <Box
          component="span"
          id={labelId}
          sx={{
            fontFamily: fontFamilies.body,
            fontSize: 14,
            fontWeight: 600,
            lineHeight: 1.4,
            color: colors.textPrimary,
            '& b, & strong': { fontWeight: 700 },
          }}
        >
          {label}
        </Box>
      )}
      {!row && changeLink}
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          minHeight: 48,
          gap: `${gap ?? spacing.mdPlus}px`,
          ...(gap === undefined && { [PHONE]: { gap: `${spacing.md}px` } }),
          opacity: loading ? 0.6 : 1,
        }}
      >
        {Array.from({ length: DIGITS }, (_, i) => {
          const cur = i === cursorAt
          let border = `1px solid ${colors.border}`
          if (error) border = `2px solid ${colors.errorDark}`
          else if (cur) border = `2px solid ${colors.greenDark}`
          return (
            <Box
              // The boxes are a fixed row of six; the index is their identity.
              // eslint-disable-next-line react/no-array-index-key
              key={i}
              aria-hidden
              data-testid="otp-box"
              data-cursor={cur || undefined}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: size,
                height,
                boxSizing: 'border-box',
                borderRadius: `${radius.control}px`,
                border,
                bgcolor: colors.surface,
                fontFamily: fontFamilies.heading,
                fontWeight: 800,
                fontSize: Math.round(size * 0.46),
                lineHeight: 1,
                color: colors.textPrimary,
              }}
            >
              {value[i] ?? ''}
              {cur && (
                <Box
                  component="span"
                  data-testid="otp-caret"
                  sx={{
                    width: 2,
                    height: Math.round(size * 0.5),
                    bgcolor: colors.greenDark,
                    animation: 'mitumba-otp-blink 1s steps(1) infinite',
                    '@keyframes mitumba-otp-blink': { '50%': { opacity: 0 } },
                    '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                  }}
                />
              )}
            </Box>
          )
        })}
        <Box
          component="input"
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            update(e.target.value)
            setPos(Math.min(e.target.selectionStart ?? e.target.value.length, DIGITS))
          }}
          onSelect={syncPos}
          onKeyUp={syncPos}
          onFocus={() => {
            setFocused(true)
            const el = inputRef.current
            if (el) {
              el.setSelectionRange(value.length, value.length)
              setPos(value.length)
            }
          }}
          onBlur={() => setFocused(false)}
          disabled={loading}
          autoComplete="one-time-code"
          inputMode="numeric"
          pattern="[0-9]*"
          aria-label={label ? undefined : ariaLabel}
          aria-labelledby={label ? labelId : undefined}
          aria-invalid={error || undefined}
          aria-describedby={describedBy}
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            m: 0,
            p: 0,
            border: 'none',
            outline: 'none',
            bgcolor: 'transparent',
            color: 'transparent',
            caretColor: 'transparent',
            fontSize: 16,
            letterSpacing: 0,
            cursor: 'text',
            '&::selection': { bgcolor: 'transparent' },
          }}
        />
      </Box>
      {errorText && (
        <Box
          id={errorTextId}
          role="alert"
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: `${spacing.sm}px`,
            fontFamily: fontFamilies.body,
            fontSize: 13.5,
            fontWeight: 600,
            lineHeight: 1.4,
            color: colors.errorDark,
          }}
        >
          <Box component="span" sx={{ display: 'inline-flex', mt: '1px' }}>
            <MaterialSymbol name="error" size={17} filled />
          </Box>
          <span>{errorText}</span>
        </Box>
      )}
      {row && (hasResend || changeLink) && (
        <Box
          data-testid="otp-footer-row"
          sx={{
            justifySelf: 'stretch',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: `${spacing.base}px`,
            fontFamily: fontFamilies.body,
            fontSize: 13.5,
            fontWeight: 500,
            lineHeight: 1,
            color: colors.textSecondary,
          }}
        >
          <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.sm}px` }}>
            {!showLink && left > 0 && (
              <>
                <MaterialSymbol name="schedule" size={17} />
                <span>{resendCountdownLabel.replace('{time}', formatTime(left))}</span>
              </>
            )}
            <Box component="span" aria-live="polite" sx={{ display: 'inline-flex' }}>
              {showLink && (
                <Box component="button" type="button" onClick={onResend} sx={rowLinkSx}>
                  {resendLabel}
                </Box>
              )}
            </Box>
          </Box>
          {changeLink}
        </Box>
      )}
      {!row && hasResend && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: `${spacing.md}px`,
            fontFamily: fontFamilies.body,
            fontSize: 14.5,
            fontWeight: 500,
            lineHeight: 1.4,
            color: colors.textSecondary,
          }}
        >
          {!showLink && left > 0 && (
            <>
              <MaterialSymbol name="schedule" size={18} />
              <span>{resendCountdownLabel.replace('{time}', formatTime(left))}</span>
            </>
          )}
          <Box component="span" aria-live="polite">
            {showLink && (
              <Box component="button" type="button" onClick={onResend} sx={linkSx}>
                {resendLabel}
              </Box>
            )}
          </Box>
        </Box>
      )}
    </Box>
  )
}

export default OTPBoxes
