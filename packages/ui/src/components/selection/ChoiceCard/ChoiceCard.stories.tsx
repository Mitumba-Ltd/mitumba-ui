import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { ChoiceCard, ChoiceGroup } from './ChoiceCard'
import type { ChoiceGroupProps } from './ChoiceCard.types'

const meta: Meta<typeof ChoiceGroup> = {
  title: 'Selection/ChoiceCard',
  component: ChoiceGroup,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof ChoiceGroup>

const PIECES = ['List single pieces, one at a time', 'Open up to 5 shops', 'Get paid for each order']
const BALES = ['Sell bales by weight to shops', 'Reviewed first, usually in 1 to 2 business days', 'You need your business tax PIN']

function Demo({ initial, layout, width }: { initial: string | null; layout: ChoiceGroupProps['layout']; width: number }) {
  const [value, setValue] = useState<string | null>(initial)
  return (
    <Box sx={{ width }}>
      <ChoiceGroup aria-label="How will you sell?" value={value} onChange={setValue} layout={layout}>
        <ChoiceCard value="retail" title="Pieces in a shop" icon="storefront" facts={PIECES} />
        <ChoiceCard value="wholesale" title="Bales" icon="inventory_2" facts={BALES} tone="earth" />
      </ChoiceGroup>
    </Box>
  )
}

/** Tiles side by side (laptop), the first chosen. */
export const TileChosen: Story = { render: () => <Demo initial="retail" layout="tile" width={700} /> }

/** Tiles with nothing chosen. */
export const TileNothingChosen: Story = { render: () => <Demo initial={null} layout="tile" width={700} /> }

/** Compact rows stacked (phone). */
export const RowChosen: Story = {
  parameters: { viewport: { defaultViewport: 'mobile' } },
  render: () => <Demo initial="retail" layout="row" width={327} />,
}

/** Rows with nothing chosen. */
export const RowNothingChosen: Story = { render: () => <Demo initial={null} layout="row" width={327} /> }

/** A disabled card: 50% opacity, not focusable. */
export const Disabled: Story = {
  render: () => (
    <Box sx={{ width: 700 }}>
      <ChoiceGroup aria-label="How will you sell?" value="retail" onChange={() => undefined} layout="tile">
        <ChoiceCard value="retail" title="Pieces in a shop" icon="storefront" facts={PIECES} />
        <ChoiceCard value="wholesale" title="Bales" icon="inventory_2" facts={BALES} tone="earth" disabled />
      </ChoiceGroup>
    </Box>
  ),
}

/** How will you sell? on a laptop: two tiles, then the action. Nothing chosen keeps the action disabled with its reason. */
export const ChosenStartLaptop: Story = {
  parameters: { layout: 'padded' },
  render: () => {
    function Screen() {
      const [value, setValue] = useState<string | null>(null)
      const { caption } = tokens.typography.textStyles
      return (
        <Box sx={{ width: 700, display: 'grid', gap: `${tokens.spacing.xl}px`, justifyItems: 'center' }}>
          <Box sx={{ width: '100%' }}>
            <ChoiceGroup aria-label="How will you sell?" value={value} onChange={setValue} layout="tile">
              <ChoiceCard value="retail" title="Pieces in a shop" icon="storefront" facts={PIECES} />
              <ChoiceCard value="wholesale" title="Bales" icon="inventory_2" facts={BALES} tone="earth" />
            </ChoiceGroup>
          </Box>
          <MitumbaPrimaryButton
            variant="greenDark"
            label={value ? `Continue with ${value === 'retail' ? 'pieces in a shop' : 'bales'}` : 'Continue'}
            disabled={!value}
          />
          {!value && (
            <Box component="span" sx={{ ...caption, color: tokens.colors.textSecondary }}>Choose one to continue.</Box>
          )}
        </Box>
      )
    }
    return <Screen />
  },
}

/** How will you sell? on a phone: stacked compact cards. */
export const ChosenStartPhone: Story = {
  parameters: { viewport: { defaultViewport: 'mobile' } },
  render: () => <Demo initial={null} layout="row" width={311} />,
}
