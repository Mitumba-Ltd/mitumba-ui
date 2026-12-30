import type { Meta, StoryObj } from '@storybook/react'
import { ListingImageGallery } from './ListingImageGallery'

const meta: Meta<typeof ListingImageGallery> = {
  title: 'Listing/ListingImageGallery',
  component: ListingImageGallery,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ListingImageGallery>

const sampleImages = [
  'https://images.unsplash.com/photo-1542291026-7bbc19228738?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1556905055-8f2fad25b37e?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1520256862855-398b796c8195?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1517836357463-d25e3de9d59c?auto=format&fit=crop&w=800&q=80',
]

export const Default: Story = {
  args: {
    images: sampleImages,
    title: 'Vintage Leather Jacket',
  },
}

export const SingleImage: Story = {
  args: {
    images: [sampleImages[0]!],
    title: 'Single Image Item',
  },
}

export const Empty: Story = {
  args: {
    images: [],
    title: 'No Images Item',
  },
}

const pics = ['https://placehold.co/800x800/e8d5c4', 'https://placehold.co/800x800/c4d5e8', 'https://placehold.co/800x800/d5e8c4', 'https://placehold.co/800x800/e8c4d5', 'https://placehold.co/800x800/ddd']
/** Product page (1280): a vertical strip beside the photo, the count, a Flaw badge, tap to zoom. */
export const StripBesideWithZoom: StoryObj<typeof ListingImageGallery> = {
  render: () => <div style={{ width: 560 }}><ListingImageGallery images={pics} title="Rust wrap dress" layout="strip-beside" flawIndexes={[2]} zoomable showCount /></div>,
}
/** Phone (375): a swipe gallery with dots. */
export const PhoneSwipe: StoryObj<typeof ListingImageGallery> = {
  render: () => <ListingImageGallery images={pics} title="Rust wrap dress" layout="strip-beside" flawIndexes={[2]} zoomable showCount />,
  parameters: { viewport: { defaultViewport: 'mobile1' } },
}
export const SinglePhoto: StoryObj<typeof ListingImageGallery> = { render: () => <div style={{ width: 560 }}><ListingImageGallery images={pics.slice(0, 1)} title="Rust wrap dress" layout="strip-beside" zoomable /></div> }
export const Loading: StoryObj<typeof ListingImageGallery> = { render: () => <div style={{ width: 560 }}><ListingImageGallery images={pics} title="Rust wrap dress" loading /></div> }
