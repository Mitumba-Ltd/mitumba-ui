import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { StatusChip } from '../StatusChip'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { MediaTile, MediaTileMenuButton } from './MediaTile'

const meta: Meta<typeof MediaTile> = {
  title: 'Data/MediaTile',
  component: MediaTile,
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof MediaTile>

const svg = (fill: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="190"><rect width="240" height="190" fill="${fill}"/><rect x="70" y="40" width="100" height="110" rx="12" fill="#A06235" opacity=".5"/></svg>`)}`

function Cell({ children, width = 232 }: { children: React.ReactNode; width?: number }) {
  return <Box sx={{ width }}>{children}</Box>
}

const menu = (title: string) => <MediaTileMenuButton aria-label={`More for ${title}`} />
const ask = <MitumbaPrimaryButton variant="outline" height={34} label="Ask for a price" fullWidth />

export const OwnLive: Story = {
  render: () => (
    <Cell>
      <MediaTile href="#" title="Linen wrap blouse" price="KES 1,800" stat={{ icon: 'visibility', text: '214' }} photo={{ src: svg('#D9C7B4') }} topLeft={<StatusChip label="Live" tone="done" />} menu={menu('Linen wrap blouse')} />
    </Cell>
  ),
}

export const OwnDraft: Story = {
  render: () => (
    <Cell>
      <MediaTile href="#" title="Denim jacket" emptyPriceLabel="No price" photo={{ src: svg('#C9D3DC') }} topLeft={<StatusChip label="Draft" tone="muted" />} menu={menu('Denim jacket')} />
    </Cell>
  ),
}

export const OwnRunningLow: Story = {
  render: () => (
    <Cell>
      <MediaTile href="#" title="Kitenge dress" price="KES 2,400" stat={{ icon: 'visibility', text: '58' }} photo={{ src: svg('#E3D0C0') }} topLeft={<StatusChip label="Live" tone="done" />} bottomLeft={<StatusChip label="2 left" tone="warn" onImage />} menu={menu('Kitenge dress')} />
    </Cell>
  ),
}

export const OwnNoPrice: Story = {
  render: () => (
    <Cell>
      <MediaTile title="Wool scarf" emptyPriceLabel="No price" topLeft={<StatusChip label="Draft" tone="muted" />} menu={menu('Wool scarf')} />
    </Cell>
  ),
}

export const BuyWithFitTag: Story = {
  render: () => (
    <Cell>
      <MediaTile href="#" path="Women · Tops" title="Mixed tops, grade A" price="KES 9,800 a bale" priceNote="≈ 210 a kg · 45 kg" seller={{ name: 'Mama Thrift', place: 'Kisii', verified: true }} photo={{ src: svg('#D9C7B4') }} topRight={<StatusChip label="Good fit" tone="info" icon="trending_up" onImage />} action={ask} />
    </Cell>
  ),
}

export const BuyFewLeft: Story = {
  render: () => (
    <Cell>
      <MediaTile href="#" path="Men · Jackets" title="Winter jackets, grade B" price="KES 14,500 a bale" priceNote="≈ 290 a kg · 50 kg" seller={{ name: 'Nyota Bales', place: 'Nairobi' }} photo={{ src: svg('#C9D3DC') }} topRight={<StatusChip label="2 left" tone="warn" onImage />} action={ask} />
    </Cell>
  ),
}

export const BuyRangePrice: Story = {
  render: () => (
    <Cell>
      <MediaTile href="#" path="Kids" title="Kids mixed, grade A" price="From 6,200" priceNote="≈ 180 a kg" seller={{ name: 'Mama Thrift', place: 'Kisii', verified: true }} photo={{ src: svg('#E3D0C0') }} action={ask} />
    </Cell>
  ),
}

export const BuyNewest: Story = {
  render: () => (
    <Cell width={200}>
      <MediaTile href="#" photoHeight={84} path="Women · Dresses" title="Summer dresses" price="From 7,400" seller={{ name: 'Nyota Bales', place: 'Nairobi' }} photo={{ src: svg('#D9C7B4') }} />
    </Cell>
  ),
}

export const NoPhoto: Story = {
  render: () => (
    <Cell>
      <MediaTile href="#" title="Linen wrap blouse" price="KES 1,800" menu={menu('Linen wrap blouse')} />
    </Cell>
  ),
}

/** The phone grid: two columns with a 96 px photo and no action. */
export const PhoneGrid: Story = {
  render: () => (
    <Box sx={{ width: 343, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: `${tokens.spacing.base}px` }}>
      {['#D9C7B4', '#C9D3DC', '#E3D0C0', '#D9C7B4'].map((fill, i) => (
        <MediaTile key={fill + String(i)} href="#" photoHeight={96} path="Women · Tops" title="Mixed tops, grade A" price="From 9,800" seller={{ name: 'Mama Thrift', place: 'Kisii', verified: true }} photo={{ src: svg(fill) }} />
      ))}
    </Box>
  ),
}

/** The Bales grid of the listings area. */
export const BalesGrid: Story = {
  render: () => (
    <Box sx={{ width: 1000, display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '14px' }}>
      <MediaTile href="#" title="Mixed tops, grade A" price="KES 18,000" stat={{ icon: 'visibility', text: '312' }} photo={{ src: svg('#D9C7B4') }} topLeft={<StatusChip label="Live" tone="done" />} menu={menu('Mixed tops, grade A')} />
      <MediaTile href="#" title="Winter jackets" price="KES 14,500" stat={{ icon: 'visibility', text: '96' }} photo={{ src: svg('#C9D3DC') }} topLeft={<StatusChip label="Live" tone="done" />} bottomLeft={<StatusChip label="2 left" tone="warn" onImage />} menu={menu('Winter jackets')} />
      <MediaTile href="#" title="Kids mixed" emptyPriceLabel="No price" photo={{ src: svg('#E3D0C0') }} topLeft={<StatusChip label="Draft" tone="muted" />} menu={menu('Kids mixed')} />
      <MediaTile href="#" title="Summer dresses" price="KES 11,000" stat={{ icon: 'visibility', text: '41' }} photo={{ src: svg('#D9C7B4') }} topLeft={<StatusChip label="Live" tone="done" />} menu={menu('Summer dresses')} />
    </Box>
  ),
}

/** A Restock row of stock to buy. */
export const RestockRow: Story = {
  render: () => (
    <Box sx={{ width: 1000, display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '14px' }}>
      {['#D9C7B4', '#C9D3DC', '#E3D0C0', '#D9C7B4'].map((fill, i) => (
        <MediaTile key={fill + String(i)} href="#" path="Women · Tops" title="Mixed tops, grade A" price="From 9,800" priceNote="≈ 210 a kg" seller={{ name: 'Mama Thrift', place: 'Kisii', verified: true }} photo={{ src: svg(fill) }} topRight={i === 0 ? <StatusChip label="Good fit" tone="info" onImage /> : undefined} action={ask} />
      ))}
    </Box>
  ),
}