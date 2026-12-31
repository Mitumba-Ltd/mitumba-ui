import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { StatusChip, DeadlineChip } from '../StatusChip'
import { MediaRow, MediaRowMenuButton } from './MediaRow'
import { MediaTable } from './MediaTable'
import type { MediaTableColumn, MediaTableRow } from './MediaRow.types'

const { colors, radius, shadows } = tokens

const meta: Meta<typeof MediaRow> = {
  title: 'Data/MediaRow',
  component: MediaRow,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof MediaRow>

const card = { backgroundColor: colors.white, borderRadius: `${radius.card}px`, border: `1px solid ${colors.divider}`, boxShadow: shadows.hairline, overflow: 'hidden', maxWidth: 880 } as const
function Card({ children }: { children: React.ReactNode }) {
  return <Box sx={card}>{children}</Box>
}
function Gap({ children }: { children: React.ReactNode }) {
  return <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: 420 }}>{children}</Box>
}
const photo = (n: number) => `https://picsum.photos/seed/mitumba${n}/112`
const price = (v: string, quiet = false) => <Box component="span" sx={{ display: 'inline-block', width: 110, fontWeight: 800, fontSize: 14, color: quiet ? colors.textTertiary : colors.textPrimary }}>{v}</Box>
const menu = (name: string) => <MediaRowMenuButton label={`More for ${name}`} />

export const Listing: Story = {
  render: () => (
    <Card>
      <MediaRow lead={{ kind: 'photo', src: photo(1), size: 56 }} title="Wax print fabric" meta="Fabric · Like new · M" chips={<StatusChip label="Live" tone="done" />} trailing={<>{price('KES 650')}{menu('Wax print fabric')}</>} />
      <MediaRow
        lead={{ kind: 'photo', size: 56 }}
        title="Beige linen shirt"
        meta="Shirts · Like new · S"
        chips={<><StatusChip label="Draft" tone="warn" /><StatusChip label="Needs a price" tone="warn" size="sm" shape="tag" icon="error" /></>}
        trailing={<>{price('No price', true)}{menu('Beige linen shirt')}</>}
      />
    </Card>
  ),
}

export const Bale: Story = {
  render: () => (
    <Card>
      <MediaRow lead={{ kind: 'photo', src: photo(2), size: 56 }} title="Mixed shirts, 40 pieces" meta="Bale · Grade A" chips={<StatusChip label="Live" tone="done" />} trailing={<>{price('KES 9,000 to 12,000')}{menu('Mixed shirts')}</>} />
    </Card>
  ),
}

export const Ledger: Story = {
  render: () => (
    <Card>
      <MediaRow
        density="compact"
        lead={{ kind: 'photo', src: photo(3), size: 38 }}
        title="Wax print fabric"
        meta="Order 4821"
        trailing={(
          <Box sx={{ textAlign: 'right' }}>
            <Box sx={{ fontWeight: 800, fontSize: 13.5 }}>KES 650</Box>
            <Box sx={{ fontSize: 12, color: colors.textSecondary, mt: '2px' }}>12 Mar</Box>
          </Box>
        )}
      />
      <MediaRow density="compact" lead={{ kind: 'photo', src: photo(4), size: 38 }} title="Denim jacket" meta="Order 4822" trailing={<StatusChip label="Estimate" size="xs" shape="tag" />} />
    </Card>
  ),
}

export const PhoneOrder: Story = {
  render: () => (
    <Gap>
      <MediaRow
        separated
        href="/orders/1"
        lead={{ kind: 'photo', src: photo(5), size: 46 }}
        title="Wax print fabric"
        meta="Amina K. · KES 650"
        chips={<><StatusChip label="To pack" tone="warn" /><DeadlineChip label="3 h left" tone="urgent" /></>}
        chevron
      />
      <MediaRow separated href="/orders/2" lead={{ kind: 'photo', src: photo(6), size: 46 }} title="Denim jacket" meta="Peter O. · KES 1,200" chips={<DeadlineChip label="Overdue by 2 h" tone="overdue" />} chevron />
    </Gap>
  ),
}

