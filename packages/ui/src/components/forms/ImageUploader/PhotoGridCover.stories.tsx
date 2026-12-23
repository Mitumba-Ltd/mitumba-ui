/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { ImageUploader } from './ImageUploader'
import type { ImageUploaderProps, UploadedImage } from './ImageUploader.types'

const meta: Meta<typeof ImageUploader> = {
  title: 'Forms/ImageUploader/Cover',
  component: ImageUploader,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { variant: 'cover' },
}
export default meta
type Story = StoryObj<typeof ImageUploader>

const tone = (a: string, b: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="240" height="240" fill="url(#g)"/></svg>`,
  )}`
const tones: Array<[string, string]> = [
  ['#EAF5EC', '#3D9A52'],
  ['#F5EDE5', '#A06235'],
  ['#E8F4FD', '#2E86C1'],
  ['#FEF3E2', '#E67E22'],
  ['#EFEFEA', '#6B6B65'],
  ['#FCECEB', '#D93025'],
  ['#EAF5EC', '#2C7A3E'],
  ['#F5EDE5', '#7D4A24'],
]
const photos = (n: number): UploadedImage[] =>
  Array.from({ length: n }, (_, i) => ({ id: `p${i + 1}`, url: tone(...tones[i % tones.length]), status: 'done', isPrimary: i === 0 }))

const zone = { title: 'Drop photos here', hint: 'or choose from your computer · up to 8 photos', buttonLabel: 'Choose photos' }
const tip = 'Daylight, a plain background, and one photo of any mark. Up to 8 photos; drag to reorder.'

function Controlled(props: Partial<ImageUploaderProps> & { initial: UploadedImage[]; width?: number }) {
  const { initial, width = 560, ...rest } = props
  const [images, setImages] = useState(initial)
  return (
    <Box sx={{ width }}>
      <ImageUploader
        variant="cover"
        images={images}
        onAdd={(files) =>
          setImages((cur) => [
            ...cur,
            ...files.map((f, i) => ({ id: `n${cur.length + i}-${f.name}`, url: tone(...tones[(cur.length + i) % tones.length]), status: 'done' as const, isPrimary: false })),
          ])
        }
        onRemove={(id) => setImages((cur) => cur.filter((i) => i.id !== id))}
        onReorder={(ids) => setImages((cur) => ids.map((id) => cur.find((i) => i.id === id) as UploadedImage))}
        tip={tip}
        {...rest}
      />
    </Box>
  )
}

/** Before any photo: the drop zone, 220 px high on the photos step. Press the button or drop files on it. */
export const DropZone: Story = { render: () => <Controlled initial={[]} dropZone={{ ...zone, height: 220 }} /> }

/** Three photos and the dashed add tile; the first carries the Cover badge. Focus a photo, press Space, use the arrows, press Space again. */
export const ThreePhotos: Story = { render: () => <Controlled initial={photos(3)} /> }

/** Eight photos: the add tile is gone. */
export const EightPhotos: Story = { render: () => <Controlled initial={photos(8)} /> }

/** A photo that is uploading (dimmed, with a bar) and one that failed (error border, retry in place of remove). */
export const UploadingAndFailed: Story = {
  render: () => (
    <Controlled
      initial={[photos(1)[0], { ...photos(2)[1], status: 'uploading', progress: 45 }, { ...photos(3)[2], status: 'error' }]}
      onRetry={() => {}}
    />
  ),
}

/** A photo lifted for a move: raised and outlined while the gap shows where it lands. Press Space on a photo to try it. */
export const Dragging: Story = {
  render: () => <Controlled initial={photos(4)} />,
  play: async ({ canvasElement }) => {
    const second = canvasElement.querySelectorAll<HTMLElement>('li[tabindex="0"]')[1]
    second?.focus()
    second?.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }))
  },
}

/** The phone grid: 3 columns of 92 px tiles at 375 px. */
export const PhoneGrid: Story = {
  render: () => <Controlled initial={photos(3)} columns={3} tileHeight={92} width={343} />,
}

/** The photos step as drawn: 4 columns of 130 px tiles under the heading, with the tips line. */
export const ReproducesThePhotosStep: Story = {
  render: () => <Controlled initial={photos(3)} columns={4} tileHeight={130} width={640} />,
}
