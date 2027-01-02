import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import { ImageUploader } from './ImageUploader';
import type { UploadedImage } from './ImageUploader.types';

const meta: Meta<typeof ImageUploader> = {
  title: 'Forms/ImageUploader',
  component: ImageUploader,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ImageUploader>;

const SAMPLE_IMAGES: UploadedImage[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80', status: 'done', isPrimary: true },
  { id: '2', url: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80', status: 'done', isPrimary: false },
  { id: '3', url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=400&q=80', status: 'done', isPrimary: false },
];

function InteractiveUploader() {
  const [images, setImages] = useState<UploadedImage[]>(SAMPLE_IMAGES);

  const handleAdd = (files: File[]) => {
    const newImages: UploadedImage[] = files.map((f, i) => ({
      id: `new-${Date.now()}-${String(i)}`,
      url: URL.createObjectURL(f),
      status: 'done' as const,
      isPrimary: false,
    }));
    setImages((prev) => [...prev, ...newImages].slice(0, 6));
  };

  const handleRemove = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const handleReorder = (newOrder: string[]) => {
    setImages((prev) => {
      const map = new Map(prev.map((img) => [img.id, img]));
      return newOrder.map((id, i) => {
        const img = map.get(id);
        if (!img) return null;
        return { ...img, isPrimary: i === 0 };
      }).filter(Boolean) as UploadedImage[];
    });
  };

  return (
    <Box sx={{ maxWidth: 360 }}>
      <ImageUploader images={images} onAdd={handleAdd} onRemove={handleRemove} onReorder={handleReorder} maxImages={6} />
    </Box>
  );
}

export const Default: Story = {
  render: () => <InteractiveUploader />,
};

export const Empty: Story = {
  args: {
    images: [],
    onAdd: () => {},
    onRemove: () => {},
    onReorder: () => {},
    maxImages: 6,
  },
  decorators: [(Story) => <Box sx={{ maxWidth: 360 }}><Story /></Box>],
};

export const WithUploading: Story = {
  args: {
    images: [
      { id: '1', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80', status: 'done', isPrimary: true },
      { id: '2', url: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80', status: 'uploading', isPrimary: false },
    ],
    onAdd: () => {},
    onRemove: () => {},
    onReorder: () => {},
  },
  decorators: [(Story) => <Box sx={{ maxWidth: 360 }}><Story /></Box>],
};

export const WithError: Story = {
  args: {
    images: [
      { id: '1', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80', status: 'done', isPrimary: true },
      { id: '2', url: '', status: 'error', isPrimary: false },
    ],
    onAdd: () => {},
    onRemove: () => {},
    onReorder: () => {},
  },
  decorators: [(Story) => <Box sx={{ maxWidth: 360 }}><Story /></Box>],
};

export const SingleVariant: Story = {
  args: {
    images: [],
    onAdd: () => {},
    onRemove: () => {},
    onReorder: () => {},
    variant: 'single',
    hint: 'Upload profile photo',
    aspectRatio: '1 / 1',
  },
  decorators: [(Story) => <Box sx={{ maxWidth: 200 }}><Story /></Box>],
};

export const SingleWithImage: Story = {
  args: {
    images: [{ id: '1', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80', status: 'done', isPrimary: true }],
    onAdd: () => {},
    onRemove: () => {},
    onReorder: () => {},
    variant: 'single',
    aspectRatio: '16 / 9',
    hint: 'Upload banner',
  },
  decorators: [(Story) => <Box sx={{ maxWidth: 400 }}><Story /></Box>],
};

export const Mobile: Story = {
  render: () => <InteractiveUploader />,
  parameters: { viewport: { defaultViewport: 'mobile' } },
};

function FilesDemo({ initial, max = 5, maxReachedMessage }: { initial: UploadedImage[]; max?: number; maxReachedMessage?: string }) {
  const [images, setImages] = useState<UploadedImage[]>(initial);
  return (
    <Box sx={{ width: 460 }}>
      <ImageUploader
        variant="files"
        images={images}
        maxImages={max}
        hint="Up to 5 files. We delete them 30 days after the decision."
        maxReachedMessage={maxReachedMessage}
        onAdd={(fs) => setImages((cur) => [...cur, ...fs.map((f, i) => ({ id: `${f.name}-${String(cur.length + i)}`, url: '', status: 'done' as const, isPrimary: false, name: f.name, sizeLabel: `${Math.max(1, Math.round(f.size / 1024))} KB`, mimeType: f.type }))])}
        onRemove={(id) => setImages((cur) => cur.filter((x) => x.id !== id))}
        onRetry={(id) => setImages((cur) => cur.map((x) => (x.id === id ? { ...x, status: 'uploading' as const, progress: 10 } : x)))}
      />
    </Box>
  );
}

const done: UploadedImage = { id: 'a', url: '', status: 'done', isPrimary: false, name: 'id-front.jpg', sizeLabel: '1.2 MB', mimeType: 'image/jpeg' };
const uploading: UploadedImage = { id: 'b', url: '', status: 'uploading', isPrimary: false, name: 'id-back.jpg', progress: 64, mimeType: 'image/jpeg' };
const failed: UploadedImage = { id: 'c', url: '', status: 'error', isPrimary: false, name: 'id-extra.pdf', errorMessage: 'Could not upload. Try again.', mimeType: 'application/pdf' };

/** Only the dashed add row. */
export const FilesEmpty: Story = { render: () => <FilesDemo initial={[]} /> };

/** A finished row and one uploading at 64%, as on the chosen screen. */
export const FilesDoneAndUploading: Story = { render: () => <FilesDemo initial={[done, uploading]} /> };

/** A failed row: 2 px error border, the message in place of the size, Retry beside remove. */
export const FilesError: Story = { render: () => <FilesDemo initial={[done, failed]} /> };

/** A PDF row. */
export const FilesPdf: Story = { render: () => <FilesDemo initial={[{ ...done, id: 'p', name: 'id-card.pdf', mimeType: 'application/pdf', sizeLabel: '640 KB' }]} /> };

/** The limit is reached: the add row is hidden and the message shows. */
export const FilesLimitReached: Story = {
  render: () => (
    <FilesDemo
      max={2}
      initial={[done, { ...done, id: 'd', name: 'id-back.jpg' }]}
      maxReachedMessage="You can send up to 2 files for one check."
    />
  ),
};

/** The chosen identity screen: the manual-review upload with one done and one uploading row. */
export const FilesOnManualReviewStep: Story = { render: () => <FilesDemo initial={[done, uploading]} maxReachedMessage="You can send up to 5 files for one check." /> };
const PHOTOS = ['A', 'B', 'C', 'D'].map((n, i): UploadedImage => ({
  id: `p${n}`,
  url: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="${['#8a9a7b', '#7b8a9a', '#9a8a7b', '#9a7b8a'][i]}"/></svg>`)}`,
  status: 'done',
  isPrimary: i === 0,
}));

function PlainDemo({ initial, max = 8, min = 3, submitted = false, width = 468, round = false }: { initial: UploadedImage[]; max?: number; min?: number; submitted?: boolean; width?: number; round?: boolean }) {
  const [images, setImages] = useState<UploadedImage[]>(initial);
  const label = `${images.length} of ${max} photos · at least ${min}`;
  return (
    <Box sx={{ width }}>
      <ImageUploader
        variant="grid"
        plain
        round={round}
        images={images}
        maxImages={max}
        min={min}
        submitted={submitted}
        countLabel={round ? undefined : label}
        onAdd={(fs) => setImages((cur) => [...cur, ...fs.map((f, i) => ({ id: `${f.name}-${String(cur.length + i)}`, url: URL.createObjectURL(f), status: 'done' as const, isPrimary: false }))])}
        onRemove={(id) => setImages((cur) => cur.filter((x) => x.id !== id))}
      />
    </Box>
  );
}

/** Four photos, at least three needed: the chosen proof-of-stock screen on a laptop (5 columns). */
export const PlainFourPhotos: Story = { render: () => <PlainDemo initial={PHOTOS} /> };

/** The same on a 343 px phone column (3 columns below 600 px viewports). */
export const PlainPhone: Story = { render: () => <PlainDemo initial={PHOTOS} width={343} /> };

/** One photo uploading: the tile shows progress and its remove button cancels. */
export const PlainUploading: Story = {
  render: () => <PlainDemo initial={[PHOTOS[0], { id: 'u', url: '', status: 'uploading', isPrimary: false, progress: 45 }]} min={3} />,
};

/** Below the minimum: the count line is `warningText`. */
export const PlainBelowMinimum: Story = { render: () => <PlainDemo initial={[PHOTOS[0]]} /> };

/** Below the minimum after submitting: the count line is `errorDark`. */
export const PlainBelowMinimumSubmitted: Story = { render: () => <PlainDemo initial={[PHOTOS[0]]} submitted /> };

/** A failed tile. */
export const PlainFailed: Story = {
  render: () => <PlainDemo initial={[PHOTOS[0], PHOTOS[1], { id: 'f', url: '', status: 'error', isPrimary: false }]} />,
};

/** Full: the Add tile goes. */
export const PlainFull: Story = { render: () => <PlainDemo initial={PHOTOS} max={4} /> };

/** Empty: only the Add tile. */
export const PlainEmpty: Story = { render: () => <PlainDemo initial={[]} /> };
// ---------------------------------------------------------------- banner and logo
const bannerImage = { id: 'bn', url: 'https://placehold.co/1200x300/C9D8C5/1A1A18?text=banner', status: 'done' as const, isPrimary: true };
const bannerArgs = { variant: 'banner' as const, onAdd: () => {}, onRemove: () => {}, sizeHint: '1200 × 300', actionLabel: 'Change banner' };

export const BannerEmpty: StoryObj<typeof ImageUploader> = { args: { ...bannerArgs, images: [] }, decorators: [(S) => <div style={{ width: 520 }}><S /></div>] };
export const BannerFilled: StoryObj<typeof ImageUploader> = { args: { ...bannerArgs, images: [bannerImage], alt: 'Shop banner' }, decorators: [(S) => <div style={{ width: 520 }}><S /></div>] };
export const BannerUploading: StoryObj<typeof ImageUploader> = { args: { ...bannerArgs, images: [{ ...bannerImage, status: 'uploading' }] }, decorators: [(S) => <div style={{ width: 520 }}><S /></div>] };
export const BannerFailed: StoryObj<typeof ImageUploader> = { args: { ...bannerArgs, images: [{ ...bannerImage, status: 'error' }], onRetry: () => {}, retryLabel: 'Try again' }, decorators: [(S) => <div style={{ width: 520 }}><S /></div>] };
export const LogoInitials: StoryObj<typeof ImageUploader> = { args: { variant: 'logo', images: [], onAdd: () => {}, onRemove: () => {}, actionLabel: 'Change logo', fallback: { initials: 'CS', tone: 'earth' } } };
export const LogoImage: StoryObj<typeof ImageUploader> = { args: { variant: 'logo', images: [{ ...bannerImage, url: 'https://placehold.co/144/E8E6DF/6B6B65?text=logo' }], onAdd: () => {}, onRemove: () => {}, actionLabel: 'Change logo', alt: 'Corner Stall logo' } };
/** The store page's pictures as chosen: the logo beside the banner. */
export const ChosenStoreSection: StoryObj<typeof ImageUploader> = {
  render: () => (
    <div style={{ width: 640, display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 16, alignItems: 'start' }}>
      <ImageUploader variant="logo" images={[]} onAdd={() => {}} onRemove={() => {}} actionLabel="Change logo" fallback={{ initials: 'CS', tone: 'earth' }} />
      <ImageUploader variant="banner" images={[bannerImage]} onAdd={() => {}} onRemove={() => {}} sizeHint="1200 × 300" actionLabel="Change banner" alt="Shop banner" />
    </div>
  ),
};

/** The chosen review and return photo row (`rv-photos` A, `nr-return-new` A): 72 px round photos, a percent tile while uploading, an icon-only Add tile. */
export const ChosenRoundRow: Story = {
  render: () => <PlainDemo round min={0} max={5} width={638} initial={[PHOTOS[0], PHOTOS[1], { id: 'u', url: '', status: 'uploading', isPrimary: false, progress: 62 }]} />,
};
