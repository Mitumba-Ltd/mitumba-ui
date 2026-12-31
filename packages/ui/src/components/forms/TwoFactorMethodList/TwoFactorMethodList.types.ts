import type React from 'react'
import type { HeadingLevel } from '../../../types/semantic'

export type TwoFactorMethodType = 'totp' | 'sms' | 'email' | 'passkey'

export interface TwoFactorMethodView {
  /** Method ID */
  id: string
  /** Method type */
  type: TwoFactorMethodType
  /** Custom label (falls back to type name if null) */
  label: string | null
  /** Whether this method is enabled */
  enabled: boolean
  /** Whether this is the primary method */
  isPrimary: boolean
  /** Whether verification is still pending (verified_at == null) */
  pending: boolean
  /** Last used timestamp */
  lastUsedAt?: string | null
  /** `rows` look: the whole line under the name, for example "Added 3 Nov · last used today". Replaces "Last used …". */
  detail?: string | null
  /** An icon that replaces the one of the method's type, for example the device the passkey lives on. */
  icon?: React.ReactNode
}

export interface TwoFactorMethodListProps {
  /** List of 2FA methods */
  methods: TwoFactorMethodView[]
  /** Loading state */
  loading?: boolean
  /** Called to add a new method */
  onAdd: () => void
  /** Called to enable a method */
  onEnable: (id: string) => void
  /** Called to disable a method */
  onDisable: (id: string) => void
  /** Called to delete a method */
  onDelete: (id: string) => void
  /** Called to set a method as primary */
  onSetPrimary: (id: string) => void
  /** Called to resume verifying a pending method */
  onVerifyPending?: (id: string) => void
  /**
   * Emits h1-h6 for the "Two-Factor Methods" section title when provided;
   * omitting it preserves the current non-heading title element. Visual
   * size/weight are unaffected.
   */
  titleLevel?: HeadingLevel
  /**
   * `cards` is today's look: a heading with Add method, then a card per method. `rows` is the marketplace Security list: no heading,
   * one card of rows with a 44 px tinted icon tile, and the add button under it.
   * @default 'cards'
   */
  appearance?: 'cards' | 'rows'
  /** The add button's text. Default "Add method". */
  addLabel?: string
}
