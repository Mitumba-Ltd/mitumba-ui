// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { ImageUploader } from './ImageUploader'
import type { ImageUploaderProps, UploadedImage } from './ImageUploader.types'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })

// jsdom has no PointerEvent: a MouseEvent that carries pointerType is enough for these handlers.
if (!('PointerEvent' in window)) {
  class PointerEventShim extends MouseEvent {
    pointerType: string

    constructor(type: string, init: MouseEventInit & { pointerType?: string } = {}) {
      super(type, init)
      this.pointerType = init.pointerType ?? 'mouse'
    }
  }
  Object.defineProperty(window, 'PointerEvent', { value: PointerEventShim, configurable: true })
}
afterEach(() => cleanup())

const photo = (id: string, extra: Partial<UploadedImage> = {}): UploadedImage => ({
  id,
  url: `https://example.test/${id}.jpg`,
  status: 'done',
  isPrimary: false,
  ...extra,
})
const three = [photo('a'), photo('b'), photo('c')]
const zone = { title: 'Drop photos here', hint: 'or choose from your device · up to 8 photos', buttonLabel: 'Choose photos' }

const setup = (props: Partial<ImageUploaderProps> = {}) => {
  const handlers = { onAdd: vi.fn(), onRemove: vi.fn(), onReorder: vi.fn(), onRetry: vi.fn(), onReject: vi.fn() }
  const utils = render(
    <MitumbaThemeProvider>
      <ImageUploader variant="cover" images={three} tip="Daylight and a plain background." {...handlers} {...props} />
    </MitumbaThemeProvider>,
  )
  return { ...utils, ...handlers }
}

const names = () => screen.getAllByRole('listitem').map((li) => li.getAttribute('aria-label')).filter(Boolean)

