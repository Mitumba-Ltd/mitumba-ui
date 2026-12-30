/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { SectionTabsFooter } from './SectionTabsFooter'
import { footerBrand, footerLabel, footerLegal, footerMarket, footerSections } from './SectionTabsFooter.fixtures'

const meta: Meta = { title: 'Shell/SectionTabsFooter', tags: ['autodocs'], parameters: { layout: 'fullscreen' } }
export default meta
type Story = StoryObj

function Page(props: Partial<React.ComponentProps<typeof SectionTabsFooter>>) {
  return (
  <Box sx={{ minHeight: 420, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', bgcolor: tokens.colors.background }}>
    <SectionTabsFooter brand={footerBrand} sections={footerSections} market={footerMarket} legal={footerLegal} label={footerLabel} {...props} />
  </Box>
  )
}

/** Laptop (1280): four light columns, the legal row and the market pill beneath. */
export const Laptop: Story = { render: () => <Page /> }
/** Phone (375): accordion rows, all closed. */
export const PhoneClosed: Story = { render: () => <Page />, parameters: { viewport: { defaultViewport: 'mobile1' } } }
/** Phone with one section open. */
export const PhoneOneOpen: Story = { render: () => <Page defaultOpenIds={['help']} />, parameters: { viewport: { defaultViewport: 'mobile1' } } }
