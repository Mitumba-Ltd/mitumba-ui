import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { NotInMarketCard, SoldCard } from '.'

const meta: Meta = { title: 'Product/ProductStatusCards', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
export const NotInMarket: Story = { render: () => <div style={{ maxWidth: 420 }}><NotInMarketCard title="Not sold in your market yet" text="This shop sells in another market and cannot deliver to yours yet. You can still look, save it and message the shop." marketLabel="Your market: Kenya · KSh" primary={{ label: 'Tell me when it ships here', onClick: () => {} }} secondary={{ label: 'Change market', onClick: () => {} }} /></div> }
export const NotInMarketWithoutActions: Story = { render: () => <div style={{ maxWidth: 420 }}><NotInMarketCard title="Not sold in your market yet" text="You can still look and save it." marketLabel="Your market: Kenya · KSh" /></div> }
export const Sold: Story = { render: () => <div style={{ maxWidth: 420 }}><SoldCard title="This piece found a buyer" soldAtLabel="Sold 2 days ago" text="Pieces like it are below." primary={{ label: 'See similar pieces', href: '#' }} secondary={{ label: 'Visit the shop', href: '#' }} /></div> }
export const SoldWithoutActions: Story = { render: () => <div style={{ maxWidth: 420 }}><SoldCard title="This piece found a buyer" soldAtLabel="Sold today" /></div> }