describe('ImageUploader cover', () => {
  it('shows the drop zone when there are no photos and it opens the picker', () => {
    const { container, onAdd } = setup({ images: [], dropZone: zone })
    expect(screen.getByText('Drop photos here')).toBeInTheDocument()
    expect(screen.queryByRole('list')).toBeNull()
    const input = container.querySelector('input[type="file"]') as HTMLInputElement
    const click = vi.spyOn(input, 'click')
    fireEvent.click(screen.getByRole('button', { name: 'Choose photos' }))
    expect(click).toHaveBeenCalledTimes(1)
    const file = new File(['x'], 'x.jpg', { type: 'image/jpeg' })
    fireEvent.drop(screen.getByTestId('photo-drop-zone'), { dataTransfer: { files: [file] } })
    expect(onAdd).toHaveBeenCalledWith([file])
  })

  it('marks the zone while a file is dragged over it', () => {
    setup({ images: [], dropZone: zone })
    const zoneEl = screen.getByTestId('photo-drop-zone')
    fireEvent.dragOver(zoneEl)
    expect(zoneEl).toHaveAttribute('data-over', 'true')
    fireEvent.dragLeave(zoneEl)
    expect(zoneEl).not.toHaveAttribute('data-over')
  })

  it('shows only the add tile with no photos and no drop zone', () => {
    setup({ images: [] })
    expect(screen.getByRole('button', { name: 'Add photo' })).toBeInTheDocument()
  })

  it('names every photo by its place and the first as the cover', () => {
    setup()
    expect(names()).toEqual(['Photo 1 of 3, cover', 'Photo 2 of 3', 'Photo 3 of 3'])
    expect(screen.getAllByText('Cover')).toHaveLength(1)
  })

  it('removes a photo from its own labelled button', () => {
    const { onRemove } = setup()
    fireEvent.click(screen.getByRole('button', { name: 'Remove photo 2' }))
    expect(onRemove).toHaveBeenCalledWith('b')
  })

  it('draws the add tile with a custom label and the tip', () => {
    setup({ addLabel: 'Add a photo' })
    expect(screen.getByRole('button', { name: 'Add a photo' })).toBeInTheDocument()
    expect(screen.getByText('Daylight and a plain background.')).toBeInTheDocument()
  })

  it('hides the add tile at the maximum, and refuses the files that do not fit', () => {
    const eight = Array.from({ length: 8 }, (_, i) => photo(`p${i}`))
    const { rerender, onAdd, onReject, container } = setup({ images: eight })
    expect(screen.queryByRole('button', { name: 'Add photo' })).toBeNull()
    rerender(
      <MitumbaThemeProvider>
        <ImageUploader variant="cover" images={eight.slice(0, 7)} onAdd={onAdd} onRemove={vi.fn()} onReject={onReject} />
      </MitumbaThemeProvider>,
    )
    const files = [1, 2, 3].map((n) => new File(['x'], `${n}.jpg`, { type: 'image/jpeg' }))
    const input = container.querySelector('input[type="file"]') as HTMLInputElement
    fireEvent.change(input, { target: { files } })
    expect(onAdd).toHaveBeenCalledWith([files[0]])
    expect(onReject).toHaveBeenCalledWith([files[1], files[2]])
  })

  it('honours maxImages', () => {
    setup({ maxImages: 3 })
    expect(screen.queryByRole('button', { name: 'Add photo' })).toBeNull()
  })

  it('shows uploading tiles dimmed with a bar, and says so in the name', () => {
    setup({ images: [photo('a'), photo('b', { status: 'uploading', progress: 40 })] })
    expect(names()[1]).toBe('Photo 2 of 2, uploading')
  })

  it('shows a failed tile with a retry button in place of remove', () => {
    const { onRetry } = setup({ images: [photo('a'), photo('b', { status: 'error' })] })
    expect(names()[1]).toBe('Photo 2 of 2, upload failed')
    expect(screen.queryByRole('button', { name: 'Remove photo 2' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Retry photo 2' }))
    expect(onRetry).toHaveBeenCalledWith('b')
  })

  it('removes a failed tile with Delete from the keyboard', () => {
    const { onRemove } = setup({ images: [photo('a'), photo('b', { status: 'error' })] })
    fireEvent.keyDown(screen.getAllByRole('listitem')[1], { key: 'Delete' })
    expect(onRemove).toHaveBeenCalledWith('b')
  })

  describe('keyboard reorder', () => {
    const status = () => screen.getByRole('status')

    it('lifts with Space, moves with arrows, drops with Space and calls onReorder once', () => {
      const { onReorder } = setup()
      const second = screen.getAllByRole('listitem')[1]
      second.focus()
      fireEvent.keyDown(second, { key: ' ' })
      expect(status()).toHaveTextContent('Photo 2 lifted')
      fireEvent.keyDown(second, { key: 'ArrowLeft' })
      expect(status()).toHaveTextContent('moved to position 1, now the cover')
      expect(names()).toEqual(['Photo 1 of 3, cover', 'Photo 2 of 3', 'Photo 3 of 3'])
      expect(screen.getAllByRole('listitem')[0]).toHaveAttribute('data-held', 'true')
      expect(onReorder).not.toHaveBeenCalled()
      fireEvent.keyDown(screen.getAllByRole('listitem')[0], { key: ' ' })
      expect(status()).toHaveTextContent('dropped')
      expect(onReorder).toHaveBeenCalledTimes(1)
      expect(onReorder).toHaveBeenCalledWith(['b', 'a', 'c'])
    })

    it('moves later with the right and down arrows and stops at the end', () => {
      const { onReorder } = setup()
      const first = screen.getAllByRole('listitem')[0]
      fireEvent.keyDown(first, { key: 'Enter' })
      fireEvent.keyDown(first, { key: 'ArrowRight' })
      fireEvent.keyDown(screen.getAllByRole('listitem')[1], { key: 'ArrowDown' })
      fireEvent.keyDown(screen.getAllByRole('listitem')[2], { key: 'ArrowRight' })
      expect(status()).toHaveTextContent('moved to position 3')
      fireEvent.keyDown(screen.getAllByRole('listitem')[2], { key: ' ' })
      expect(onReorder).toHaveBeenCalledWith(['b', 'c', 'a'])
    })

    it('cancels with Escape and calls nothing', () => {
      const { onReorder } = setup()
      const second = screen.getAllByRole('listitem')[1]
      fireEvent.keyDown(second, { key: ' ' })
      fireEvent.keyDown(second, { key: 'ArrowLeft' })
      fireEvent.keyDown(screen.getAllByRole('listitem')[0], { key: 'Escape' })
      expect(status()).toHaveTextContent('move cancelled')
      expect(onReorder).not.toHaveBeenCalled()
      expect(screen.getAllByRole('listitem')[0]).toHaveAttribute('aria-label', 'Photo 1 of 3, cover')
      expect(screen.getAllByRole('listitem')[0]).not.toHaveAttribute('data-held')
    })

    it('does not call onReorder when dropped where it started', () => {
      const { onReorder } = setup()
      const second = screen.getAllByRole('listitem')[1]
      fireEvent.keyDown(second, { key: ' ' })
      fireEvent.keyDown(second, { key: ' ' })
      expect(onReorder).not.toHaveBeenCalled()
    })

    it('does not lift without an onReorder', () => {
      setup({ onReorder: undefined })
      const second = screen.getAllByRole('listitem')[1]
      fireEvent.keyDown(second, { key: ' ' })
      expect(second).not.toHaveAttribute('data-held')
    })

    it('does not lift when Space is pressed on the remove button', () => {
      setup()
      const remove = screen.getByRole('button', { name: 'Remove photo 2' })
      fireEvent.keyDown(remove, { key: ' ' })
      expect(screen.getAllByRole('listitem')[1]).not.toHaveAttribute('data-held')
    })
  })

  describe('pointer reorder', () => {
    const rect = (i: number) => ({ left: i * 100, right: i * 100 + 90, top: 0, bottom: 130, width: 90, height: 130, x: i * 100, y: 0, toJSON: () => ({}) })

    it('drags the first photo onto the third and drops once', () => {
      const { onReorder } = setup()
      const lis = screen.getAllByRole('listitem')
      lis.slice(0, 3).forEach((li, i) => vi.spyOn(li, 'getBoundingClientRect').mockReturnValue(rect(i) as DOMRect))
      fireEvent.pointerDown(lis[0], { button: 0, pointerType: 'mouse', clientX: 10, clientY: 10 })
      fireEvent.pointerMove(lis[0], { pointerType: 'mouse', clientX: 40, clientY: 10 })
      fireEvent.pointerMove(lis[0], { pointerType: 'mouse', clientX: 230, clientY: 10 })
      expect(screen.getByRole('status')).toHaveTextContent('moved to position 3')
      fireEvent.pointerUp(lis[0], { pointerType: 'mouse' })
      expect(onReorder).toHaveBeenCalledTimes(1)
      expect(onReorder).toHaveBeenCalledWith(['b', 'c', 'a'])
    })

    it('treats a small movement as a click, not a drag', () => {
      const { onReorder } = setup()
      const lis = screen.getAllByRole('listitem')
      fireEvent.pointerDown(lis[0], { button: 0, pointerType: 'mouse', clientX: 10, clientY: 10 })
      fireEvent.pointerMove(lis[0], { pointerType: 'mouse', clientX: 11, clientY: 10 })
      fireEvent.pointerUp(lis[0], { pointerType: 'mouse' })
      expect(onReorder).not.toHaveBeenCalled()
    })

    it('lifts a touch after a long press', () => {
      vi.useFakeTimers()
      try {
        const { onReorder } = setup()
        const lis = screen.getAllByRole('listitem')
        lis.slice(0, 3).forEach((li, i) => vi.spyOn(li, 'getBoundingClientRect').mockReturnValue(rect(i) as DOMRect))
        fireEvent.pointerDown(lis[2], { button: 0, pointerType: 'touch', clientX: 210, clientY: 10 })
        act(() => { vi.advanceTimersByTime(350) })
        fireEvent.pointerMove(lis[2], { pointerType: 'touch', clientX: 5, clientY: 10 })
        fireEvent.pointerUp(lis[2], { pointerType: 'touch' })
        expect(onReorder).toHaveBeenCalledWith(['c', 'a', 'b'])
      } finally {
        vi.useRealTimers()
      }
    })

    it('treats a touch that moves before the long press as a scroll', () => {
      vi.useFakeTimers()
      try {
        const { onReorder } = setup()
        const lis = screen.getAllByRole('listitem')
        fireEvent.pointerDown(lis[2], { button: 0, pointerType: 'touch', clientX: 210, clientY: 10 })
        fireEvent.pointerMove(lis[2], { pointerType: 'touch', clientX: 210, clientY: 60 })
        act(() => { vi.advanceTimersByTime(500) })
        fireEvent.pointerUp(lis[2], { pointerType: 'touch' })
        expect(onReorder).not.toHaveBeenCalled()
      } finally {
        vi.useRealTimers()
      }
    })
  })

  it('has no axe violations: drop zone, grid, uploading and failed', async () => {
    const { container, rerender, onAdd, onRemove } = setup({ images: [], dropZone: zone })
    expect(await axe(container)).toHaveNoViolations()
    rerender(
      <MitumbaThemeProvider>
        <ImageUploader
          variant="cover"
          images={[photo('a'), photo('b', { status: 'uploading', progress: 30 }), photo('c', { status: 'error' })]}
          onAdd={onAdd}
          onRemove={onRemove}
          onReorder={() => {}}
          onRetry={() => {}}
          tip="Daylight."
        />
      </MitumbaThemeProvider>,
    )
    expect(await axe(container)).toHaveNoViolations()
    expect(within(container).getAllByRole('listitem').length).toBeGreaterThan(3)
  })
})
