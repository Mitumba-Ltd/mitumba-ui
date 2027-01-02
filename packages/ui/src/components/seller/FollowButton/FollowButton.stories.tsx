/* eslint-disable react/jsx-props-no-spreading, react/destructuring-assignment */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { FollowButton } from './FollowButton'
import type { FollowButtonProps } from './FollowButton.types'

const labels = { follow: 'Follow', following: 'Following', unfollow: 'Unfollow' }
const meta: Meta<typeof FollowButton> = { title: 'Seller/FollowButton', component: FollowButton, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof FollowButton>

function Demo(props: Partial<FollowButtonProps>) {
  const [following, setFollowing] = useState(props.following ?? false)
  const [level, setLevel] = useState('new')
  const menu = props.menu ? props.menu.map((m) => ({ ...m, selected: m.id === level })) : undefined
  return <FollowButton labels={labels} {...props} following={following} menu={menu} onFollow={() => setFollowing(true)} onUnfollow={() => setFollowing(false)} onMenuSelect={setLevel} />
}
const menu = [{ id: 'new', label: 'New pieces only' }, { id: 'all', label: 'All alerts' }]

export const Follow: Story = { render: () => <Demo /> }
export const Following: Story = { render: () => <Demo following /> }
/** Following opens the alert choices and Unfollow ("Menu on Following"). */
export const FollowingWithMenu: Story = { render: () => <div style={{ height: 220 }}><Demo following menu={menu} /></div> }
export const Pending: Story = { render: () => <Demo pending /> }
/** Signed out: Follow opens sign in instead. */
export const SignedOutPrompt: Story = { render: () => <Demo signedOutPrompt={() => {}} /> }
export const Small: Story = { render: () => <Demo size="sm" /> }
/** The chosen shop-card button (`home-shops`, `route-shops`, `following-page`): 73 px wide with 13 px text. */
export const Compact: Story = { render: () => <div style={{ display: 'flex', gap: 12 }}><Demo size="compact" /><Demo size="compact" following /></div> }