export const Shop: Story = {
  render: () => (
    <Card>
      <MediaRow
        href="/shops/1"
        titleStyle="shop"
        lead={{ kind: 'mark', node: <Box sx={{ width: 46, height: 46, borderRadius: '13px', backgroundColor: colors.greenDark, color: colors.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>KT</Box> }}
        title="Kisii Threads"
        titleTag={<StatusChip label="Wholesale" tone="earth" size="sm" shape="tag" />}
        meta={<><Box component="b" sx={{ color: colors.warningText }}>5 orders need you · 3 unread</Box> · 14,957 coming</>}
        trailing={<StatusChip label="Owner" tone="done" size="sm" shape="tag" />}
        chevron
      />
      <MediaRow href="/new" titleStyle="shop" lead={{ kind: 'add' }} title="Open another shop" meta="You own 1 of 3 you can open" chevron />
    </Card>
  ),
}

export const ShopPhone: Story = {
  render: () => (
    <Card>
      <MediaRow
        density="compact"
        href="/shops/1"
        titleStyle="shop"
        lead={{ kind: 'mark', node: <Box sx={{ width: 42, height: 42, borderRadius: '12px', backgroundColor: colors.greenDark, color: colors.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>KT</Box> }}
        title="Kisii Threads"
        meta="5 orders need you"
        chips={<><StatusChip label="Wholesale" tone="earth" size="sm" shape="tag" /><StatusChip label="Owner" tone="done" size="sm" shape="tag" /></>}
        chevron
      />
    </Card>
  ),
}

export const Member: Story = {
  render: () => (
    <Card>
      <MediaRow lead={{ kind: 'avatar', initials: 'ST', tone: 'brand' }} title="Stanley (you)" meta="stanley@example.com · since Jan 2026" metaSize={12} trailing={<StatusChip label="Owner" tone="done" size="sm" shape="tag" />} />
      <MediaRow lead={{ kind: 'avatar', initials: 'AK' }} title="Amina K." meta="amina@example.com · since Mar 2026" metaSize={12} trailing={menu('Amina K.')} />
    </Card>
  ),
}

export const Invitation: Story = {
  render: () => (
    <Card>
      <MediaRow
        lead={{ kind: 'icon', icon: 'mail', size: 36, shape: 'round' }}
        titleStyle="row-sm"
        title="peter@example.com · Manager"
        meta="Sent 2 days ago · Expires in 6 days"
        metaSize={12}
        trailing={<Box component="button" type="button" sx={{ border: 0, background: 'transparent', color: colors.error, fontWeight: 700, fontSize: 13.5, height: 34, px: '12px', borderRadius: '17px', cursor: 'pointer' }}>Revoke</Box>}
      />
    </Card>
  ),
}

export const Activity: Story = {
  render: () => (
    <Card>
      <MediaRow
        titleStyle="activity"
        lead={{ kind: 'avatar', initials: 'AK', size: 32 }}
        title={<><b>Amina K.</b> changed the shop tagline</>}
        meta="2 h ago"
        metaSize={12}
        trailing={<Box component="span" sx={{ color: colors.textTertiary, display: 'inline-flex' }}><MaterialSymbol name="edit" size={18} /></Box>}
      />
    </Card>
  ),
}

export const Depot: Story = {
  render: () => (
    <Card>
      <MediaRow lead={{ kind: 'icon', icon: 'location_on', size: 38, tone: 'done' }} title="Kisii depot" titleTag={<StatusChip label="Primary" tone="done" size="sm" shape="tag" />} meta="Moi Avenue, Kisii" trailing={menu('Kisii depot')} />
      <MediaRow lead={{ kind: 'icon', icon: 'location_on', size: 38 }} title="Nairobi depot" meta="Tom Mboya Street, Nairobi" trailing={<>{menu('Nairobi depot')}</>} />
    </Card>
  ),
}

export const Selected: Story = {
  render: () => (
    <Card>
      <MediaRow href="/a" lead={{ kind: 'photo', src: photo(7), size: 46 }} title="Wax print fabric" meta="Fabric" selected />
      <MediaRow href="/b" lead={{ kind: 'photo', src: photo(8), size: 46 }} title="Denim jacket" meta="Jackets" />
    </Card>
  ),
}

const columns: MediaTableColumn[] = [
  { key: 'item', label: 'Listing' },
  { key: 'price', label: 'Price', width: 110, keepOnPhone: true },
  { key: 'stock', label: 'Stock', width: 70 },
  { key: 'views', label: 'Last 7 days', width: 110 },
]
const rows: MediaTableRow[] = [
  {
    id: 'a',
    lead: { kind: 'photo', src: photo(1), size: 56 },
    title: 'Wax print fabric',
    meta: 'Fabric · Like new · M',
    chips: <StatusChip label="Live" tone="done" />,
    href: '/inventory/a',
    cells: { price: <b>KES 650</b>, stock: '2 in stock', views: '33 views · 5 saves' },
    trailing: menu('Wax print fabric'),
  },
  {
    id: 'b',
    lead: { kind: 'photo', size: 56 },
    title: 'Beige linen shirt',
    meta: 'Shirts · Like new · S',
    chips: <><StatusChip label="Draft" tone="warn" /><StatusChip label="Needs a price" tone="warn" size="sm" shape="tag" icon="error" /></>,
    href: '/inventory/b',
    cells: { price: <Box component="span" sx={{ color: colors.textTertiary, fontWeight: 800 }}>No price</Box>, stock: '1 in stock' },
    trailing: menu('Beige linen shirt'),
  },
  {
    id: 'c',
    lead: { kind: 'photo', src: photo(4), size: 56 },
    title: 'Denim jacket',
    meta: 'Jackets · Good · L',
    chips: <StatusChip label="Sold" tone="sold" />,
    href: '/inventory/c',
    cells: { price: <b>KES 1,200</b>, stock: 'Sold out', views: '120 views · 18 saves' },
    trailing: menu('Denim jacket'),
  },
]

export const ListingsTable: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Box sx={{ p: '24px', maxWidth: 1000 }}>
      <MediaTable columns={columns} rows={rows} caption="Your listings" />
    </Box>
  ),
}

export const TableWithSelection: Story = {
  parameters: { layout: 'fullscreen' },
  render: function Render() {
    const [ids, setIds] = useState<string[]>(['b'])
    return (
      <Box sx={{ p: '24px', maxWidth: 1000 }}>
        <MediaTable columns={columns} rows={rows} caption="Your listings" selectable selectedIds={ids} onSelectionChange={setIds} />
        <Box sx={{ mt: '12px', fontSize: 13, color: colors.textSecondary }}>{ids.length} selected</Box>
      </Box>
    )
  },
}

export const TablePhone: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <Box sx={{ maxWidth: 375 }}>
      <MediaTable columns={columns} rows={rows} caption="Your listings" />
    </Box>
  ),
}

