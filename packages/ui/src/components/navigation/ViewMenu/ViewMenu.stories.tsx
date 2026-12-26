import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { LayoutPicker, ViewMenuButton } from './ViewMenu'
import type { ViewOption } from './ViewMenu.types'

const { colors } = tokens

const meta: Meta<typeof ViewMenuButton> = {
  title: 'Navigation/ViewMenu',
  component: ViewMenuButton,
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof ViewMenuButton>

type Block = [number, number, number, number, string?, number?]
const sunken = colors.backgroundSunken
function Blocks({ blocks }: { blocks: Block[] }) {
  return (
  <>
    {blocks.map(([x, y, w, h, tone, r], i) => (
      // eslint-disable-next-line react/no-array-index-key
      <Box key={i} component="span" sx={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: `${r ?? 4}px`, bgcolor: tone ?? sunken }} />
    ))}
  </>
  )
}
/** The four layouts of Home as wireframes on a 196 x 104 canvas, as drawn in the chosen design. */
const wire = (kind: string, on: boolean): Block[] => {
  const g = on ? colors.successBorder : sunken
  const k = on ? colors.green : '#CFCFC8'
  const firstColumn = on ? '#FBD9B5' : '#E6E6E0'
  const row = (n: number, f: (i: number) => Block) => Array.from({ length: n }, (_, i) => f(i))
  switch (kind) {
    case 'numbers':
      return [
        ...row(4, (i): Block => [8 + i * 46, 8, 40, 20]),
        [8, 34, 118, 36],
        ...row(5, (i): Block => [16 + i * 20, 58 - (i % 3) * 7 - 6, 12, 10 + (i % 3) * 7, i === 4 ? k : g, 2]),
        [132, 34, 56, 36],
        [8, 76, 118, 20],
        [132, 76, 56, 20],
      ]
    case 'board':
      return [...row(5, (i): Block => [8 + i * 37, 8, 32, 34, i === 0 ? firstColumn : sunken]), [8, 48, 180, 20], ...row(3, (i): Block => [8 + i * 61, 74, 56, 22])]
    case 'agenda':
      return [
        [8, 8, 120, 88, colors.shimmer],
        ...row(5, (i): Block => [16, 16 + i * 16, 4, 10, i < 2 ? k : '#CFCFC8', 2]),
        ...row(5, (i): Block => [26, 17 + i * 16, 90 - (i % 2) * 24, 8]),
        [136, 8, 52, 40],
        [136, 54, 52, 42],
      ]
    default:
      return [[8, 8, 120, 52, on ? '#FDE3DF' : '#EDEDE8', 6], [16, 16, 22, 22, colors.white, 5], [44, 18, 60, 7, colors.white], [44, 30, 40, 6, colors.white], [16, 44, 104, 8, colors.white], [8, 66, 120, 30], [136, 8, 52, 40], [136, 54, 52, 42]]
  }
}
const VIEWS = [
  { value: 'numbers', label: 'Numbers', icon: 'monitoring' },
  { value: 'board', label: 'Board', icon: 'view_kanban' },
  { value: 'agenda', label: 'Agenda', icon: 'event_note' },
  { value: 'focus', label: 'Focus', icon: 'center_focus_strong' },
]
const optionsFor = (current: string): ViewOption[] =>
  VIEWS.map((v) => ({ value: v.value, label: v.label, thumbnail: <Blocks blocks={wire(v.value, v.value === current)} /> }))

const TITLE = 'Let Home pick for me'
const RULE = 'Numbers when orders need you, Agenda when nothing’s due.'
const FOOTER = 'Saved to your account, so every device opens on it.'

interface DemoProps {
  density?: 'laptop' | 'phone'
  initialAuto?: boolean
  initialView?: string
  startOpen?: boolean
}
function Demo({ density = 'laptop', initialAuto = true, initialView = 'numbers', startOpen = false }: DemoProps) {
  const [open, setOpen] = useState(startOpen)
  const [auto, setAuto] = useState(initialAuto)
  const [view, setView] = useState(initialView)
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const phone = density === 'phone'
  const current = VIEWS.find((v) => v.value === view) ?? VIEWS[0]
  return (
    <Box sx={{ display: 'flex', justifyContent: phone ? 'stretch' : 'flex-end', maxWidth: phone ? 347 : 900, minHeight: phone ? 0 : 60 }}>
      <Box ref={setAnchor} sx={{ width: phone ? '100%' : 'auto' }}>
        <ViewMenuButton current={current} auto={auto} expanded={open} onOpen={() => setOpen(true)} onBackToAuto={() => setAuto(true)} density={density} />
      </Box>
      <LayoutPicker
        open={open}
        onClose={() => setOpen(false)}
        anchor={anchor}
        presentation={phone ? 'sheet' : 'popover'}
        auto={auto}
        onAutoChange={setAuto}
        autoTitle={TITLE}
        autoRule={RULE}
        options={optionsFor(view)}
        value={view}
        onChange={setView}
        footer={FOOTER}
      />
    </Box>
  )
}

export const ButtonAuto: Story = {
  name: 'Button, Auto',
  render: () => <ViewMenuButton current={VIEWS[0]} auto expanded={false} onOpen={() => {}} />,
}
export const ButtonKept: Story = {
  name: 'Button, kept view with Back to auto',
  render: () => <ViewMenuButton current={VIEWS[1]} auto={false} expanded={false} onOpen={() => {}} onBackToAuto={() => {}} />,
}
export const ButtonPhone: Story = {
  name: 'Button, phone',
  render: () => (
    <Box sx={{ maxWidth: 347 }}>
      <ViewMenuButton current={VIEWS[0]} auto expanded={false} onOpen={() => {}} density="phone" />
    </Box>
  ),
}
export const ButtonPhoneKept: Story = {
  name: 'Button, phone, kept view',
  render: () => (
    <Box sx={{ maxWidth: 347 }}>
      <ViewMenuButton current={VIEWS[2]} auto={false} expanded={false} onOpen={() => {}} onBackToAuto={() => {}} density="phone" />
    </Box>
  ),
}
export const PopoverAutoOn: Story = { name: 'Popover, Auto on (R3 open panel)', parameters: { layout: 'fullscreen' }, render: () => <Demo startOpen /> }
export const PopoverAutoOff: Story = { name: 'Popover, Auto off', parameters: { layout: 'fullscreen' }, render: () => <Demo startOpen initialAuto={false} initialView="agenda" /> }
export const SheetPhone: Story = { name: 'Sheet, phone (R3 open panel)', parameters: { layout: 'fullscreen' }, render: () => <Demo density="phone" startOpen /> }
export const SheetPhoneAutoOff: Story = { name: 'Sheet, phone, Auto off', parameters: { layout: 'fullscreen' }, render: () => <Demo density="phone" startOpen initialAuto={false} initialView="board" /> }
export const Interactive: Story = { name: 'Interactive', render: () => <Demo /> }
export const HomeBusyClosed: Story = {
  name: 'Home busy: R2 button beside the greeting',
  render: () => (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', maxWidth: 900, p: 2 }}>
      <Box>
        <Box sx={{ fontSize: 13, color: colors.textSecondary }}>Tuesday 15 December</Box>
        <Box component="h1" sx={{ m: 0, fontFamily: tokens.typography.fontFamilies.heading, fontSize: 28, fontWeight: 800, color: colors.textPrimary }}>
          Good afternoon, Wanjiru
        </Box>
      </Box>
      <ViewMenuButton current={VIEWS[0]} auto expanded={false} onOpen={() => {}} />
    </Box>
  ),
}
