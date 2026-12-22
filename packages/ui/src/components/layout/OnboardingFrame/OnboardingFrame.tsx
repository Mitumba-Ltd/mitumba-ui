import React from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { alpha, useTheme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { Rosette } from './Rosette'
import type { OnboardingFrameProps } from './OnboardingFrame.types'

const { colors, spacing, radius, shadows } = tokens
const { textStyles } = tokens.typography
type TextStyle = (typeof textStyles)[keyof typeof textStyles]
const text = (s: TextStyle) => ({
  fontFamily: s.fontFamily,
  fontSize: s.fontSize,
  fontWeight: s.fontWeight,
  lineHeight: s.lineHeight,
  letterSpacing: s.letterSpacing,
})

/**
 * Sizes in px taken from the chosen designs, as plain dimensions (no token has these values):
 * the card and split form title 30 / 26, the band title 38 / 26, the split photo headline 38 on a laptop
 * and 22 on a phone, and the split supporting line 16.
 */
const FORM_TITLE = { laptop: 30, phone: 26 }
const BAND_TITLE = { laptop: 38, phone: 26 }
const SPLIT_HEADLINE = { laptop: 38, phone: 22 }
const SPLIT_SUPPORTING = 16

/** Draws the passed logo at a fixed height, in white when `white` is set. */
function Logo({ height, white = false, center = false, children }: { height: number; white?: boolean; center?: boolean; children: React.ReactNode }) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: center ? 'center' : 'flex-start',
        height,
        '& > *': { height: '100%', width: 'auto', display: 'block' },
        ...(white ? { filter: 'brightness(0) invert(1)' } : {}),
      }}
    >
      {children}
    </Box>
  )
}

interface TitleBlockProps {
  title?: string
  subtitle?: React.ReactNode
  phone: boolean
  /** 'ink' on white, 'light' on the band. */
  tone?: 'ink' | 'light'
  center?: boolean
  band?: boolean
  /** The card and split looks: the title is a plain 30 px (26 px on a phone), the chosen design's size. */
  card?: boolean
}

/** The page h1 and the line under it. */
function TitleBlock({ title, subtitle, phone, tone = 'ink', center = true, band = false, card = false }: TitleBlockProps) {
  if (!title && !subtitle) return null
  const light = tone === 'light'
  let titleStyle = phone ? textStyles.headlineSm : textStyles.headline
  if (band) titleStyle = phone ? textStyles.headlineSm : textStyles.display
  let titleSize: number = titleStyle.fontSize
  if (card) titleSize = phone ? FORM_TITLE.phone : FORM_TITLE.laptop
  if (band) titleSize = phone ? BAND_TITLE.phone : BAND_TITLE.laptop
  return (
    <Box sx={{ display: 'grid', gap: `${spacing.md}px`, justifyItems: center ? 'center' : 'start', textAlign: center ? 'center' : 'left' }}>
      {title && (
        <Box component="h1" sx={{ m: 0, ...text(titleStyle), fontSize: titleSize, fontWeight: tokens.typography.fontWeights.extrabold, color: light ? colors.white : colors.textPrimary }}>
          {title}
        </Box>
      )}
      {subtitle && (
        <Box component="div" sx={{ m: 0, ...text(textStyles.bodyLg), color: light ? alpha(colors.white, 0.9) : colors.textSecondary }}>
          {subtitle}
        </Box>
      )}
    </Box>
  )
}