/** A bale order of the marketplace (wb-orders, choice A): the shop title style, a 56 px photo at radius 10, meta at 13 px. */
export const MarketplaceBaleOrder: Story = {
  render: () => (
    <Card>
      <MediaRow
        lead={{ kind: 'photo', src: photo(2), size: 56, radius: 10 }}
        titleStyle="shop"
        metaSize={13}
        title="Grade A mixed tops, 50 kg"
        meta="Gikomba Bale Traders · Thu 15 Jan"
      />
    </Card>
  ),
}

/** Your invites (np-invite, choice A): a letter tile, the friend's name and a status tag at the right. */
export const MarketplaceInvites: Story = {
  render: () => (
    <Card>
      <MediaRow lead={{ kind: 'avatar', initials: 'G', size: 36 }} title="Grace W." trailing={<StatusChip label="Bought a piece" tone="done" size="sm" shape="tag" />} />
      <MediaRow lead={{ kind: 'avatar', initials: 'P', size: 36 }} title="Peter O." trailing={<StatusChip label="Signed up" tone="info" size="sm" shape="tag" />} />
      <MediaRow lead={{ kind: 'avatar', initials: 'J', size: 36 }} title="Joy A." trailing={<StatusChip label="Link opened" tone="neutral" size="sm" shape="tag" />} />
    </Card>
  ),
}

