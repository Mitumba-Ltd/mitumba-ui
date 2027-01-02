import React from 'react'
import Box from '@mui/material/Box'
import Dialog from '@mui/material/Dialog'
import Slide from '@mui/material/Slide'
import IconButton from '@mui/material/IconButton'
import useMediaQuery from '@mui/material/useMediaQuery'
import type { TransitionProps } from '@mui/material/transitions'
import { alpha } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import { MitumbaTextField } from '../../foundation/MitumbaTextField'
import { MitumbaSelect } from '../../foundation/MitumbaSelect'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import type { HeadingLevel } from '../../../types/semantic'
import type { AddAddressPanelLabels, AddressFormData } from './AddAddressModal.types'

const { colors, spacing, typography, radius, shadows } = tokens
const PANEL_WIDTH = 480
const NORMAL_MS = parseInt(tokens.motion.durations.normal, 10)

export const DEFAULT_PANEL_LABELS: AddAddressPanelLabels = {
  title: 'Add an address',
  close: 'Close',
  cancel: 'Cancel',
  save: 'Save address',
  label: 'Label',
  labelHelp: 'For you only, like Home or Work.',
  fullName: 'Full name',
  line1: 'Address line 1',
  line2: 'Address line 2',
  optional: '(optional)',
  city: 'City or town',
  phone: 'Phone for the rider',
  phoneHelp: 'Riders call this number.',
  makeDefault: 'Use as my default address',
}

// eslint-disable-next-line prefer-arrow-callback
const SlideLeft = React.forwardRef(function SlideLeft(props: TransitionProps & { children: React.ReactElement }, ref: React.Ref<unknown>) {
  // eslint-disable-next-line react/jsx-props-no-spreading
  return <Slide direction="left" ref={ref} {...props} />
})

export interface AddAddressPanelProps {
  open: boolean
  onClose: () => void
  onSave: () => void
  saving: boolean
  error?: string
  title?: string
  saveLabel?: string
  titleLevel?: HeadingLevel
  labels?: Partial<AddAddressPanelLabels>
  form: AddressFormData
  errors: Record<string, string>
  touched: Record<string, boolean>
  set: (field: keyof AddressFormData) => (value: string) => void
  setDefault: (value: boolean) => void
  regionLabel: string
  regionPlaceholder: string
  regionOptions: Array<{ label: string; value: string }>
}

const idFor = (() => { let n = 0; return () => { n += 1; return `mitumba-add-address-${n}` } })()

