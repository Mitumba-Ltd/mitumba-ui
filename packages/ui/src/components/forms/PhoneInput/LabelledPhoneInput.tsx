import React, { useId, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { LabelledField, describedBy, fieldBoxSx, fieldInputSx, fieldText, focusRing, hitArea48 } from '../../../internal/LabelledField'
import { groupNationalDigits, maxNationalDigits, nationalPlaceholder, useMitumbaFormat } from '../../../format'
import type { PhoneInputProps } from './PhoneInput.types'

const { colors, spacing, radius } = tokens
const { fontFamilies } = tokens.typography

// Values from the design kit where it differs from the nearest token: the calling code is 34 px
// high with 10 px after it and a 2 px margin, plus a decorative 18 px chevron 4 px after the code;
// the chip is padded 0 10 px; the Verify button's text is 13.5 px (`textStyles.buttonSm` is 14).

function Spinner() {
  return (
    <Box
      component="span"
      aria-hidden
      data-testid="verify-spinner"
      sx={{
        display: 'inline-block',
        width: 16,
        height: 16,
        borderRadius: '50%',
        boxSizing: 'border-box',
        border: '2px solid rgba(255,255,255,.35)',
        borderTopColor: colors.white,
        animation: 'mitumba-verify-spin 0.8s linear infinite',
        '@keyframes mitumba-verify-spin': { to: { transform: 'rotate(360deg)' } },
        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
      }}
    />
  )
}

/** The labelled phone field: the calling code as a prefix and a Verified chip or a Verify button inside. */
export function LabelledPhoneInput({
  value,
  onChange,
  error,
  disabled = false,
  phone,
  label,
  help,
  verified = false,
  verifiedLabel,
  onVerify,
  verifyLabel,
  verifying = false,
  id: idProp,
}: PhoneInputProps) {
  const context = useMitumbaFormat()
  const plan = phone ?? context.phone
  const maxDigits = maxNationalDigits(plan)
  const [focused, setFocused] = useState(false)
  const generated = useId()
  const id = idProp ?? generated
  const ids = { labelId: `${id}-label`, codeId: `${id}-code`, chipId: `${id}-chip`, helpId: `${id}-help`, errorId: `${id}-error` }
  const showChip = verified && Boolean(verifiedLabel)
  const showButton = !verified && Boolean(onVerify) && Boolean(verifyLabel)

  return (
    <LabelledField htmlFor={id} labelId={ids.labelId} label={label} help={help} error={error} helpId={ids.helpId} errorId={ids.errorId}>
      <Box sx={fieldBoxSx({ error: Boolean(error), disabled })}>
        <Box
          component="span"
          id={ids.codeId}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            flex: 'none',
            gap: `${spacing.xs}px`,
            height: 34,
            pr: `${spacing.mdPlus}px`,
            mr: '2px',
            borderRight: `1px solid ${colors.divider}`,
            ...fieldText.input,
            fontWeight: 600,
            color: disabled ? colors.disabledText : colors.textPrimary,
            userSelect: 'none',
          }}
        >
          {plan.callingCode}
          <MaterialSymbol name="expand_more" size={18} color={colors.textSecondary} />
        </Box>
        <Box
          component="input"
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          value={focused ? value : groupNationalDigits(value)}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value.replace(/\D/g, '').slice(0, maxDigits))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          disabled={disabled}
          placeholder={nationalPlaceholder(plan)}
          aria-labelledby={`${ids.labelId} ${ids.codeId}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy({ help, error, helpId: ids.helpId, errorId: ids.errorId }, showChip ? ids.chipId : undefined)}
          sx={fieldInputSx}
        />
        {showChip && (
          <Box
            component="span"
            id={ids.chipId}
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              flex: 'none',
              gap: `${spacing.xs}px`,
              height: 28,
              px: '10px',
              borderRadius: `${radius.control}px`,
              bgcolor: colors.greenLight,
              color: colors.greenDark,
              fontFamily: fontFamilies.body,
              fontSize: 13,
              fontWeight: 700,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            <MaterialSymbol name="verified" size={16} filled />
            {verifiedLabel}
          </Box>
        )}
        {showButton && (
          <Box
            component="button"
            type="button"
            onClick={onVerify}
            disabled={disabled || verifying}
            aria-busy={verifying || undefined}
            aria-describedby={ids.labelId}
            sx={[
              {
                display: 'inline-flex',
                alignItems: 'center',
                flex: 'none',
                gap: `${spacing.sm}px`,
                height: 34,
                m: 0,
                px: `${spacing.basePlus}px`,
                border: 'none',
                borderRadius: `${radius.full}px`,
                bgcolor: colors.greenDark,
                color: colors.white,
                fontFamily: fontFamilies.body,
                fontSize: 13.5,
                fontWeight: 700,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                '&:disabled': { cursor: 'default' },
              },
              hitArea48,
              focusRing,
            ]}
          >
            {verifying && <Spinner />}
            {verifyLabel}
          </Box>
        )}
      </Box>
    </LabelledField>
  )
}

export default LabelledPhoneInput
