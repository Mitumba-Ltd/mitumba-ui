import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { SellerDisputeResponseCard } from './SellerDisputeResponseCard'
import type { DisputeSellerPhoto } from './SellerDisputeResponseCard.types'

const meta: Meta<typeof SellerDisputeResponseCard> = {
  title: 'Commerce/SellerDisputeResponseCard',
  component: SellerDisputeResponseCard,
  parameters: { layout: 'padded' },
  args: {
    reason: 'Item not as described',
    description: 'The dress has a large stain on the front that was not shown in the listing photos.',
    onAccept: () => new Promise<void>((r) => { setTimeout(r, 1000) }),
    onContest: () => new Promise<void>((r) => { setTimeout(r, 1000) }),
  },
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof SellerDisputeResponseCard>

export const Default: Story = {}

export const Submitting: Story = {
  args: { submitting: true },
}

export const Mobile: Story = {
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

export const WithHeadingDesktop: Story = {
  args: { titleLevel: 2 },
  parameters: { viewport: { defaultViewport: 'desktop' } },
}

export const WithHeadingMobile: Story = {
  args: { titleLevel: 2 },
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

const claim = {
  reason: 'Achieng: not as described',
  date: 'Opened today, 09:12',
  message: 'The colour is darker than in the photos and the collar is marked.',
  photos: [
    { src: 'https://picsum.photos/seed/dispute1/128/128', alt: 'Buyer photo of the collar' },
    { src: 'https://picsum.photos/seed/dispute2/128/128', alt: 'Buyer photo of the label' },
  ],
}

const sample = (n: number): DisputeSellerPhoto => ({ id: `p${n}`, src: `https://picsum.photos/seed/side${n}/128/128`, name: `photo-${n}.jpg` })

function Inline({ start = [], ...rest }: { start?: DisputeSellerPhoto[]; submitting?: boolean; claimed?: boolean; maxPhotos?: number }) {
  const [photos, setPhotos] = useState<DisputeSellerPhoto[]>(start)
  return (
    <Box sx={{ width: 560 }}>
      <SellerDisputeResponseCard
        layout="inline"
        reason="Not as described"
        description="The colour is darker than in the photos."
        claim={rest.claimed === false ? undefined : claim}
        sellerPhotos={photos}
        maxPhotos={rest.maxPhotos}
        submitting={rest.submitting}
        onAddPhotos={(files) => setPhotos((p) => [...p, ...files.map((f, i) => sample(p.length + i + 1))])}
        onRemovePhoto={(id) => setPhotos((p) => p.filter((x) => x.id !== id))}
        onAccept={() => Promise.resolve()}
        onContest={() => Promise.resolve()}
      />
    </Box>
  )
}

/** Inline: the buyer's claim with photos, then Your side and both actions. */
export const InlineWithClaim: Story = { render: () => <Inline /> }

export const InlineWithSellerPhotos: Story = { render: () => <Inline start={[sample(1), sample(2)]} /> }

export const InlineSending: Story = { render: () => <Inline submitting start={[sample(1)]} /> }

export const InlineAtMostPhotos: Story = { render: () => <Inline start={[sample(1), sample(2)]} maxPhotos={2} /> }

/** Without a claim, the reason and description are the claim. */
export const InlineWithoutClaim: Story = { render: () => <Inline claimed={false} /> }

/** The chosen dispute page's card: the claim and the seller's side in the step card body. */
export const InlineInStepCard: Story = {
  render: () => (
    <Box sx={{ width: 560, p: '20px 22px', borderRadius: '18px', border: '1px solid #EAEAE7' }}>
      <Box sx={{ fontFamily: 'Manrope, sans-serif', fontSize: 19, fontWeight: 800, mb: '12px' }}>Respond to the dispute</Box>
      <Inline start={[sample(1)]} />
    </Box>
  ),
}