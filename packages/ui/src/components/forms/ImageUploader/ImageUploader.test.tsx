// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { MitumbaThemeProvider } from '../../../theme';
import { ImageUploader } from './ImageUploader';
import type { UploadedImage } from './ImageUploader.types';

afterEach(() => { cleanup(); });

const sampleImages: UploadedImage[] = [
  { id: '1', url: 'https://placehold.co/100', status: 'done', isPrimary: true },
  { id: '2', url: 'https://placehold.co/101', status: 'done', isPrimary: false },
];

const baseProps = {
  images: sampleImages,
  onAdd: vi.fn(),
  onRemove: vi.fn(),
  onReorder: vi.fn(),
};

describe('ImageUploader', () => {
  it('renders images in grid', () => {
    render(<MitumbaThemeProvider><ImageUploader {...baseProps} /></MitumbaThemeProvider>);
    expect(screen.getByAltText('Photo 1')).toBeInTheDocument();
    expect(screen.getByAltText('Photo 2')).toBeInTheDocument();
  });

  it('shows cover badge on first image', () => {
    render(<MitumbaThemeProvider><ImageUploader {...baseProps} /></MitumbaThemeProvider>);
    expect(screen.getByText('Cover')).toBeInTheDocument();
  });

  it('calls onRemove when remove button clicked', () => {
    render(<MitumbaThemeProvider><ImageUploader {...baseProps} /></MitumbaThemeProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'Remove photo 1' }));
    expect(baseProps.onRemove).toHaveBeenCalledWith('1');
  });

  it('shows upload progress for uploading images', () => {
    const images: UploadedImage[] = [{ id: '1', url: 'https://placehold.co/100', status: 'uploading', isPrimary: true }];
    render(<MitumbaThemeProvider><ImageUploader {...baseProps} images={images} /></MitumbaThemeProvider>);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('renders single variant with hint text', () => {
    render(<MitumbaThemeProvider><ImageUploader {...baseProps} images={[]} variant="single" hint="Upload logo" /></MitumbaThemeProvider>);
    expect(screen.getByText('Upload logo')).toBeInTheDocument();
  });
});

