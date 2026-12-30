import React, { useMemo } from 'react'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import PersonIcon from '@mui/icons-material/Person'
import CheckIcon from '@mui/icons-material/Check'
import AddIcon from '@mui/icons-material/Add'
import { tokens } from '@mitumba/tokens'
import type { AvatarSize, MitumbaAvatarProps, MitumbaAvatarGroupProps } from './MitumbaAvatar.types'

const sizeMap = {
  xs: 24,
  sm: 32,
  md: 44,
  lg: 64,
  xl: 80,
}

const fontSizeMap = {
  xs: 10,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
}

/** The colour pairs of the square mark. `ink` is #ECECE8, a value the design uses that has no token. */
const SQUARE_TONES = {
  earth: { bg: tokens.colors.earthLight, fg: tokens.colors.earthDark },
  green: { bg: tokens.colors.greenLight, fg: tokens.colors.greenDark },
  info: { bg: tokens.colors.infoLight, fg: tokens.colors.infoDark },
  ink: { bg: '#ECECE8', fg: tokens.colors.textPrimary },
} as const

const overlapFactorMap = {
  tight: 0.5,
  standard: 0.35,
  relaxed: 0.2,
}

/**
 * Premium "Living" Avatar primitive with 3D physicality and high-end animations.
 * Fulfills all professional requirements and refinements from Stanley.
 */