/** The photo, its green and earth overlay, the white logo and the headline. */
function SplitPanel({ logo, split, phone }: { logo: React.ReactNode; split: NonNullable<OnboardingFrameProps['split']>; phone: boolean }) {
  const overlay = `linear-gradient(160deg, ${alpha(colors.greenDeep, 0.92)} 10%, ${alpha(colors.greenDeep, phone ? 0.6 : 0.55)} ${phone ? 60 : 55}%, ${alpha(colors.earthDark, phone ? 0.7 : 0.65)})`
  return (
    <Box
      sx={{
        position: 'absolute',
        left: 0,
        top: 0,
        ...(phone ? { right: 0, height: 178 } : { bottom: 0, width: 560 }),
        overflow: 'hidden',
        color: colors.white,
      }}
    >
      <Box component="img" src={split.image} alt="" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <Box sx={{ position: 'absolute', inset: 0, background: overlay }} />
      <Box sx={{ position: 'absolute', left: phone ? spacing.xl + 2 : spacing.huge, top: phone ? spacing.xl : 44 }}>
        <Logo height={phone ? 22 : 30} white>{logo}</Logo>
      </Box>
      <Box
        sx={
          phone
            ? { position: 'absolute', left: spacing.xl + 2, right: spacing.xl + 2, top: 70 }
            : { position: 'absolute', left: spacing.huge, right: 56, bottom: 56, display: 'grid', gap: `${spacing.basePlus}px` }
        }
      >
        <Box sx={{ ...text(textStyles.display), fontSize: phone ? SPLIT_HEADLINE.phone : SPLIT_HEADLINE.laptop, fontWeight: tokens.typography.fontWeights.extrabold, ...(phone ? { lineHeight: 1.2, letterSpacing: '-0.01em' } : {}) }}>{split.headline}</Box>
        {split.supporting && !phone && <Box sx={{ ...text(textStyles.bodyLg), fontSize: SPLIT_SUPPORTING, opacity: 0.9 }}>{split.supporting}</Box>}
      </Box>
    </Box>
  )
}

/**
 * The page every onboarding screen sits in, in three looks: a card on a rosette, a green band with the card
 * rising out of it, or a photo beside the form. It owns layout only.
 */
