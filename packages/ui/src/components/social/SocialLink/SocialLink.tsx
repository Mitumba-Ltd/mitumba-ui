import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { FACEBOOK_PATH, INSTAGRAM_PATH, TIKTOK_PATH, WHATSAPP_PATH, X_PATH } from './marks'
import type { NetworkLinkProps, SocialLinkProps, SocialNetwork } from './SocialLink.types'

const { colors } = tokens

const PATHS: Record<SocialNetwork, string> = {
  instagram: INSTAGRAM_PATH,
  facebook: FACEBOOK_PATH,
  x: X_PATH,
  whatsapp: WHATSAPP_PATH,
  tiktok: TIKTOK_PATH,
}

/**
 * A link to a social profile with the network's current mark. A plain anchor with an accessible name, a visible
 * focus ring and a 44 px target, so it renders and works on the server and with JavaScript off.
 * Import `InstagramLink`, `FacebookLink`, `XLink`, `WhatsAppLink` or `TikTokLink` to bundle one mark only.
 */
export function SocialLink({ network, href, label, size = 'default', tone = 'neutral', external = true, sx }: SocialLinkProps) {
  const box = size === 'compact' ? 36 : 44
  const mark = size === 'compact' ? 20 : 24
  return (
    <Box
      component="a"
      href={href}
      aria-label={label}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      data-network={network}
      sx={[
        {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: box,
          height: box,
          borderRadius: '50%',
          color: tone === 'brand' ? colors.actionPrimary : colors.textPrimary,
          textDecoration: 'none',
          '&:hover': { backgroundColor: colors.greenLight, color: colors.actionPrimaryHover },
          '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <svg width={mark} height={mark} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d={PATHS[network]} />
      </svg>
    </Box>
  )
}

export function InstagramLink({ href, label, size, tone, external, sx }: NetworkLinkProps) {
  return <SocialLink network="instagram" href={href} label={label} size={size} tone={tone} external={external} sx={sx} />
}

export function FacebookLink({ href, label, size, tone, external, sx }: NetworkLinkProps) {
  return <SocialLink network="facebook" href={href} label={label} size={size} tone={tone} external={external} sx={sx} />
}

export function XLink({ href, label, size, tone, external, sx }: NetworkLinkProps) {
  return <SocialLink network="x" href={href} label={label} size={size} tone={tone} external={external} sx={sx} />
}

export function WhatsAppLink({ href, label, size, tone, external, sx }: NetworkLinkProps) {
  return <SocialLink network="whatsapp" href={href} label={label} size={size} tone={tone} external={external} sx={sx} />
}

export function TikTokLink({ href, label, size, tone, external, sx }: NetworkLinkProps) {
  return <SocialLink network="tiktok" href={href} label={label} size={size} tone={tone} external={external} sx={sx} />
}

export default SocialLink
