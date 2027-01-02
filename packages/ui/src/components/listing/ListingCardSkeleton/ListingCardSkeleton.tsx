import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MitumbaSkeleton } from '../../feedback/MitumbaSkeleton'

/**
 * `card` (default) mirrors the bordered ListingCard. `plain` is the marketplace grid: a square picture block, then three lines.
 * `text` is the chosen Home loading look: the photo's square is kept empty (so the layout does not shift) and only the three text lines shimmer.
 *
 * Premium Listing Card Skeleton.
 * Perfectly mirrors the ListingCard geometry and spatial density.
 */
export function ListingCardSkeleton({ variant = 'card' }: { variant?: 'card' | 'plain' | 'text' } = {}) {
  if (variant === 'text') {
    return (
      <Box sx={{ width: '100%' }} aria-hidden>
        <Box data-testid="listing-skeleton-photo-space" sx={{ width: '100%', pt: '100%' }} />
        <Box sx={{ px: '2px', pt: '10px', display: 'grid', gap: `${tokens.spacing.md}px` }}>
          <MitumbaSkeleton variant="rounded" width="45%" height={16} />
          <MitumbaSkeleton variant="rounded" width="85%" height={14} />
          <MitumbaSkeleton variant="rounded" width="65%" height={12} />
        </Box>
      </Box>
    )
  }
  if (variant === 'plain') {
    // The marketplace grid: no card, a square picture block, then price, title and a quieter line.
    return (
      <Box sx={{ width: '100%' }} aria-hidden>
        <Box sx={{ width: '100%', pt: '100%', borderRadius: `${tokens.radius.lg}px`, bgcolor: tokens.colors.backgroundSunken, opacity: 0.6 }} />
        <Box sx={{ px: `${tokens.spacing.xs}px`, pt: `${tokens.spacing.base}px`, display: 'grid', gap: `${tokens.spacing.md}px` }}>
          <MitumbaSkeleton variant="rounded" width="44%" height={16} />
          <MitumbaSkeleton variant="rounded" width="83%" height={14} />
          <MitumbaSkeleton variant="rounded" width="64%" height={12} />
        </Box>
      </Box>
    )
  }
  return (
    <Box
      sx={{
        width: '100%',
        backgroundColor: tokens.colors.surface,
        borderRadius: `${tokens.radius.lg}px`, // 16px (Serious Standard)
        overflow: 'hidden',
        boxShadow: `
          0 2px 4px 0 rgba(0, 0, 0, 0.05),
          0 8px 16px -4px rgba(0, 0, 0, 0.1)
        `,
      }}
    >
      {/* Image skeleton */}
      <Box sx={{ position: 'relative', width: '100%', pt: '100%' }}>
        <MitumbaSkeleton 
          variant="rectangular" 
          sx={{ position: 'absolute', inset: 0, height: '100%', width: '100%' }} 
        />
      </Box>

      {/* Content skeleton */}
      <Box sx={{ p: 2.5 }}>
        <MitumbaSkeleton 
          variant="rectangular" 
          width="80%" 
          height={20} 
          sx={{ mb: 1, borderRadius: 1 }} 
        />
        <MitumbaSkeleton 
          variant="rectangular" 
          width="40%" 
          height={12} 
          sx={{ mb: 3, borderRadius: 1 }} 
        />

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <MitumbaSkeleton 
            variant="rounded" 
            width={100} 
            height={32} 
            sx={{ borderRadius: 100 }} 
          />
          <MitumbaSkeleton 
            variant="rounded" 
            width={80} 
            height={32} 
            sx={{ borderRadius: 100 }} 
          />
        </Box>
      </Box>
    </Box>
  )
}

export default ListingCardSkeleton
