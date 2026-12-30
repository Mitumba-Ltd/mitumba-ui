/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { MarketCartTabs } from './MarketCartTabs'
import type { MarketCartTab } from './MarketCartTabs.types'

const meta: Meta = { title: 'Commerce/MarketCartTabs', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const all: MarketCartTab[] = [
  { code: 'KE', label: 'From Kenya', count: 2, subtotalLabel: 'KSh 3,800' },
  { code: 'XX', label: 'From Testland', count: 1, subtotalLabel: 'KSh 1,240' },
  { code: 'SL', label: 'From Sampleland', count: 3, subtotalLabel: 'KSh 900' },
]
const btn = (t: string) => <button type="button" style={{ height: 48, width: '100%', borderRadius: 24, border: 0, background: '#2C7A3E', color: '#fff', fontWeight: 700 }}>{t}</button>
function Demo({ markets, initial = 'KE' }: { markets: MarketCartTab[]; initial?: string }) {
  const [code, setCode] = useState(initial)
  const m = markets.find((x) => x.code === code) ?? markets[0]
  return (
    <div style={{ maxWidth: 720 }}>
      <MarketCartTabs markets={markets} activeCode={code} onChange={setCode} label="Markets in your cart" note="Each market is paid separately, in its own checkout." summary={btn(`Checkout ${m.label.replace('From ', '')} items · ${m.subtotalLabel}`)}>
        <div style={{ padding: 16, border: '1px solid #eaeae7', borderRadius: 12 }}>{m.count} pieces {m.label.toLowerCase()}</div>
      </MarketCartTabs>
    </div>
  )
}
export const TwoMarkets: Story = { render: () => <Demo markets={all.slice(0, 2)} /> }
export const ThreeMarkets: Story = { render: () => <Demo markets={all} initial="XX" /> }
export const IssueBadge: Story = { render: () => <Demo markets={[all[0], { ...all[1], issueLabel: 'One piece needs attention' }]} /> }
/** Phone (375): the tabs scroll sideways. */
export const PhoneScrollingTabs: Story = { render: () => <Demo markets={all} />, parameters: { viewport: { defaultViewport: 'mobile1' } } }