const AS = 'https://mitumba-marketplace-design.pages.dev/assets'
const ordersColumns: MediaTableColumn[] = [
  { key: 'piece', label: 'Piece' },
  { key: 'order', label: 'Order', width: 150 },
  { key: 'status', label: 'Status', width: 190 },
  { key: 'next', label: 'Next', width: 300 },
  { key: 'total', label: 'Total', width: 110, align: 'end', keepOnPhone: true },
]
const orderRow = (id: string, img: string, title: string, shop: string, order: string, chip: React.ReactNode, next: React.ReactNode, total: string): MediaTableRow => ({
  id,
  lead: { kind: 'photo', src: `${AS}/${img}.webp`, size: 46, radius: 23 },
  title,
  meta: shop,
  metaSize: 12,
  cells: { order, status: chip, next, total: <b>{total}</b> },
})
const green = (t: string) => <Box component="span" sx={{ fontWeight: 700, color: colors.greenDark }}>{t}</Box>
/** The chosen `or-list` D, the buyer's orders as a table on a laptop (cards on a phone). */
export const ChosenOrdersTable: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Box sx={{ p: { xs: '16px', md: '24px 48px' }, bgcolor: colors.background }}>
      <MediaTable
        caption="Your orders"
        columns={ordersColumns}
        rows={[
          orderRow('1', 'dress', 'Rust wrap dress', 'Wanjiru Vintage', '#A41F7C02', <StatusChip label="Ready to collect" tone="done" icon="check_circle" dot={false} />, green('Collect it. Code 4827'), 'KSh 1,590'),
          orderRow('2', 'shoes', 'Leather sneakers', 'Achieng Thrift House', '#B93E10D7', <StatusChip label="In transit" tone="info" icon="info" dot={false} />, 'On its way to Nairobi CBD. Arrives Wed 30 Dec', 'KSh 2,820'),
          orderRow('3', 'outerwear', "Men's denim jacket", 'Kilimani Closet', '#C27A55E9', <StatusChip label="Dispute answered" tone="warn" icon="error" dot={false} />, green('Kilimani Closet answered your dispute'), 'KSh 2,140'),
          orderRow('4', 'bottom', 'Straight-leg jeans', 'Kilimani Closet', '#E09C4412', <StatusChip label="Received" tone="done" icon="task_alt" dot={false} />, 'Received 12 Dec. Leave a review', 'KSh 1,275'),
          orderRow('5', 'kids', 'Kids dungarees set', 'Kilimani Closet', '#D61B08F3', <StatusChip label="Cancelled and refunded" tone="error" icon="error" dot={false} />, 'Refunded KSh 855 to M-Pesa', 'KSh 855'),
        ]}
      />
    </Box>
  ),
}

const returnRow = (img: string, title: string, chip: React.ReactNode, metaLine: string, next: string) => (
  <MediaRow separated chevron href="#" lead={{ kind: 'photo', src: `${AS}/${img}.webp`, size: 56, radius: 12 }} title={title} titleStyle="shop" titleTag={chip} titleTagWrap meta={metaLine} metaSize={12.5} chips={<Box component="span" sx={{ fontSize: 13, color: colors.textPrimary }}>{next}</Box>} />
)
/** The chosen `nr-returns` A: returns as separated rows with a status chip, the next step in words and a chevron. */
export const ChosenReturnsList: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Box sx={{ p: { xs: '16px', md: '24px' }, maxWidth: 840, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '10px' }}>
      {returnRow('bottom', 'Straight-leg jeans', <StatusChip label="Waiting for the shop" tone="warn" icon="schedule" dot={false} size="sm" />, 'Kilimani Closet · #E09C4412 · Asked Mon 28 Dec · size too small', 'Kilimani Closet has 2 days to answer.')}
      {returnRow('outerwear', "Men's denim jacket", <StatusChip label="Drop it at the pickup point" tone="info" icon="info" dot={false} size="sm" />, 'Kilimani Closet · #C27A55E9 · Approved Sat 26 Dec', 'Take it to Kilimani Mall by Wed 30 Dec. Code R-5521.')}
      {returnRow('kids', 'Kids dungarees set', <StatusChip label="Refunded KSh 855" tone="done" icon="check_circle" dot={false} size="sm" />, 'Kilimani Closet · #D61B08F3 · Closed Sun 20 Dec', 'Sent to M-Pesa.')}
    </Box>
  ),
}
