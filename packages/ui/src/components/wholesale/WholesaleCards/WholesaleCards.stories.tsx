/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { RequestCard, SavedAlertCard, WholesalerHeader } from './WholesaleCards'

const meta: Meta = { title: 'Wholesale/Cards', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const w = (n: React.ReactNode) => <div style={{ maxWidth: 560 }}>{n}</div>
const req = { title: 'Ladies summer mix, 5 bales', subtitle: 'Asked 2 days ago', progress: { step: 2, steps: ['Sent', 'Answered', 'Chosen'] }, quoteCountLabel: '3 quotes', lowestPriceLabel: 'from KSh 16,000', statusLabel: 'Answered', tone: 'answered' as const, action: { label: 'Compare', href: '#' }, lastLine: 'Last quote 2 hours ago' }
export const RequestSent: Story = { render: () => w(<RequestCard {...req} progress={{ step: 1, steps: ['Sent', 'Answered', 'Chosen'] }} quoteCountLabel="No quotes yet" lowestPriceLabel={undefined} statusLabel="Sent" tone="open" action={{ label: 'Open', href: '#' }} lastLine={undefined} />) }
export const RequestAnswered: Story = { render: () => w(<RequestCard {...req} />) }
export const RequestChosen: Story = { render: () => w(<RequestCard {...req} progress={{ step: 3, steps: ['Sent', 'Answered', 'Chosen'] }} statusLabel="Chosen" tone="chosen" action={{ label: 'Open order', href: '#' }} />) }
export const RequestEnded: Story = { render: () => w(<RequestCard {...req} statusLabel="Ended" tone="ended" action={{ label: 'Open', href: '#' }} />) }
const head = { name: 'Gikomba Bales', trust: { label: 'Trust score', score: '92' }, ratingLabel: '4.8 (64 reviews)', replyTimeLabel: 'Replies in an hour', facts: [{ label: 'Depots served', value: '4' }, { label: 'Bales listed', value: '37' }], primary: { label: 'Ask for a price', onClick: () => {} } }
export const HeaderVerified: Story = { render: () => <WholesalerHeader {...head} verified verifiedLabel="Verified wholesaler" /> }
export const HeaderNoRatingYet: Story = { render: () => <WholesalerHeader {...head} ratingLabel="No rating yet" /> }
const alert = { title: 'Ladies mix under KSh 20,000', criteria: ['Ladies', 'Grade A', 'under KSh 20,000'], newCountLabel: '3 new since your last visit', on: true, onToggle: () => {}, seeMatching: { label: 'See matching', href: '#' }, onEdit: () => {}, onDelete: () => {}, labels: { alerts: 'Alerts', edit: 'Edit', delete: 'Delete' } }
export const AlertOnWithNew: Story = { render: () => w(<SavedAlertCard {...alert} />) }
export const AlertOnNoneNew: Story = { render: () => w(<SavedAlertCard {...alert} newCountLabel={undefined} />) }
export const AlertOff: Story = { render: () => w(<SavedAlertCard {...alert} on={false} newCountLabel={undefined} />) }
export const AlertBusy: Story = { render: () => w(<SavedAlertCard {...alert} busy />) }

/** The chosen requests list card. */
export const RequestMarketplace: Story = { render: () => w(<RequestCard {...req} look="marketplace" title="20 bales of denim, grade B" subtitle="Needed by Fri 16 Jan · Gikomba Market, Stall 14" statusLabel="3 quotes to review" statusIcon="request_quote" lowestPriceLabel="From KSh 84,000 a bale" action={{ label: 'Compare', href: '#' }} />) }
export const HeaderMarketplace: Story = { render: () => <div style={{ maxWidth: 343 }}><WholesalerHeader name="Gikomba Bale Traders" look="marketplace" verified verifiedLabel="Verified" place="Nairobi" trust={{ label: 'STI', score: '92' }} ratingLabel="4.8 (212)" replyTimeLabel="answers in about 4 hours" primary={{ label: 'Ask for a price', onClick: () => {} }} chips={[{ icon: 'local_shipping', label: 'Pickup or delivery', tone: 'quiet' }, { icon: 'shield', label: 'Escrow on every order' }]} /></div> }
export const AlertMarketplace: Story = { render: () => w(<SavedAlertCard {...alert} look="marketplace" title="Grade A tops, up to KSh 65,000 a bale" criteria={['Tops', 'Grade A', 'under KSh 65,000']} newCountLabel="2 new today" seeMatching={{ label: 'See matching bales', href: '#' }} onDelete={undefined} />) }
export const AlertMarketplaceQuiet: Story = { render: () => w(<SavedAlertCard {...alert} look="marketplace" newCountLabel={undefined} noNewLabel="No new bales" seeMatching={{ label: 'See matching bales', href: '#' }} onDelete={undefined} />) }
