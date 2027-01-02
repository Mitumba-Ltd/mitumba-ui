/* eslint-disable react/jsx-props-no-spreading */
import type { Meta, StoryObj } from '@storybook/react'
import { MitumbaSearchBar } from './MitumbaSearchBar'

const meta: Meta<typeof MitumbaSearchBar> = {
  title: 'Forms/MitumbaSearchBar',
  component: MitumbaSearchBar,
  tags: ['autodocs'],
}

export default meta
export type Story = StoryObj<typeof MitumbaSearchBar>

const defaultArgs = {
  value: '',
  placeholder: 'Search for items...',
  onChange: (() => undefined) as (value: string) => void,
  onSubmit: (() => undefined) as (query: string) => void,
}

export const Default: Story = {
  args: defaultArgs,
}

export const WithValue: Story = {
  args: {
    ...defaultArgs,
    value: 'vintage shoes',
  },
}

export const WithSuggestions: Story = {
  args: {
    ...defaultArgs,
    value: '',
    placeholder: 'Search for items...',
    suggestions: ['Vintage Shoes', 'Designer Bags', 'Denim Jackets', 'Sneakers'],
  },
}

/** The header field of the marketplace shell: 44 px, fully round, on the page background (laptop 1280 and phone 375). */
export const ChosenShellField: Story = {
  args: { ...defaultArgs, value: '', placeholder: 'Search clothes, shoes, bags and shops', variant: 'shell' },
}
export const ChosenShellFieldFilled: Story = {
  args: { ...defaultArgs, value: 'denim', variant: 'shell' },
}

/** The Home hero field (`home-hero-out`, chosen option V3): a 56 px white pill with a 2 px green border, a search icon and the Search button inside. */
export const Hero: Story = {
  args: { ...defaultArgs, variant: 'hero', placeholder: 'Search dresses, denim, school shoes' },
  render: (args) => <div style={{ width: 1000, padding: 24, background: '#F7F7F5' }}><MitumbaSearchBar {...args} /></div>,
}
/** On a phone 375 the button shows the search icon only. */
export const HeroPhone: Story = {
  args: { ...Hero.args, placeholder: 'Search dresses, denim' },
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: (args) => <div style={{ width: 343, padding: 16, background: '#F7F7F5' }}><MitumbaSearchBar {...args} /></div>,
}