/** The chosen add-address look: a 480 px panel from the right on a laptop, a full screen with a fixed Save bar on a phone. */
export function AddAddressPanel({
  open, onClose, onSave, saving, error, title, saveLabel, titleLevel, labels: labelsProp, form, errors, touched, set, setDefault, regionLabel, regionPlaceholder, regionOptions,
}: AddAddressPanelProps) {
  const t = { ...DEFAULT_PANEL_LABELS, ...labelsProp }
  const phone = useMediaQuery('(max-width:599.95px)')
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const titleId = React.useMemo(() => idFor(), [])
  const px = phone ? spacing.lg : spacing.xxl
  const field = (name: keyof AddressFormData, label: string, hint: string, extra: { help?: string; type?: 'tel'; autoComplete?: string; inputMode?: 'tel' } = {}) => (
    <MitumbaTextField
      label={label}
      hint={hint}
      value={String(form[name])}
      onChange={set(name)}
      error={touched[name] ? errors[name] : undefined}
      helperText={extra.help}
      size="form"
      labelPlacement="above"
      type={extra.type}
      inputMode={extra.inputMode}
      autoComplete={extra.autoComplete}
    />
  )
  const pair = (a: React.ReactNode, b: React.ReactNode) => (
    <Box sx={{ display: 'grid', gridTemplateColumns: phone ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))', gap: `${spacing.base + 2}px ${spacing.lg}px`, alignItems: 'start' }}>{a}{b}</Box>
  )
  const optionalLabel = `${t.line2} ${t.optional}`

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={phone}
      TransitionComponent={phone ? undefined : SlideLeft}
      transitionDuration={reducedMotion ? 0 : NORMAL_MS}
      sx={{ '& .MuiDialog-container': { justifyContent: 'flex-end', alignItems: 'stretch' } }}
      slotProps={{ backdrop: { sx: { backgroundColor: alpha(colors.backgroundDark, 0.4) } } }}
      PaperProps={{
        'aria-labelledby': titleId,
        'data-look': 'panel',
        sx: {
          m: 0,
          width: phone ? '100%' : PANEL_WIDTH,
          maxWidth: '100%',
          height: '100%',
          maxHeight: 'none',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 0,
          boxShadow: shadows.drawer,
          backgroundColor: colors.white,
          backgroundImage: 'none',
          overflow: 'hidden',
          fontFamily: typography.fontFamilies.body,
        },
      }}
    >
      <Box
        sx={{
          flex: 'none', display: 'flex', alignItems: 'center', gap: `${spacing.xs}px`, boxSizing: 'border-box', borderBottom: `1px solid ${colors.divider}`,
          ...(phone ? { height: 56, px: `${spacing.md}px` } : { py: `${spacing.xl}px`, px: `${px}px`, flexDirection: 'row-reverse', justifyContent: 'space-between' }),
        }}
      >
        <IconButton
          aria-label={t.close}
          onClick={onClose}
          sx={{ flex: 'none', width: 44, height: 44, color: colors.textPrimary, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}
        >
          <MaterialSymbol name="close" size={24} />
        </IconButton>
        <SemanticTitle
          titleLevel={titleLevel}
          id={titleId}
          sx={{ m: 0, flex: phone ? 1 : 'none', minWidth: 0, fontFamily: typography.fontFamilies.heading, fontWeight: 800, fontSize: phone ? typography.fontSizes.lg : typography.fontSizes.xl, color: colors.textPrimary }}
        >
          {title ?? t.title}
        </SemanticTitle>
      </Box>

      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', px: `${px}px`, py: phone ? `${spacing.lg}px` : `${spacing.xl}px`, display: 'flex', flexDirection: 'column', gap: `${spacing.base}px` }}>
        {error ? (
          <Box role="alert" sx={{ color: colors.errorDark, bgcolor: colors.errorLight, fontSize: typography.fontSizes.base, px: `${spacing.base}px`, py: `${spacing.md}px`, borderRadius: `${radius.lg}px` }}>{error}</Box>
        ) : null}
        {pair(
          field('label', t.label, 'Home', { help: t.labelHelp }),
          field('fullName', t.fullName, '', { autoComplete: 'name' }),
        )}
        {field('line1', t.line1, '', { autoComplete: 'address-line1' })}
        {field('line2', optionalLabel, '', { autoComplete: 'address-line2' })}
        {pair(
          field('city', t.city, '', { autoComplete: 'address-level2' }),
          <MitumbaSelect
            label={regionLabel}
            value={form.county}
            onChange={(val) => set('county')(val as string)}
            options={regionOptions}
            placeholder={regionPlaceholder}
            error={touched.county ? errors.county : undefined}
            size="form"
            labelPlacement="above"
          />,
        )}
        {field('phone', t.phone, '', { help: t.phoneHelp, type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}
        <Box component="label" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md + 2}px`, minHeight: 44, cursor: 'pointer', fontSize: typography.fontSizes.basePlus, color: colors.textPrimary }}>
          <Box
            component="input"
            type="checkbox"
            checked={form.isDefault}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDefault(e.target.checked)}
            sx={{ width: 22, height: 22, m: 0, accentColor: colors.greenDark, flex: 'none', cursor: 'pointer' }}
          />
          {t.makeDefault}
        </Box>
      </Box>

      <Box
        sx={{
          flex: 'none', boxSizing: 'border-box', borderTop: `1px solid ${colors.divider}`, display: 'flex', gap: `${spacing.base}px`, justifyContent: 'flex-end',
          ...(phone ? { px: `${px}px`, pt: `${spacing.mdPlus}px`, pb: 'calc(10px + env(safe-area-inset-bottom, 18px))' } : { px: `${px}px`, py: `${spacing.base}px` }),
        }}
      >
        {phone ? null : (
          <MitumbaPrimaryButton label={t.cancel} variant="ghost" height={44} onClick={onClose} disabled={saving} sx={{ bgcolor: colors.background, color: colors.textPrimary }} />
        )}
        <MitumbaPrimaryButton label={saveLabel ?? t.save} variant="greenDark" height={phone ? 52 : 44} fullWidth={phone} onClick={onSave} loading={saving} disabled={saving} />
      </Box>
    </Dialog>
  )
}
