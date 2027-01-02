/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { BaleBuyBox, BaleCard } from './Bale'
import { SegmentedTabs } from '../../navigation/SegmentedTabs'
import type { BaleBuyBoxProps, BaleCardProps } from './Bale.types'

const meta: Meta = { title: 'Wholesale/Bale', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const card: BaleCardProps = { title: 'Ladies summer mix', imageUrl: 'https://placehold.co/600x450/e7d9c4', grade: { label: 'Grade A', color: '#3D9A52' }, originLabel: 'United Kingdom', weightLabel: '45 kg', priceLabel: 'KSh 18,000', pricePerKgLabel: 'KSh 400 / kg', piecesLabel: '120 pieces', wholesaler: { name: 'Gikomba Bales', trustLabel: 'Trust 92', href: '#' }, href: '#', onToggleSaved: () => {} }
const w = (n: React.ReactNode) => <div style={{ width: 300 }}>{n}</div>
export const Card: Story = { render: () => w(<BaleCard {...card} />) }
export const LowStock: Story = { render: () => w(<BaleCard {...card} stockLabel="Only 2 left" />) }
export const SoldOut: Story = { render: () => w(<BaleCard {...card} stockLabel="Sold out" soldOut />) }
export const Skeleton: Story = { render: () => w(<BaleCard {...card} skeleton />) }
const box: BaleBuyBoxProps = {
  priceLabel: 'KSh 18,000', pricePerKgLabel: 'KSh 400 / kg', leftLabel: '3 bales left', quantity: { value: 1, max: 3, onChange: () => {} },
  handover: { value: 'freight', onChange: () => {}, options: [{ value: 'pickup', label: 'Collect from the depot', detail: 'Gikomba, Nairobi', costLabel: 'Free' }, { value: 'freight', label: 'Freight to you', detail: 'Arrives in 3 days', costLabel: 'KSh 1,500' }] },
  totalRows: [{ label: 'Bale', value: 'KSh 18,000' }, { label: 'Freight', value: 'KSh 1,500' }, { label: 'Total', value: 'KSh 19,500' }],
  buyNow: { label: 'Order and pay into escrow', onClick: () => {} }, addToCart: { label: 'Add to cart', onClick: () => {} }, ask: { label: 'Ask for a price', onClick: () => {} },
  escrowNote: 'Your money is held until you collect the bale.', labels: { quantity: 'Bales', decrease: 'Fewer bales', increase: 'More bales', handover: 'How will you get it?' },
}
export const BuyBoxWithFreight: Story = { render: () => <div style={{ maxWidth: 400 }}><BaleBuyBox {...box} /></div> }
export const BuyBoxLowStock: Story = { render: () => <div style={{ maxWidth: 400 }}><BaleBuyBox {...box} leftLabel="Only 1 left" quantity={{ value: 1, max: 1, onChange: () => {} }} /></div> }
export const BuyBoxSoldOut: Story = { render: () => <div style={{ maxWidth: 400 }}><BaleBuyBox {...box} soldOut leftLabel="Sold out" /></div> }
export const BuyBoxLoading: Story = { render: () => <div style={{ maxWidth: 400 }}><BaleBuyBox {...box} buyNow={{ ...box.buyNow, loading: true }} /></div> }

/** The chosen bale card (wb-browse, choice B): a solid grade chip at the top left, a deep green price with its unit. */
export const MarketplaceCard: Story = {
  render: () => (
    <div style={{ width: 300 }}>
      <BaleCard
        appearance="marketplace"
        title="Grade A mixed tops, 50 kg"
        imageUrl={card.imageUrl}
        grade={{ label: 'Grade A', color: '#2C7A3E' }}
        piecesLabel="180 to 220 pieces"
        weightLabel="50 kg"
        priceLabel="KSh 62,500"
        priceUnit="a bale"
        pricePerKgLabel="KSh 1,250 a kg"
        minOrderLabel="at least 2"
        wholesaler={{ name: 'Gikomba Bale Traders', verified: true, trustLabel: 'STI 92' }}
        href="#"
      />
    </div>
  ),
}

/** The chosen `wb-detail` option C (Buy now or ask): side by side at 1280, stacked at 375. */
export const BuyBoxTwoWays: StoryObj = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ maxWidth: 498, margin: '0 auto', padding: 16 }}>
      <BaleBuyBox layout="two-ways" title="Two ways to buy" buyNow={{ title: 'Buy now', priceLabel: 'KSh 62,500', detail: 'a bale, 2 bales or more', unitLabel: 'a bale', action: { label: 'Order', onClick: () => {} } }} ask={{ title: 'Ask for a price', text: 'Buying 10 bales or more? Gikomba Bale Traders usually answers within a day.', action: { label: 'Ask', onClick: () => {} } }} />
    </div>
  ),
}
/** The chosen `wb-order` option B (Review in one card). */
export const BuyBoxCheckout: StoryObj = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ maxWidth: 688, margin: '0 auto', padding: 16 }}>
      <BaleBuyBox layout="checkout" item={{ title: 'Grade A mixed tops, 50 kg × 2', imageUrl: 'https://placehold.co/128x128/EAF5EC/2C7A3E?text=Bale', detail: 'Gikomba Bale Traders · Pickup (free) · Mama Shiko Boutique', totalLabel: 'KSh 128,125' }} chips={[{ id: 'd', label: 'Delivery: Pickup', onClick: () => {} }, { id: 'a', label: 'Address: Stall 14', onClick: () => {} }, { id: 'b', label: 'Business: Mama Shiko', onClick: () => {} }]} pay={{ label: 'Pay KSh 128,125 to escrow', onClick: () => {} }} note="Tap a chip to change it. Held until you confirm the bales arrived." />
    </div>
  ),
}

/** The chosen wholesaler page cards (np-wholesaler A): no grade chip and no wholesaler line, a 130 px photo, the sort pill beside the heading. */
function WholesalerCards() {
  const [sort, setSort] = React.useState('newest')
  return (
      <div style={{ maxWidth: 1036 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <b style={{ fontFamily: 'Manrope, sans-serif', fontSize: 19 }}>12 bales for sale</b>
          <SegmentedTabs label="Sort" appearance="pill" value={sort} onChange={setSort} tabs={[{ value: 'newest', label: 'Newest' }, { value: 'price', label: 'Price' }]} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16 }}>
          {['Grade A mixed tops, 50 kg', 'Leather shoes, mixed, 30 kg', 'Shirts, 50 kg', 'Bags and belts, 25 kg'].map((t, i) => (
            <BaleCard key={t} appearance="marketplace" compact imageHeight={130} title={t} imageUrl={card.imageUrl} priceLabel={['KSh 62,500', 'KSh 45,000', 'KSh 47,500', 'KSh 29,500'][i]} priceUnit="a bale" href="#" />
          ))}
        </div>
      </div>
  )
}
export const WholesalerPageCards: Story = { render: () => <WholesalerCards /> }