export function OnboardingFrame({
  variant = 'card',
  size = 'auto',
  wide = false,
  logo,
  title,
  subtitle,
  bandExtra,
  split,
  account,
  legal,
  plain = false,
  backdrop,
  children,
}: OnboardingFrameProps) {
  const theme = useTheme()
  const wideScreen = useMediaQuery(theme.breakpoints.up('md'))
  let phone = size === 'phone'
  if (size === 'auto') phone = !wideScreen
  const noChrome = phone && plain
  const showTitle = !noChrome
  const rosette = (props: { size: number; cx?: string; cy?: string; white?: boolean }) =>
    backdrop === undefined ? <Rosette size={props.size} cx={props.cx} cy={props.cy} white={props.white} /> : backdrop

  const root = {
    position: 'relative',
    boxSizing: 'border-box',
    minHeight: '100vh',
    overflow: 'hidden',
    bgcolor: colors.background,
    display: 'flex',
    flexDirection: 'column',
  } as const

  const accountSlot = account ? (
    <Box sx={{ position: 'absolute', right: phone ? spacing.basePlus : spacing.xxlPlus, top: phone ? spacing.md : 22, zIndex: 2 }}>{account}</Box>
  ) : null

  const cardWidth = wide ? 780 : 480
  const bandCardWidth = wide ? 820 : 500
  let titleTop = bandExtra ? 64 : 84
  if (phone) titleTop = 66

  // ------------------------------------------------------------------ card
  if (variant === 'card') {
    const card = (
      <Box
        sx={{
          boxSizing: 'border-box',
          width: phone ? 'auto' : cardWidth,
          maxWidth: '100%',
          mx: phone ? `${spacing.basePlus}px` : 0,
          mt: phone ? `${spacing.lg}px` : 0,
          padding: phone ? `${spacing.xxl}px ${spacing.xl}px` : `${spacing.xxxlPlus}px`,
          borderRadius: `${phone ? radius.xxl : radius.frame}px`,
          bgcolor: colors.surface,
          boxShadow: phone ? shadows.frameCompact : shadows.frame,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box sx={{ mb: `${phone || wide ? spacing.lgPlus : spacing.xxl}px` }}>
          <Logo height={phone ? 26 : 30} center>{logo}</Logo>
        </Box>
        {showTitle && (title || subtitle) && (
          <Box sx={{ mb: `${phone ? spacing.lg : spacing.xl}px` }}>
            <TitleBlock title={title} subtitle={subtitle} phone={phone} card />
          </Box>
        )}
        {children}
      </Box>
    )
    return (
      <Box component="main" sx={{ ...root, ...(phone ? {} : { alignItems: 'center', justifyContent: 'center', py: `${spacing.huge}px`, gap: `${spacing.xl}px` }) }}>
        {rosette(phone ? { size: 700, cy: '22%' } : { size: 1250 })}
        {accountSlot}
        {card}
        {showTitle && legal && <Box sx={{ position: 'relative', zIndex: 1, mt: phone ? `${spacing.lg}px` : 0, pb: phone ? `${spacing.lg}px` : 0 }}>{legal}</Box>}
      </Box>
    )
  }

  // ------------------------------------------------------------------ band
  if (variant === 'band') {
    let bandHeight = phone ? 236 : 310
    let cardTop = phone ? 160 : 190
    if (noChrome) {
      bandHeight = 120
      cardTop = 74
    } else if (bandExtra && !phone) {
      bandHeight = 330
      cardTop = 254
    } else if (subtitle) {
      cardTop = phone ? 186 : 220
    }
    const overlap = bandHeight - cardTop
    let bandBackdrop: React.ReactNode = backdrop
    if (backdrop === undefined) bandBackdrop = phone ? <Rosette size={620} cy="60%" white /> : <Rosette size={1400} cy="40%" white />
    return (
      <Box component="main" sx={root}>
        <Box sx={{ position: 'absolute', left: phone ? spacing.lg : 36, top: phone ? 22 : spacing.xxlPlus, zIndex: 2 }}>
          <Logo height={phone ? 22 : 26} white>{logo}</Logo>
        </Box>
        {accountSlot}
        <Box component="header" sx={{ position: 'relative', height: bandHeight, flex: 'none', overflow: 'hidden', bgcolor: colors.greenDark }}>
          {bandBackdrop}
          {showTitle && (
            <Box sx={{ position: 'absolute', left: 0, right: 0, top: titleTop, px: `${spacing.xl + 2}px`, display: 'grid', justifyItems: 'center', gap: `${spacing.md}px` }}>
              <TitleBlock title={title} subtitle={subtitle} phone={phone} tone="light" band />
              {bandExtra && !phone && <Box sx={{ width: 460, mt: `${spacing.md}px`, textAlign: 'left' }}>{bandExtra}</Box>}
            </Box>
          )}
        </Box>
        <Box
          sx={{
            boxSizing: 'border-box',
            position: 'relative',
            zIndex: 1,
            width: phone ? 'auto' : bandCardWidth,
            maxWidth: '100%',
            mx: phone ? `${spacing.base}px` : 'auto',
            mt: `${-overlap}px`,
            padding: phone ? `${spacing.xxl}px ${spacing.lgPlus}px` : `${spacing.xxxl}px ${spacing.xxxlPlus}px`,
            borderRadius: `${phone ? radius.xxl : radius.dialog}px`,
            bgcolor: colors.surface,
            boxShadow: phone ? shadows.frameCompact : shadows.frame,
          }}
        >
          {children}
          {phone && showTitle && legal && <Box sx={{ mt: `${spacing.lgPlus}px` }}>{legal}</Box>}
        </Box>
        {!phone && legal && <Box sx={{ mt: 'auto', pt: `${spacing.xxl}px`, pb: `${spacing.xxl}px`, position: 'relative', zIndex: 1 }}>{legal}</Box>}
        {phone && <Box sx={{ height: spacing.xxl }} />}
      </Box>
    )
  }

  // ----------------------------------------------------------------- split
  const form = (
    <Box sx={{ width: phone ? 'auto' : 420, maxWidth: '100%', mx: 'auto', display: 'grid', gap: `${phone ? spacing.lg : spacing.xl}px`, alignContent: 'start' }}>
      {!split && <Logo height={phone ? 26 : 30}>{logo}</Logo>}
      {showTitle && <TitleBlock title={title} subtitle={subtitle} phone={phone} center={false} card />}
      {children}
    </Box>
  )
  if (phone) {
    return (
      <Box component="main" sx={{ ...root, bgcolor: colors.surface }}>
        {split && <SplitPanel logo={logo} split={split} phone />}
        {accountSlot}
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            mt: '150px',
            flex: 1,
            padding: `${spacing.xxl}px ${spacing.xl}px`,
            borderRadius: `${radius.xxl}px ${radius.xxl}px 0 0`,
            bgcolor: colors.surface,
            boxShadow: shadows.frameCompact,
          }}
        >
          {form}
          {showTitle && legal && <Box sx={{ mt: `${spacing.xl + 2}px` }}>{legal}</Box>}
        </Box>
      </Box>
    )
  }
  return (
    <Box component="main" sx={{ ...root, bgcolor: colors.surface }}>
      {split && <SplitPanel logo={logo} split={split} phone={false} />}
      {accountSlot}
      <Box sx={{ ml: '560px', flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', py: `${spacing.huge}px` }}>{form}</Box>
        {legal && <Box sx={{ pb: '26px' }}>{legal}</Box>}
      </Box>
    </Box>
  )
}

export default OnboardingFrame
