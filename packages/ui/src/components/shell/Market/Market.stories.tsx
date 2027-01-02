/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MarketChooser } from './MarketChooser'
import { MarketPill } from './MarketPill'
import { MarketSettingsCard } from './MarketSettingsCard'
import { TravellingBanner } from './TravellingBanner'
import { chooserLabels, kenya, markets, testland } from './Market.fixtures'

const meta: Meta = { title: 'Shell/Market', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

/** The pill on a laptop, a phone bar (code only) and open (2 px ring). */
export const Pill: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
      <MarketPill market={kenya} label="Kenya · KSh" onClick={() => {}} />
      <MarketPill market={kenya} label="KE · KSh" compact onClick={() => {}} />
      <MarketPill market={kenya} label="Kenya · KSh" open onClick={() => {}} />
    </Box>
  ),
}

function ChooserDemo({ searchable, startOpen = true, notePlacement }: { searchable?: boolean; startOpen?: boolean; notePlacement?: 'header' | 'footer' }) {
  const [open, setOpen] = useState(startOpen)
  const [code, setCode] = useState('KE')
  const [el, setEl] = useState<HTMLElement | null>(null)
  const current = markets.find((m) => m.code === code) ?? kenya
  return (
    <Box sx={{ width: 1280, height: 520, display: 'flex', justifyContent: 'flex-end', p: 2, bgcolor: tokens.colors.background }}>
      <Box ref={setEl} sx={{ height: 40 }}>
        <MarketPill market={current} label={`${current.name} · ${current.servedLabel?.split(' ')[0] ?? ''}`} open={open} onClick={() => setOpen(true)} />
      </Box>
      <MarketChooser open={open} onClose={() => setOpen(false)} anchorEl={el} markets={markets} currentCode={code} onSelect={(c) => { setCode(c); setOpen(false) }} searchable={searchable} notePlacement={notePlacement} labels={chooserLabels}
        note="Prices, delivery and payment follow your market." />
    </Box>
  )
}
/** Popover on a laptop (the chosen shell's market screen). */
export const ChooserPopover: Story = { render: () => <ChooserDemo /> }
/** `notePlacement="header"`: the note sits directly under the title, before the list. Three markets, one not orderable. */
export const NoteInHeader: Story = { name: 'Note in header', render: () => <ChooserDemo notePlacement="header" /> }
/** On a phone the sheet starts with the handle, then the title row with the close control at its right. */
export const NoteInHeaderSheet: Story = { name: 'Note in header (sheet)', render: () => <ChooserDemo notePlacement="header" />, parameters: { viewport: { defaultViewport: 'mobile1' } } }
/** With a search field above the list, and a browse-only row marked not orderable. */
export const ChooserWithSearchAndNotOrderable: Story = { render: () => <ChooserDemo searchable /> }
/** Under 768 px the chooser is a bottom sheet with a close button. */
export const ChooserSheetOnPhone: Story = { render: () => <ChooserDemo />, parameters: { viewport: { defaultViewport: 'mobile1' } } }
/** No market yet, as on launch: nothing is selected and the person searches and continues. */
export const NoMarketYet: Story = {
  render: () => (
    <Box sx={{ maxWidth: 480 }}>
      <MarketChooser open onClose={() => {}} markets={markets} onSelect={() => {}} searchable labels={chooserLabels} />
    </Box>
  ),
}

/** The banner offering to switch when the visitor seems to be in another market. */
export const Travelling: Story = {
  render: () => (
    <Box sx={{ width: 1280 }}>
      <TravellingBanner detected={testland} current={kenya} onSwitch={() => {}} onKeep={() => {}} labels={{ message: 'You seem to be in Testland (a sample market). Showing Kenya, your account’s market.', switch: 'Switch to Testland', keep: 'Keep Kenya' }} />
    </Box>
  ),
}

const settings = { title: 'Your market', change: 'Change' }
export const SettingsCard: Story = {
  render: () => (
    <Box sx={{ maxWidth: 640 }}>
      <MarketSettingsCard market={kenya} whyText="Set by your verified phone number. You can still browse other markets with the market pill." onChange={() => {}} labels={settings} />
    </Box>
  ),
}
export const SettingsCardWithSecondMarket: Story = {
  render: () => (
    <Box sx={{ maxWidth: 640 }}>
      <MarketSettingsCard market={kenya} secondary={[{ ...testland, servedLabel: 'Browsing only' }]} whyText="Set by your verified phone number." onChange={() => {}} labels={settings} />
    </Box>
  ),
}
