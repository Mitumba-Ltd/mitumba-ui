// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { axe, toHaveNoViolations } from 'jest-axe';
import { MitumbaThemeProvider } from '../../../theme';
import * as ui from '../../../index';
import { ImageUploader } from './ImageUploader';
import { LinkRow } from '../LinkRow';
import type { ImageUploaderProps, UploadedImage } from './ImageUploader.types';

expect.extend(toHaveNoViolations);
afterEach(() => { cleanup(); vi.useRealTimers(); });

const done: UploadedImage = { id: 'b1', url: 'https://example.test/banner.jpg', status: 'done', isPrimary: true };
const view = (props: Partial<ImageUploaderProps> = {}) => render(
  <MitumbaThemeProvider>
    <ImageUploader images={[]} onAdd={() => {}} onRemove={() => {}} variant="banner" {...props} />
  </MitumbaThemeProvider>,
);

describe('ImageUploader banner and logo', () => {
  it('names the banner action with the target and the recommended size', () => {
    view({ sizeHint: '1200 × 300', actionLabel: 'Change banner' });
    expect(screen.getByRole('button', { name: 'Change banner, recommended 1200 × 300' })).toBeInTheDocument();
    expect(screen.getByText('1200 × 300')).toBeInTheDocument();
  });

  it('uses the height on screen and shows the image when there is one', () => {
    const { container } = view({ images: [done], displayHeight: 120, alt: 'Shop banner' });
    expect(screen.getByAltText('Shop banner')).toHaveAttribute('src', done.url);
    expect((container.firstChild as HTMLElement)).toHaveStyle({ height: '120px' });
  });

  it('opens the picker from the action and passes only the first chosen file to onAdd', () => {
    const onAdd = vi.fn();
    view({ onAdd, actionLabel: 'Change banner' });
    const input = screen.getByTestId('file-input') as HTMLInputElement;
    const click = vi.spyOn(input, 'click');
    fireEvent.click(screen.getByRole('button', { name: /Change banner/ }));
    expect(click).toHaveBeenCalled();
    const a = new File(['a'], 'a.png', { type: 'image/png' });
    const b = new File(['b'], 'b.png', { type: 'image/png' });
    fireEvent.change(input, { target: { files: [a, b] } });
    expect(onAdd).toHaveBeenCalledWith([a]);
  });

  it('takes a dropped image', () => {
    const onAdd = vi.fn();
    const { container } = view({ onAdd });
    const file = new File(['a'], 'a.png', { type: 'image/png' });
    fireEvent.drop(container.firstChild as HTMLElement, { dataTransfer: { files: [file] } });
    expect(onAdd).toHaveBeenCalledWith([file]);
  });

  it('shows a retry label and calls onRetry when the upload failed', () => {
    const onRetry = vi.fn();
    view({ images: [{ ...done, status: 'error' }], onRetry, retryLabel: 'Try again', actionLabel: 'Change banner' });
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledWith('b1');
  });

  it('disables the action while uploading', () => {
    view({ images: [{ ...done, status: 'uploading' }], actionLabel: 'Change banner' });
    expect(screen.getByRole('button', { name: /Change banner/ })).toBeDisabled();
  });

  it('draws the logo with initials until an image exists, and the action below', () => {
    view({ variant: 'logo', fallback: { initials: 'CS', tone: 'earth' }, actionLabel: 'Change logo' });
    expect(screen.getByText('CS')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Change logo' })).toBeInTheDocument();
  });

  it('draws an uploaded logo as an image with the given alt', () => {
    view({ variant: 'logo', images: [{ ...done, url: 'https://example.test/logo.png' }], alt: 'Corner Stall logo' });
    expect(screen.getByAltText('Corner Stall logo')).toHaveAttribute('src', 'https://example.test/logo.png');
  });

  it('leaves the other variants unchanged', () => {
    render(<MitumbaThemeProvider><ImageUploader images={[done]} onAdd={() => {}} onRemove={() => {}} /></MitumbaThemeProvider>);
    expect(screen.getByAltText('Photo 1')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const a = view({ images: [done], alt: 'Banner', sizeHint: '1200 × 300', actionLabel: 'Change banner' });
    expect(await axe(a.container)).toHaveNoViolations();
    a.unmount();
    const b = view({ variant: 'logo', fallback: { initials: 'CS' }, actionLabel: 'Change logo' });
    expect(await axe(b.container)).toHaveNoViolations();
  });
});

describe('LinkRow', () => {
  it('shows the link without its scheme and says Copied for two seconds', () => {
    vi.useFakeTimers();
    const onCopy = vi.fn();
    render(<MitumbaThemeProvider><LinkRow url="https://mitumba.shop/corner-stall" onCopy={onCopy} /></MitumbaThemeProvider>);
    expect(screen.getByText('mitumba.shop/corner-stall')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Copy link' }));
    expect(onCopy).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Copied');
    act(() => { vi.advanceTimersByTime(2000); });
    expect(screen.getByRole('button', { name: 'Copy link' })).toBeInTheDocument();
  });

  it('has no axe violations and is exported from the package entry', async () => {
    const { container } = render(<MitumbaThemeProvider><LinkRow url="mitumba.shop/x" onCopy={() => {}} /></MitumbaThemeProvider>);
    expect(await axe(container)).toHaveNoViolations();
    expect(ui.LinkRow).toBe(LinkRow);
  });
});
