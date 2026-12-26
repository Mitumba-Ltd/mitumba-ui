/* eslint-disable react/jsx-props-no-spreading, react/function-component-definition */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { DeadlineChip, StatusChip } from '../StatusChip'
import { Board, BoardCard, BoardColumn } from './BoardColumn'

const meta: Meta<typeof BoardColumn> = {
  title: 'Data/BoardColumn',
  component: BoardColumn,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj<typeof BoardColumn>

const photo = (n: number) => ({ src: `https://picsum.photos/seed/board${n}/88/88`, alt: '' })

const Cards = ({ n = 2, overdue = false }: { n?: number; overdue?: boolean }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <BoardCard
        key={i}
        href={`#order-${i}`}
        photo={photo(i)}
        title={i === 0 ? 'Linen wrap dress' : "2 \u00d7 Men's jeans \u00b7 Grade A"}
        line={i === 0 ? 'Achieng O. \u00b7 1,400' : 'Brian K. \u00b7 3,200'}
        status={<StatusChip label={i === 0 ? 'Paid' : 'Packed'} tone={i === 0 ? 'done' : 'info'} />}
        deadline={<DeadlineChip label={overdue && i === 0 ? 'Overdue by 2 h' : '3 h left'} tone={overdue && i === 0 ? 'overdue' : 'urgent'} />}
        overdue={overdue && i === 0}
      />
    ))}
  </>
)

export const Default: Story = {
  args: { title: 'Needs you', count: 2, countTone: 'warn' },
  render: (args) => <BoardColumn {...args}><Cards /></BoardColumn>,
}

export const OverdueCard: Story = {
  args: { title: 'Needs you', count: 2, countTone: 'warn' },
  render: (args) => <BoardColumn {...args}><Cards overdue /></BoardColumn>,
}

export const EmptyLaneKept: Story = {
  args: { title: 'Disputes', count: 0, hideWhenEmpty: false, emptyText: 'Nothing here' },
}

export const FiveLanes: Story = {
  render: () => (
    <Board label="Orders by holder">
      <BoardColumn title="Needs you" count={2} countTone="warn"><Cards overdue /></BoardColumn>
      <BoardColumn title="With the buyer" count={1}><Cards n={1} /></BoardColumn>
      <BoardColumn title="With the courier" count={2}><Cards /></BoardColumn>
      <BoardColumn title="With Mitumba" count={1}><Cards n={1} /></BoardColumn>
      <BoardColumn title="Done" count={2}><Cards /></BoardColumn>
    </Board>
  ),
}

export const WholesaleBoard: Story = {
  render: () => (
    <Board label="Bale orders by holder">
      <BoardColumn title="Needs you" count={2} countTone="warn" width={260}><Cards /></BoardColumn>
      <BoardColumn title="With the buyer" count={1} width={260}><Cards n={1} /></BoardColumn>
      <BoardColumn title="Done" count={2} width={260}><Cards /></BoardColumn>
    </Board>
  ),
}

/** The chosen orders board (list, option D): the lane that needs the seller first, empty lanes hidden. */
export const ChosenOrdersBoard: Story = {
  render: () => (
    <Board label="Orders by holder">
      <BoardColumn title="Needs you" count={2} countTone="warn"><Cards overdue /></BoardColumn>
      <BoardColumn title="With the courier" count={2}><Cards /></BoardColumn>
      <BoardColumn title="Disputes" count={0} />
      <BoardColumn title="Done" count={1}><Cards n={1} /></BoardColumn>
    </Board>
  ),
}

