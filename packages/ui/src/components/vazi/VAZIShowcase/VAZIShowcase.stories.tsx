import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { VAZIShowcase } from './VAZIShowcase';
import type { VAZIShowcaseOutfit } from './VAZIShowcase.types';

const meta: Meta<typeof VAZIShowcase> = {
  title: 'VAZI/VAZIShowcase',
  component: VAZIShowcase,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    onIndexChange: { action: 'onIndexChange' },
    onItemClick: { action: 'onItemClick' },
    onShopAll: { action: 'onShopAll' },
  },
};

export default meta;
type Story = StoryObj<typeof VAZIShowcase>;

const SAMPLE_OUTFITS: VAZIShowcaseOutfit[] = [
  {
    id: 'outfit-1',
    modelMediaUrl: 'https://github.com/Mitumba-Ltd/assets/raw/main/lab/vazi/p-webm/webm-video-of-a-guy-001.webm',
    modelMediaType: 'video',
    modelAlt: 'Model wearing casual streetwear outfit',
    totalPrice: 4200,
    items: [
      { id: 'l1', title: 'Oversized Denim Jacket', price: 1800, imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=100&q=80' },
      { id: 'l2', title: 'White Crop Top', price: 600, imageUrl: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=100&q=80' },
      { id: 'l3', title: 'High-waist Mom Jeans', price: 1200, imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=100&q=80' },
      { id: 'l4', title: 'White Sneakers', price: 600, imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=100&q=80' },
    ],
  },
  {
    id: 'outfit-2',
    modelMediaUrl: 'https://github.com/Mitumba-Ltd/assets/raw/main/lab/vazi/p-webm/webm-video-of-a-guy-001.webm',
    modelMediaType: 'video',
    modelAlt: 'Model wearing elegant evening outfit',
    totalPrice: 8500,
    items: [
      { id: 'l5', title: 'Black Blazer', price: 3500, imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=100&q=80' },
      { id: 'l6', title: 'Silk Camisole', price: 1500, imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=100&q=80' },
      { id: 'l7', title: 'Tailored Trousers', price: 2500, imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=100&q=80' },
      { id: 'l8', title: 'Leather Heels', price: 1000, imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=100&q=80' },
    ],
  },
  {
    id: 'outfit-3',
    modelMediaUrl: 'https://github.com/Mitumba-Ltd/assets/raw/main/lab/vazi/p-webm/webm-video-of-a-guy-001.webm',
    modelMediaType: 'video',
    modelAlt: 'Model wearing sporty casual outfit',
    totalPrice: 3800,
    items: [
      { id: 'l9', title: 'Track Jacket', price: 1500, imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=100&q=80' },
      { id: 'l10', title: 'Running Shorts', price: 800, imageUrl: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=100&q=80' },
      { id: 'l11', title: 'Retro Trainers', price: 1500, imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=100&q=80' },
    ],
  },
  {
    id: 'outfit-4',
    modelMediaUrl: 'https://github.com/Mitumba-Ltd/assets/raw/main/lab/vazi/p-webm/webm-video-of-a-guy-001.webm',
    modelMediaType: 'video',
    modelAlt: 'Model wearing bohemian summer outfit',
    totalPrice: 5200,
    items: [
      { id: 'l12', title: 'Floral Maxi Dress', price: 2800, imageUrl: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=100&q=80' },
      { id: 'l13', title: 'Straw Hat', price: 400, imageUrl: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=100&q=80' },
      { id: 'l14', title: 'Leather Sandals', price: 1200, imageUrl: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=100&q=80' },
      { id: 'l15', title: 'Crossbody Bag', price: 800, imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=100&q=80' },
    ],
  },
];

export const Default: Story = {
  args: { outfits: SAMPLE_OUTFITS },
};

export const SingleOutfit: Story = {
  args: { outfits: [SAMPLE_OUTFITS[0]] },
};

export const StartAtSecond: Story = {
  args: { outfits: SAMPLE_OUTFITS, activeIndex: 1 },
};

/**
 * Journey — Desktop (1280px). 3D runway carousel. The feed is a focusable
 * `role="region"` carousel: focus it and press ArrowRight/ArrowLeft (or
 * ArrowDown/ArrowUp) to move between looks. Inactive models are native
 * `<button>`s that jump to that look; item rows are labelled native buttons.
 * Primary title emitted as h1 and the panel section title as h2 for a correct
 * document outline, with typography inherited from the host theme.
 */
export const JourneyDesktop1280: Story = {
  args: { outfits: SAMPLE_OUTFITS, titleLevel: 1, sectionTitleLevel: 2 },
  parameters: { viewport: { defaultViewport: 'desktop' } },
};

/**
 * Journey — Mobile (375px). Vertical swipe feed with the glassmorphism bottom
 * sheet. The sheet handle/header is a native toggle button that reports its
 * expanded state (`aria-expanded`) and reveals the "Shop this look" CTA when
 * expanded. ArrowUp/ArrowDown also navigate looks. Section title emitted as h2.
 */
export const JourneyMobile375: Story = {
  args: { outfits: SAMPLE_OUTFITS, titleLevel: 1, sectionTitleLevel: 2 },
  parameters: { viewport: { defaultViewport: 'mobile' } },
};

const LOOK_PHOTO = 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1000&q=80';
const TAP_LOOK: VAZIShowcaseOutfit = {
  id: 'weekend-casual',
  title: 'Weekend Casual',
  description: 'Tap a dot on the photo to see a piece. Casual style.',
  modelMediaUrl: LOOK_PHOTO,
  modelMediaType: 'image',
  modelAlt: 'Man in a denim jacket over a white tee',
  totalPrice: 4450,
  items: [
    { id: 'a', title: 'Linen overshirt', detail: 'Size M · Good · in sage', shopName: 'Kibera Threads', price: 950, imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=100&q=80', hotspot: { x: 33, y: 40 } },
    { id: 'b', title: 'Straight-leg jeans', detail: 'Size 32 · Good · in indigo', shopName: 'Gikomba Row', price: 1100, imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=100&q=80', hotspot: { x: 65, y: 55 } },
    { id: 'c', title: 'Leather sneakers', detail: 'Size 42 · Very good · in tan', shopName: 'Gikomba Row', price: 2400, imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=100&q=80', hotspot: { x: 50, y: 90 } },
  ],
};

function TapPhoto({ start = null, sold = false }: { start?: string | null; sold?: boolean }) {
  const [active, setActive] = useState<string | null>(start);
  const outfit = sold ? { ...TAP_LOOK, items: TAP_LOOK.items.map((item) => (item.id === 'b' ? { ...item, status: 'sold' as const } : item)) } : TAP_LOOK;
  return <VAZIShowcase outfits={[outfit]} interaction="tap-photo" activeItemId={active} onActiveItem={setActive} />;
}

/** Tap the photo (the chosen look page, option C). */
export const TapPhotoNoneSelected: Story = { render: () => <TapPhoto /> };
export const TapPhotoPieceSelected: Story = { render: () => <TapPhoto start="b" /> };
export const TapPhotoPieceSold: Story = { render: () => <TapPhoto start="b" sold /> };
export const TapPhotoLoading: Story = { render: () => <VAZIShowcase outfits={[]} interaction="tap-photo" loading /> };
export const TapPhotoPhone: Story = { render: () => <TapPhoto start="a" />, parameters: { viewport: { defaultViewport: 'mobile' } } };