export function MitumbaAvatar({
  name,
  imageUrl,
  size = 'md',
  shape = 'circle',
  appearance = 'solid',
  tone = 'green',
  ring = false,
  alt,
  badge,
  status,
  actionIcon,
  notificationCount,
  notificationColor,
  subtitle,
  textAlignment,
  hasNewEvent,
  progress,
  selected,
  isStacked,
  isCTA,
  overflowCount,
  onClick,
}: MitumbaAvatarProps) {
  const key: AvatarSize = typeof size === 'number' ? 'md' : size
  const dimension = typeof size === 'number' ? size : sizeMap[size]

  const initials = useMemo(() => {
    if (!name) return <PersonIcon sx={{ fontSize: dimension * 0.6 }} />
    const words = name.trim().split(/\s+/)
    if (words.length === 1 && words[0]) return words[0].slice(0, 2).toUpperCase()
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase()
    return <PersonIcon sx={{ fontSize: dimension * 0.6 }} />
  }, [name, dimension])

  if (shape === 'square') {
    const pair = SQUARE_TONES[tone]
    const words = name ? name.trim().split(/\s+/).filter(Boolean) : []
    const letters = (words.length === 1 ? words[0].slice(0, 2) : words.slice(0, 2).map((w) => w[0]).join('')).toUpperCase()
    return (
      <Box
        component="span"
        role={alt ? 'img' : undefined}
        aria-label={alt}
        aria-hidden={alt ? undefined : true}
        data-shape="square"
        data-tone={tone}
        onClick={onClick}
        sx={{ position: 'relative', flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: dimension, height: dimension, boxSizing: 'border-box', borderRadius: `${Math.round(0.28 * dimension)}px`, overflow: 'hidden', bgcolor: pair.bg, color: pair.fg, boxShadow: ring ? `0 0 0 3px ${tokens.colors.white}` : undefined, fontFamily: tokens.typography.fontFamilies.heading, fontSize: `${Math.round(0.36 * dimension * 100) / 100}px`, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, cursor: onClick ? 'pointer' : 'default', userSelect: 'none' }}
      >
        {imageUrl ? <Box component="img" src={imageUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /> : letters}
      </Box>
    )
  }

  const renderAvatarCircle = () => {
    if (isCTA) {
      return (
        <Avatar
          sx={{
            width: dimension,
            height: dimension,
            bgcolor: tokens.colors.background,
            color: tokens.colors.textSecondary,
            border: `2px dashed ${tokens.colors.border}`,
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              bgcolor: tokens.colors.greenLight,
              borderColor: tokens.colors.green,
              color: tokens.colors.green,
            },
          }}
        >
          {actionIcon || <AddIcon />}
        </Avatar>
      )
    }

    if (overflowCount !== undefined) {
      return (
        <Avatar
          sx={{
            width: dimension,
            height: dimension,
            bgcolor: tokens.colors.divider,
            color: tokens.colors.textPrimary,
            fontSize: fontSizeMap[key],
            fontWeight: 'bold',
            border: `2px solid ${tokens.colors.surface}`,
          }}
        >
          +{overflowCount}
        </Avatar>
      )
    }

    const hasBorderDecorator = hasNewEvent || progress !== undefined

    return (
      <Box sx={{ position: 'relative', width: dimension, height: dimension, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Issue 2 & 3: High-End SVG Animations (Event & Progress) */}
        {hasBorderDecorator && (
          <Box
            component="svg"
            viewBox="0 0 100 100"
            sx={{
              position: 'absolute',
              // Absolute mathematical centering via translate
              width: dimension + 12,
              height: dimension + 12,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%) rotate(-90deg)',
              zIndex: 0,
              pointerEvents: 'none',
              overflow: 'visible',
            }}
          >
            {/* Track */}
            <circle cx="50" cy="50" r="44" fill="none" stroke={tokens.colors.divider} strokeWidth="2" opacity="0.2" />
            
            {progress !== undefined && (
              <Box
                component="circle"
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke={tokens.colors.green}
                strokeWidth="3"
                strokeDasharray="276" // 2 * PI * 44
                strokeLinecap="round"
                sx={{
                  transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  strokeDashoffset: 276 - (276 * progress) / 100,
                  transformOrigin: 'center',
                  animation: 'anime-progress 2.5s ease-out forwards',
                  '@keyframes anime-progress': {
                    '0%': { strokeDasharray: '2 15' },
                    '60%': { strokeDasharray: '15 10' },
                    '100%': { strokeDasharray: '276' }, // Segment length controlled by dashoffset
                  },
                }}
              />
            )}

            {hasNewEvent && (
              <Box
                component="circle"
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke={tokens.colors.green}
                strokeWidth="3"
                strokeLinecap="round"
                sx={{
                  transformOrigin: 'center',
                  animation: 'event-spin 3s linear infinite, event-solidify 2s ease-in-out forwards',
                  '@keyframes event-spin': {
                    '0%': { transform: 'rotate(0deg)' },
                    '100%': { transform: 'rotate(360deg)' },
                  },
                  '@keyframes event-solidify': {
                    '0%': { strokeDasharray: '5 25' },
                    '70%': { strokeDasharray: '60 10' },
                    '100%': { strokeDasharray: '276' },
                  },
                }}
              />
            )}
          </Box>
        )}

        <Avatar
          alt={name}
          src={imageUrl}
          sx={{
            width: '100%',
            height: '100%',
            fontSize: fontSizeMap[key],
            fontWeight: tokens.typography.fontWeights.extrabold,
            bgcolor: imageUrl ? 'transparent' : tokens.colors.green,
            color: tokens.colors.textOnGreen,
            border: selected 
              ? `2px solid ${tokens.colors.green}` 
              : `1px solid ${tokens.colors.divider}`,
            boxShadow: tokens.shadows.card,
            // The shell's account avatar: light green fill, dark green initials in the heading font, no ring or shadow.
            ...(appearance === 'soft' && {
              fontFamily: tokens.typography.fontFamilies.heading,
              fontSize: `${Math.max(12, Math.round(dimension * 0.38))}px`,
              bgcolor: imageUrl ? 'transparent' : tokens.colors.greenLight,
              color: tokens.colors.greenDark,
              border: selected ? `2px solid ${tokens.colors.green}` : 0,
              boxShadow: 'none',
            }),
            transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
            zIndex: 1,
            ...(isStacked && {
              border: `2px solid ${tokens.colors.surface}`,
            }),
          }}
        >
          {!imageUrl && initials}
        </Avatar>

        {/* Issue 4: Relocated & Polished Selected State Tick */}
        {selected && (
          <Box
            sx={{
              position: 'absolute',
              bottom: -2,
              right: -2,
              width: Math.max(16, dimension * 0.35),
              height: Math.max(16, dimension * 0.35),
              bgcolor: tokens.colors.green,
              borderRadius: tokens.radius.full,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: tokens.colors.white,
              boxShadow: tokens.shadows.deep,
              border: `2px solid ${tokens.colors.surface}`,
              zIndex: 3,
              transform: 'translateZ(25px)',
            }}
          >
            <CheckIcon sx={{ fontSize: '70%' }} />
          </Box>
        )}

        {notificationCount !== undefined && (
          <Box
            sx={{
              position: 'absolute',
              top: -2,
              right: -2,
              minWidth: 18,
              height: 18,
              bgcolor: notificationColor || tokens.colors.error,
              borderRadius: tokens.radius.full,
              color: tokens.colors.white,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 10,
              fontWeight: 'bold',
              border: `2px solid ${tokens.colors.surface}`,
              zIndex: 2,
              px: 0.5,
              transform: 'translateZ(20px)',
            }}
          >
            {notificationCount}
          </Box>
        )}

        {status && !actionIcon && !selected && (
          <Box
            sx={{
              position: 'absolute',
              bottom: 2,
              right: 2,
              width: dimension * 0.25,
              height: dimension * 0.25,
              minWidth: 10,
              minHeight: 10,
              bgcolor: status === 'online' ? tokens.colors.success : tokens.colors.textDisabled,
              borderRadius: tokens.radius.full,
              border: `2px solid ${tokens.colors.surface}`,
              zIndex: 2,
              transform: 'translateZ(15px)',
            }}
          />
        )}

        {actionIcon && !selected && (
          <Box
            sx={{
              position: 'absolute',
              bottom: -2,
              right: -2,
              width: dimension * 0.4,
              height: dimension * 0.4,
              minWidth: 24,
              minHeight: 24,
              bgcolor: tokens.colors.surface,
              borderRadius: tokens.radius.full,
              color: tokens.colors.textPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: `1px solid ${tokens.colors.divider}`,
              boxShadow: tokens.shadows.card,
              zIndex: 2,
              transform: 'translateZ(20px)',
              transition: 'all 0.2s ease',
              '&:hover': {
                bgcolor: tokens.colors.background,
                color: tokens.colors.green,
                transform: 'translateZ(25px) scale(1.1)',
              },
            }}
          >
            {React.cloneElement(actionIcon as React.ReactElement, { sx: { fontSize: dimension * 0.2 } })}
          </Box>
        )}

        {badge && !selected && !actionIcon && !status && (
          <Box
            sx={{
              position: 'absolute',
              bottom: -2,
              right: -2,
              width: dimension * 0.4,
              height: dimension * 0.4,
              minWidth: 20,
              minHeight: 20,
              bgcolor: tokens.colors.surface,
              borderRadius: tokens.radius.full,
              color: tokens.colors.textPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: `1px solid ${tokens.colors.divider}`,
              boxShadow: tokens.shadows.card,
              zIndex: 2,
              transform: 'translateZ(20px)',
            }}
          >
            {badge}
          </Box>
        )}
      </Box>
    )
  }

  return (
    <Box
      onClick={onClick}
      sx={{
        display: 'inline-flex',
        flexDirection: textAlignment === 'bottom' ? 'column' : 'row',
        alignItems: 'center',
        gap: tokens.spacing.xxs, 
        cursor: onClick ? 'pointer' : 'default',
        perspective: '1000px',
        '&:hover .avatar-main': {
          transform: 'rotateY(15deg) rotateX(-5deg) scale(1.1)',
          filter: 'brightness(1.05)',
        },
        '&:active .avatar-main': {
          transform: 'scale(1.02)',
        },
      }}
    >
      <Box
        className="avatar-main"
        sx={{
          position: 'relative',
          width: dimension,
          height: dimension,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transformStyle: 'preserve-3d',
        }}
      >
        {renderAvatarCircle()}
      </Box>

      {(name || subtitle || progress !== undefined) && textAlignment && (
        <Box
          sx={{
            textAlign: textAlignment === 'bottom' ? 'center' : 'left',
            // Tightened vertical/horizontal gap
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          {name && (
            <Typography
              sx={{
                fontWeight: tokens.typography.fontWeights.bold,
                fontSize: tokens.typography.fontSizes.base,
                color: tokens.colors.textPrimary,
                lineHeight: 1.1,
                whiteSpace: 'nowrap',
              }}
            >
              {name}
            </Typography>
          )}
          {(subtitle || (progress !== undefined && textAlignment === 'bottom')) && (
            <Typography
              sx={{
                fontSize: tokens.typography.fontSizes.sm,
                color: status === 'online' && textAlignment === 'side' ? tokens.colors.success : tokens.colors.textSecondary,
                fontWeight: status === 'online' ? 'bold' : 'normal',
                mt: '1px',
                whiteSpace: 'nowrap',
              }}
            >
              {progress !== undefined && textAlignment === 'bottom' ? `${progress}% complete` : subtitle}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  )
}

/**
 * Issue 5 & 6: Fixed Stacking, CTA layering, and Overlap Variants
 */
export function MitumbaAvatarGroup({
  children,
  max = 5,
  total,
  size = 'md',
  overlap = 'relaxed', // Small overlap by default as requested
  onAdd,
}: MitumbaAvatarGroupProps) {
  const childrenArray = React.Children.toArray(children)
  const showCount = Math.min(childrenArray.length, max)
  const totalCount = total || childrenArray.length
  const overflow = totalCount - showCount
  
  const dimension = sizeMap[size]
  const overlapValue = -(dimension * overlapFactorMap[overlap])

  return (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      {childrenArray.slice(0, showCount).map((child, index) => {
        const key = (child as React.ReactElement).props?.name || `avatar-${index}`
        return (
          <Box
            key={key}
            sx={{
              marginLeft: index === 0 ? 0 : overlapValue,
              zIndex: index, // Reverse z-index so first is on bottom, last on top
            }}
          >
            {React.cloneElement(child as React.ReactElement, { size, isStacked: true })}
          </Box>
        )
      })}

      {overflow > 0 && (
        <Box sx={{ marginLeft: overlapValue, zIndex: showCount }}>
          <MitumbaAvatar size={size} overflowCount={overflow} isStacked />
        </Box>
      )}

      {onAdd && (
        <Box sx={{ marginLeft: overlapValue, zIndex: showCount + 1 }}>
          <MitumbaAvatar size={size} isCTA onClick={onAdd} />
        </Box>
      )}
    </Box>
  )
}

export default MitumbaAvatar
