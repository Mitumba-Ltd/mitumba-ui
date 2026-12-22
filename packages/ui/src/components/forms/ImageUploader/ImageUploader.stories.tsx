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