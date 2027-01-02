import React, { useState, useEffect, useRef } from 'react'
import Box from '@mui/material/Box'
import WifiOffIcon from '@mui/icons-material/WifiOff'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { MitumbaBanner } from '../MitumbaBanner'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import type { OfflineBannerProps } from './OfflineBanner.types'

/**
 * Premium Offline Status Banner.
 * Inherits the high-fidelity 'Passive Alert' architecture.
 * Automatically detects and responds to connection changes.
 */
const BACK_ONLINE_MS = 3000
/** Bottom bar height (84) plus 12: the chosen marketplace toast clears the phone's bottom bar. */
const MARKETPLACE_PHONE_BOTTOM = 96
const { colors, radius, shadows, spacing, typography, zIndex } = tokens

export function OfflineBanner({ onRetry, sx, variant = 'banner', detail, backOnlineLabel, bottomOffset, look = 'card', message, retryLabel }: OfflineBannerProps) {
  const [isOnline, setIsOnline] = useState(
    typeof window !== 'undefined' ? window.navigator.onLine : true,
  )

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const [backOnline, setBackOnline] = useState(false)
  const wasOffline = useRef(!isOnline)
  useEffect(() => {
    if (!isOnline) {
      wasOffline.current = true
      setBackOnline(false)
      return undefined
    }
    if (!wasOffline.current || !backOnlineLabel) return undefined
    wasOffline.current = false
    setBackOnline(true)
    const timer = setTimeout(() => setBackOnline(false), BACK_ONLINE_MS)
    return () => clearTimeout(timer)
  }, [isOnline, backOnlineLabel])

  if (variant === 'toast') {
    const showing = !isOnline || backOnline
    const marketplace = look === 'marketplace'
    const edge = bottomOffset
    return (
      <Box
        role="status"
        data-variant="toast"
        sx={{
          position: 'fixed', left: 0, right: 0, bottom: edge ?? spacing.xxl, display: 'flex', justifyContent: 'center', px: `${spacing.base}px`, pointerEvents: 'none', zIndex: zIndex.toast,
          '@media (max-width:767.95px)': { bottom: edge ?? (marketplace ? MARKETPLACE_PHONE_BOTTOM : spacing.base) },
        }}
      >
        {showing ? (
          <Box
            sx={{
              pointerEvents: 'auto', boxSizing: 'border-box', width: '100%', maxWidth: 640, display: 'flex', alignItems: 'flex-start', gap: `${spacing.base}px`, px: `${marketplace ? spacing.base : spacing.xl}px`, py: `${marketplace ? spacing.md : spacing.base}px`,
              ...(marketplace ? { '@media (min-width:768px)': { px: `${spacing.xl}px` } } : {}),
              borderRadius: `${radius.control}px`, boxShadow: shadows.deep, bgcolor: isOnline ? colors.successLight : colors.warningLight,
              border: marketplace ? 0 : `1px solid ${isOnline ? colors.successBorder : colors.warningBorder}`, color: colors.textPrimary, fontFamily: typography.fontFamilies.body,
            }}
          >
            <MaterialSymbol name={isOnline ? 'cloud_done' : 'cloud_off'} size={22} color={isOnline ? colors.successDark : colors.warningDark} />
            <Box sx={{ flex: 1, minWidth: 0, fontSize: typography.fontSizes.base, lineHeight: 1.45 }}>
              {marketplace && !isOnline && message ? message : (
                <>
                  <Box component="span" sx={{ display: 'block', fontWeight: 700 }}>{isOnline ? backOnlineLabel : 'You are currently offline'}</Box>
                  {!isOnline && detail ? <Box component="span" sx={{ display: 'block' }}>{detail}</Box> : null}
                </>
              )}
            </Box>
            {!isOnline && onRetry ? (
              <Box component="button" type="button" onClick={onRetry} sx={{ m: 0, p: 0, minHeight: 44, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: typography.fontFamilies.heading, fontWeight: 700, fontSize: typography.fontSizes.base, whiteSpace: 'nowrap', color: colors.greenDark, textDecoration: marketplace ? 'none' : 'underline', textUnderlineOffset: '3px', '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } }}>
                {retryLabel ?? 'Retry'}
              </Box>
            ) : null}
          </Box>
        ) : null}
      </Box>
    )
  }

  if (isOnline) return null

  return (
    <MitumbaBanner
      severity="warning"
      title="You are currently offline"
      icon={<WifiOffIcon />}
      action={
        <MitumbaPrimaryButton
          label="Retry"
          size="small"
          onClick={onRetry}
          variant="secondary"
          sx={{ height: 28, fontSize: 11, borderRadius: tokens.radius.full }}
        />
      }
      sx={sx}
    >
      {detail ?? 'Please check your internet connection to continue browsing the marketplace.'}
    </MitumbaBanner>
  )
}

export default OfflineBanner
