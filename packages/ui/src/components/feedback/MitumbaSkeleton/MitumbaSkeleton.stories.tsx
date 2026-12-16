import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { tokens } from '@mitumba/tokens'
import Box from '@mui/material/Box'
import { MitumbaSkeleton } from './MitumbaSkeleton'

const meta: Meta<typeof MitumbaSkeleton> = {
  title: 'Feedback/MitumbaSkeleton',
  component: MitumbaSkeleton,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof MitumbaSkeleton>

export const Rectangular: Story = {
  args: {
    width: 200,
    height: 20,
    variant: 'rectangular',
  },
}

export const Rounded: Story = {
  args: {
    width: 200,
    height: 20,
    variant: 'rounded',
  },
}

export const Circular: Story = {
  args: {
    width: 60,
    height: 60,
    variant: 'circular',
  },
}

export const CardExample: Story = {
  render: () => (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: 300 }}>
      <MitumbaSkeleton width={300} height={200} variant="rounded" borderRadius={16} />
      <MitumbaSkeleton width={200} height={20} variant="rounded" />
      <MitumbaSkeleton width={150} height={16} variant="rounded" />
    </Box>
  ),
}

// ---------------------------------------------------------------- Tones (onboarding and console designs)

const { spacing, radius: r, colors } = tokens
const hidden = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' } as const

/** The container a screen puts its blocks in: busy, with a hidden "Loading" status. */
function Loading({ children, gap }: { children: React.ReactNode; gap: number }) {
  return (
    <Box aria-busy="true" sx={{ display: 'grid', gap: `${gap}px`, alignContent: 'start' }}>
      <Box component="span" role="status" sx={hidden}>Loading</Box>
      {children}
    </Box>
  )
}

/** `tone="default"`: the grey shimmer, radius `md` unless set. */
export const Shimmer: Story = {
  args: { width: 240, height: 16, tone: 'default' },
}

/** `tone="accent"`: a flat `greenLight` pill where the main button will be. */
export const Accent: Story = {
  args: { width: 307, height: 52, borderRadius: r.dialog, tone: 'accent' },
}

/** Where should we deliver? loading, in the phone card (307 px body). */
export const ChosenDeliveryLoading: Story = {
  render: () => (
    <Box sx={{ width: 307 }}>
      <Loading gap={spacing.xl}>
        <MitumbaSkeleton tone="default" width="70%" height={30} borderRadius={r.lg} />
        <MitumbaSkeleton tone="default" width="45%" height={16} />
        {[0, 1, 2].map((i) => (
          <Box key={i} sx={{ display: 'grid', gap: `${spacing.md}px` }}>
            <MitumbaSkeleton tone="default" width="30%" height={14} />
            <MitumbaSkeleton tone="default" width="100%" height={52} borderRadius={r.control} />
          </Box>
        ))}
        <MitumbaSkeleton tone="accent" width="100%" height={52} borderRadius={r.dialog} />
      </Loading>
    </Box>
  ),
}

/** How will you sell? loading, in the phone card (307 px body). */
export const ChosenStartLoading: Story = {
  render: () => (
    <Box sx={{ width: 307 }}>
      <Loading gap={spacing.lg}>
        <MitumbaSkeleton tone="default" width="62%" height={30} borderRadius={r.lg} />
        {[0, 1].map((i) => (
          <Box
            key={i}
            sx={{ display: 'grid', gap: `${spacing.base}px`, p: `${spacing.lgPlus}px`, borderRadius: `${r.cardLg}px`, bgcolor: colors.surface, border: `1px solid ${colors.divider}` }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.basePlus}px` }}>
              <MitumbaSkeleton tone="default" width={48} height={48} borderRadius={r.control} />
              <MitumbaSkeleton tone="default" width="50%" height={20} />
            </Box>
            <MitumbaSkeleton tone="default" width="90%" height={14} />
            <MitumbaSkeleton tone="default" width="80%" height={14} />
            <MitumbaSkeleton tone="default" width="70%" height={14} />
          </Box>
        ))}
        <MitumbaSkeleton tone="accent" width="100%" height={52} borderRadius={r.dialog} />
      </Loading>
    </Box>
  ),
}