describe('ImageUploader variant="files"', () => {
  const files: UploadedImage[] = [
    { id: 'a', url: '', status: 'done', isPrimary: false, name: 'id-front.jpg', sizeLabel: '1.2 MB', mimeType: 'image/jpeg' },
    { id: 'b', url: '', status: 'uploading', isPrimary: false, name: 'id-back.pdf', progress: 64, mimeType: 'application/pdf' },
  ];
  const ui = (over: Partial<React.ComponentProps<typeof ImageUploader>> = {}) => (
    <MitumbaThemeProvider>
      <ImageUploader
        images={over.images ?? files}
        onAdd={over.onAdd ?? vi.fn()}
        onRemove={over.onRemove ?? vi.fn()}
        onRetry={over.onRetry}
        variant="files"
        maxImages={over.maxImages ?? 5}
        hint={over.hint}
        maxReachedMessage={over.maxReachedMessage}
        removeLabel={over.removeLabel}
        addLabel={over.addLabel}
      />
    </MitumbaThemeProvider>
  );

  it('lists the files as a ul with name and size', () => {
    render(ui());
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('id-front.jpg')).toBeInTheDocument();
    expect(screen.getByText('1.2 MB')).toBeInTheDocument();
  });

  it('draws image and PDF icons by type', () => {
    render(ui());
    expect(screen.getByText('image')).toBeInTheDocument();
    expect(screen.getByText('picture_as_pdf')).toBeInTheDocument();
  });

  it('shows a progress bar with a value and the file name, and the percentage', () => {
    render(ui());
    const bar = screen.getByRole('progressbar', { name: 'id-back.pdf' });
    expect(bar).toHaveAttribute('aria-valuenow', '64');
    expect(screen.getByText('64%')).toBeInTheDocument();
  });

  it('names each remove button after its file and calls onRemove', () => {
    const onRemove = vi.fn();
    render(ui({ onRemove }));
    fireEvent.click(screen.getByRole('button', { name: 'Remove id-front.jpg' }));
    expect(onRemove).toHaveBeenCalledWith('a');
    expect(screen.queryByRole('button', { name: 'Remove id-back.pdf' })).not.toBeInTheDocument();
  });

  it('takes a custom remove label', () => {
    render(ui({ removeLabel: 'Delete {name}' }));
    expect(screen.getByRole('button', { name: 'Delete id-front.jpg' })).toBeInTheDocument();
  });

  it('opens the file picker from the add row and passes the chosen files to onAdd', () => {
    const onAdd = vi.fn();
    const { container } = render(ui({ onAdd }));
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    expect(input).toHaveAttribute('accept', 'image/*,application/pdf');
    const click = vi.spyOn(input, 'click');
    fireEvent.click(screen.getByRole('button', { name: 'Add a photo or PDF' }));
    expect(click).toHaveBeenCalled();
    const file = new File(['x'], 'a.png', { type: 'image/png' });
    fireEvent.change(input, { target: { files: [file] } });
    expect(onAdd).toHaveBeenCalledWith([file]);
  });

  it('takes files dropped on the add row', () => {
    const onAdd = vi.fn();
    render(ui({ onAdd }));
    const file = new File(['x'], 'a.pdf', { type: 'application/pdf' });
    fireEvent.drop(screen.getByRole('button', { name: 'Add a photo or PDF' }), { dataTransfer: { files: [file] } });
    expect(onAdd).toHaveBeenCalledWith([file]);
  });

  it('shows the hint under the list', () => {
    render(ui({ hint: 'Up to 5 files.' }));
    expect(screen.getByText('Up to 5 files.')).toBeInTheDocument();
  });

  it('hides the add row and shows the message at the limit', () => {
    render(ui({ maxImages: 2, maxReachedMessage: 'You can send up to 2 files.' }));
    expect(screen.queryByRole('button', { name: 'Add a photo or PDF' })).not.toBeInTheDocument();
    expect(screen.getByText('You can send up to 2 files.')).toBeInTheDocument();
  });

  it('refuses files beyond the limit with the message', () => {
    const onAdd = vi.fn();
    const { container } = render(ui({ onAdd, maxImages: 3, maxReachedMessage: 'Too many files.' }));
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const f1 = new File(['1'], '1.png', { type: 'image/png' });
    const f2 = new File(['2'], '2.png', { type: 'image/png' });
    fireEvent.change(input, { target: { files: [f1, f2] } });
    expect(onAdd).toHaveBeenCalledWith([f1]);
    expect(screen.getByText('Too many files.')).toBeInTheDocument();
  });

  it('draws a failed row with its message and a Retry beside remove', () => {
    const onRetry = vi.fn();
    const failed: UploadedImage[] = [{ id: 'c', url: '', status: 'error', isPrimary: false, name: 'scan.jpg', errorMessage: 'Upload failed' }];
    render(ui({ images: failed, onRetry }));
    expect(screen.getByText('Upload failed')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(onRetry).toHaveBeenCalledWith('c');
    expect(screen.getByRole('button', { name: 'Remove scan.jpg' })).toBeInTheDocument();
  });

  it('announces a finished upload politely', () => {
    const { rerender } = render(ui());
    const done = files.map((f) => (f.id === 'b' ? { ...f, status: 'done' as const, sizeLabel: '2 MB' } : f));
    rerender(ui({ images: done }));
    expect(screen.getByRole('status')).toHaveTextContent('id-back.pdf uploaded');
  });

  it('keeps the grid variant working without onReorder', () => {
    render(<MitumbaThemeProvider><ImageUploader images={sampleImages} onAdd={vi.fn()} onRemove={vi.fn()} /></MitumbaThemeProvider>);
    expect(screen.getByAltText('Photo 1')).toBeInTheDocument();
  });
});