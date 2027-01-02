import React from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import { tokens } from '@mitumba/tokens'
import { MitumbaModal } from '../../feedback/MitumbaModal'
import { MitumbaTextField } from '../../foundation/MitumbaTextField'
import { MitumbaSelect } from '../../foundation/MitumbaSelect'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { AddAddressPanel } from './AddAddressPanel'
import type { AddAddressModalProps, AddressFormData } from './AddAddressModal.types'
import { useMitumbaFormat } from '../../../format'

/**
 * AddAddressModal — inline delivery address form built on MitumbaModal.
 * Used during checkout so users don't leave the page to add an address.
 */
export function AddAddressModal({
  open,
  onClose,
  onSave,
  saving = false,
  error,
  isFirstAddress = false,
  titleLevel,
  region,
  phone,
  initialValues,
  title = 'Add Delivery Address',
  subtitle = 'Where should we deliver your items?',
  saveLabel = 'Save Address',
  look = 'dialog',
  labels,
}: AddAddressModalProps) {
  const context = useMitumbaFormat()
  const regionFormat = region ?? context.region
  const phoneFormat = phone ?? context.phone
  const regionOptions = React.useMemo(
    () => regionFormat.options.map((option) => ({ label: option, value: option })),
    [regionFormat.options],
  )
  const regionWord = regionFormat.label.toLowerCase()
  const minPhoneDigits = Math.min(...phoneFormat.nationalLength)
  const startForm = React.useCallback((): AddressFormData => ({
    label: '',
    fullName: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    county: '',
    isDefault: isFirstAddress,
    ...initialValues,
  }), [isFirstAddress, initialValues])
  const [form, setForm] = React.useState<AddressFormData>(startForm)
  const [touched, setTouched] = React.useState<Record<string, boolean>>({})
  // With prefill values, each opening (and a different set of values) starts from them.
  const initialKey = initialValues ? JSON.stringify(initialValues) : null
  React.useEffect(() => {
    if (initialKey === null || !open) return
    setForm(startForm())
    setTouched({})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialKey])

  const set = (field: keyof AddressFormData) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const errors: Record<string, string> = {}
  if (!form.label.trim()) errors.label = 'Label is required'
  if (!form.fullName.trim()) errors.fullName = 'Full name is required'
  if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < minPhoneDigits) errors.phone = 'Enter a valid phone number'
  if (!form.line1.trim()) errors.line1 = 'Address line 1 is required'
  if (!form.city.trim()) errors.city = 'City is required'
  if (!form.county) errors.county = `Please select a ${regionWord}`

  const isValid = Object.keys(errors).length === 0

  const handleSave = () => {
    if (!isValid) {
      setTouched({ label: true, fullName: true, phone: true, line1: true, city: true, county: true })
      return
    }
    onSave(form)
  }

  if (look === 'panel') {
    return (
      <AddAddressPanel
        open={open}
        onClose={onClose}
        onSave={handleSave}
        saving={saving}
        error={error}
        title={title === 'Add Delivery Address' ? undefined : title}
        saveLabel={saveLabel === 'Save Address' ? undefined : saveLabel}
        titleLevel={titleLevel}
        labels={labels}
        form={form}
        errors={errors}
        touched={touched}
        set={set}
        setDefault={(value) => setForm((prev) => ({ ...prev, isDefault: value }))}
        regionLabel={regionFormat.label}
        regionPlaceholder={`Select ${regionWord}`}
        regionOptions={regionOptions}
      />
    )
  }

  return (
    <MitumbaModal
      open={open}
      onClose={onClose}
      title={title}
      subtitle={subtitle}
      titleLevel={titleLevel}
      loading={saving}
      maxWidth={500}
      actions={
        <MitumbaPrimaryButton
          label={saveLabel}
          onClick={handleSave}
          loading={saving}
          disabled={saving}
          fullWidth
        />
      }
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: `${tokens.spacing.base}px` }}>
        {error && (
          <Typography
            role="alert"
            sx={{
              color: tokens.colors.error,
              fontSize: tokens.typography.fontSizes.sm,
              bgcolor: tokens.colors.errorLight,
              px: `${tokens.spacing.base}px`,
              py: `${tokens.spacing.sm}px`,
              borderRadius: `${tokens.radius.md}px`,
            }}
          >
            {error}
          </Typography>
        )}

        <MitumbaTextField
          label="Label"
          hint='e.g. "Home", "Office"'
          value={form.label}
          onChange={set('label')}
          error={touched.label ? errors.label : undefined}
        />

        <MitumbaTextField
          label="Full name"
          hint="Recipient name"
          value={form.fullName}
          onChange={set('fullName')}
          error={touched.fullName ? errors.fullName : undefined}
        />

        <MitumbaTextField
          label="Phone number"
          hint="0712 345 678"
          value={form.phone}
          onChange={set('phone')}
          error={touched.phone ? errors.phone : undefined}
        />

        <MitumbaTextField
          label="Address line 1"
          hint="Street, building"
          value={form.line1}
          onChange={set('line1')}
          error={touched.line1 ? errors.line1 : undefined}
        />

        <MitumbaTextField
          label="Address line 2"
          hint="Apartment, suite (optional)"
          value={form.line2}
          onChange={set('line2')}
        />

        <MitumbaTextField
          label="City / Town"
          hint="e.g. Westlands, Kisumu CBD"
          value={form.city}
          onChange={set('city')}
          error={touched.city ? errors.city : undefined}
        />

        <MitumbaSelect
          label={regionFormat.label}
          value={form.county}
          onChange={(val) => { set('county')(val as string); setTouched((p) => ({ ...p, county: true })) }}
          options={regionOptions}
          placeholder={`Select ${regionWord}`}
          error={touched.county ? errors.county : undefined}
        />

        <FormControlLabel
          control={
            <Checkbox
              checked={form.isDefault}
              onChange={(e) => setForm((prev) => ({ ...prev, isDefault: e.target.checked }))}
              sx={{ color: tokens.colors.green, '&.Mui-checked': { color: tokens.colors.green } }}
            />
          }
          label={
            <Typography sx={{ fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.textSecondary }}>
              Set as default delivery address
            </Typography>
          }
        />
      </Box>
    </MitumbaModal>
  )
}

export default AddAddressModal
