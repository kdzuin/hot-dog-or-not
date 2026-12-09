import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../.storybook/preview'
import { MAX_IMAGE_BYTES } from '@/lib/validateImage'
import { ImageUpload } from './ImageUpload'

// A 1×1 PNG, so the preview thumbnail renders a real Image.
const PNG_BYTES = Uint8Array.from(
  atob(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  ),
  (char) => char.charCodeAt(0),
)
const hotDog = () => new File([PNG_BYTES], 'hot-dog.png', { type: 'image/png' })
const tooLarge = () =>
  new File([new Uint8Array(MAX_IMAGE_BYTES + 1)], 'huge.jpg', { type: 'image/jpeg' })
const heic = () => new File(['not decodable'], 'IMG_0001.HEIC', { type: '' })
const pdf = () => new File(['%PDF'], 'notes.pdf', { type: 'application/pdf' })

function drop(target: Element, file: File) {
  target.dispatchEvent(
    new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: withFiles(file) }),
  )
}

function withFiles(...files: File[]) {
  const data = new DataTransfer()
  files.forEach((file) => data.items.add(file))
  return data
}

const meta = preview.meta({ component: ImageUpload, args: { onSubmit: fn() } })

export const Empty = meta.story()

export const Mobile = meta.story({ globals: { viewport: { value: 'mobile' } } })

export const Preview = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Image file'), hotDog())
    await expect(await canvas.findByText('hot-dog.png')).toBeVisible()
    await expect(canvas.getByText('70 B')).toBeVisible()
  },
})

export const TooLarge = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Image file'), tooLarge())
    await expect(await canvas.findByRole('alert')).toHaveTextContent('File is larger than 10 MB')
  },
})

export const WrongType = meta.story({
  play: async ({ canvas }) => {
    // `userEvent.upload` drops files that miss `accept`, so drop the file instead.
    drop(canvas.getByRole('group', { name: 'Image drop zone' }), pdf())
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      'File type is not supported. Use JPEG, PNG, WebP, or HEIC',
    )
  },
})

// Test only: hidden from the sidebar and docs.
export const SubmitsTheImage = meta.story({
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Image file'), hotDog())
    await userEvent.click(await canvas.findByRole('button', { name: 'Submit' }))
    await expect(args.onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'hot-dog.png' }),
    )
  },
})

export const DropAddsImage = meta.story({
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvas }) => {
    drop(canvas.getByRole('group', { name: 'Image drop zone' }), hotDog())
    await expect(await canvas.findByText('hot-dog.png')).toBeVisible()
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
})

export const PasteAnywhereAddsImage = meta.story({
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas }) => {
    window.dispatchEvent(new ClipboardEvent('paste', { clipboardData: withFiles(hotDog()) }))
    await expect(await canvas.findByText('hot-dog.png')).toBeVisible()
  },
})

export const RemoveReturnsToDropZone = meta.story({
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Image file'), hotDog())
    await userEvent.click(await canvas.findByRole('button', { name: 'Remove' }))
    await expect(canvas.getByRole('group', { name: 'Image drop zone' })).toBeVisible()
    await expect(canvas.queryByText('hot-dog.png')).toBeNull()
  },
})

export const ReplaceKeepsPreviewOnError = meta.story({
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Image file'), hotDog())
    await userEvent.upload(canvas.getByLabelText('Image file'), tooLarge())
    await waitFor(() =>
      expect(canvas.getByRole('alert')).toHaveTextContent('File is larger than 10 MB'),
    )
    await expect(canvas.getByText('hot-dog.png')).toBeVisible()
  },
})

export const UndecodableThumbnail = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Image file'), heic())
    await expect(await canvas.findByText('IMG_0001.HEIC')).toBeVisible()
    await waitFor(() => expect(canvasElement.querySelector('img')).toBeNull())
  },
})

// Test only: hidden from the sidebar and docs.
export const DropOnPreviewReplacesImage = meta.story({
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Image file'), hotDog())
    drop(await canvas.findByText('hot-dog.png'), heic())
    await expect(await canvas.findByText('IMG_0001.HEIC')).toBeVisible()
  },
})
