/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Stack from '@mui/material/Stack'
import { CartItem } from './CartItem'

const meta: Meta<typeof CartItem> = {
  title: 'Commerce/CartItem',
  component: CartItem,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof CartItem>

const sampleItem = {
  id: '1',
  imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
  title: 'ARTICLE 42453',
  subtitle: 'COLOR GREEN',
  status: 'IN STOCK',
  priceKes: 45000,
  size: 'XL',
  quantity: 1,
}

export const PremiumCart: Story = {
  render: () => (
    <Stack spacing={4} sx={{ width: 800 }}>
       <CartItem 
         id={sampleItem.id}
         imageUrl={sampleItem.imageUrl}
         title={sampleItem.title}
         subtitle={sampleItem.subtitle}
         status={sampleItem.status}
         priceKes={sampleItem.priceKes}
         size={sampleItem.size}
         quantity={sampleItem.quantity}
       />
       <CartItem 
         id="2"
         title="ARTICLE 54789" 
         subtitle="COLOR BLACK" 
         priceKes={35000} 
         size="L" 
         quantity={1}
         imageUrl="https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80"
       />
    </Stack>
  )
}

export const MobileView: Story = {
  render: () => (
    <Stack spacing={2} sx={{ width: 360 }}>
       <CartItem 
         id={sampleItem.id}
         imageUrl={sampleItem.imageUrl}
         title={sampleItem.title}
         subtitle={sampleItem.subtitle}
         status={sampleItem.status}
         priceKes={sampleItem.priceKes}
         size={sampleItem.size}
         quantity={sampleItem.quantity}
       />
       <CartItem 
         id="3"
         imageUrl={sampleItem.imageUrl}
         title={sampleItem.title}
         priceKes={sampleItem.priceKes}
         size="S" 
         quantity={2} 
       />
    </Stack>
  )
}

export const Mobile: Story = {
  args: {
    id: '1',
    imageUrl: sampleItem.imageUrl,
    title: sampleItem.title,
    subtitle: sampleItem.subtitle,
    priceKes: sampleItem.priceKes,
    size: 'XL',
    quantity: 1,
    titleLevel: 3,
    onRemove: () => {},
    onQuantityChange: () => {},
    onSizeChange: () => {},
  },
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

export const Desktop: Story = {
  args: {
    id: '1',
    imageUrl: sampleItem.imageUrl,
    title: sampleItem.title,
    subtitle: sampleItem.subtitle,
    priceKes: sampleItem.priceKes,
    size: 'XL',
    quantity: 1,
    titleLevel: 3,
    onRemove: () => {},
    onQuantityChange: () => {},
    onSizeChange: () => {},
  },
  parameters: { viewport: { defaultViewport: 'desktop' } },
}

/** Picking which items to order: a circle on each card's left, filled when picked. */
function SelectableCart({ width }: { width: number }) {
  const [picked, setPicked] = React.useState<Record<string, boolean>>({ '1': true, '2': false })
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: width }}>
      <CartItem
        id="1"
        imageUrl={sampleItem.imageUrl}
        title={sampleItem.title}
        subtitle={sampleItem.subtitle}
        priceKes={sampleItem.priceKes}
        size={sampleItem.size}
        quantity={1}
        selected={picked['1']}
        onSelectedChange={(selected) => setPicked((p) => ({ ...p, '1': selected }))}
      />
      <CartItem
        id="2"
        title="ARTICLE 54789"
        subtitle="COLOR BLACK"
        priceKes={35000}
        size="L"
        quantity={1}
        imageUrl="https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80"
        selected={picked['2']}
        onSelectedChange={(selected) => setPicked((p) => ({ ...p, '2': selected }))}
      />
    </Stack>
  )
}

export const Selectable: Story = {
  render: () => <SelectableCart width={800} />,
  parameters: { layout: 'padded' },
}

export const SelectableMobile: Story = {
  render: () => <SelectableCart width={375} />,
  parameters: { layout: 'padded', viewport: { defaultViewport: 'mobile' } },
}

const line = { id: 'c1', imageUrl: 'https://placehold.co/280x280', title: 'Rust wrap dress', subtitle: 'Wanjiru Vintage · M · Good', price: 2400 }
const menu = [{ id: 'save-for-later', label: 'Save for later' }, { id: 'remove', label: 'Remove' }]
/** The chosen line: delivery estimate, a stepper capped at stock, a three-dot menu. */
export const ChosenLine: StoryObj<typeof CartItem> = { render: () => <div style={{ maxWidth: 560 }}><CartItem {...line} estimateLabel="Arrives Thursday" quantityControl="stepper" quantity={1} maxQuantity={3} menu={menu} onMenuSelect={() => {}} /></div> }
export const AtStockLimit: StoryObj<typeof CartItem> = { render: () => <div style={{ maxWidth: 560 }}><CartItem {...line} quantityControl="stepper" quantity={2} maxQuantity={2} atLimitLabel="Only 2 left" menu={menu} /></div> }
export const RemovedWithUndo: StoryObj<typeof CartItem> = { render: () => <div style={{ maxWidth: 560 }}><CartItem {...line} state="removed" stateLabel="Removed from your cart" onUndo={() => {}} /></div> }
export const SavedForLater: StoryObj<typeof CartItem> = { render: () => <div style={{ maxWidth: 560 }}><CartItem {...line} state="saved" stateLabel="Saved for later" onUndo={() => {}} /></div> }
export const DimmedCannotBeOrdered: StoryObj<typeof CartItem> = { render: () => <div style={{ maxWidth: 560 }}><CartItem {...line} dimmed quantityControl="stepper" menu={menu} /></div> }

const mpLine = { ...line, look: 'marketplace' as const, imageUrl: 'https://placehold.co/220x220/F7F7F5/2C7A3E?text=Photo', subtitle: 'GOOD · Size M' }
/** The chosen cart page line (laptop): round photo, price top right, status pill, quantity pill and remove. */
export const MarketplaceLine: StoryObj<typeof CartItem> = { render: () => <div style={{ maxWidth: 732 }}><CartItem {...mpLine} price={1400} quantity={1} onRemove={() => {}} /></div> }
/** The chosen cart line with the overflow menu, a delivery estimate and the price of one piece. */
export const MarketplaceLineMenu: StoryObj<typeof CartItem> = { render: () => <div style={{ maxWidth: 343 }}><CartItem {...mpLine} status="" price={4400} unitPriceLabel="KSh 2,200 each" estimateLabel="2 to 4 days" quantity={2} menu={menu} onMenuSelect={() => {}} /></div> }
