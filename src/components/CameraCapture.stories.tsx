import { expect, fn, mocked, waitFor } from 'storybook/test'
import preview from '../../.storybook/preview'
import { mockPhoto } from '@/handover'
import { CameraCapture } from './CameraCapture'

const pdf = () => new File(['%PDF'], 'notes.pdf', { type: 'application/pdf' })

const meta = preview.meta({
  component: CameraCapture,
  args: { onSend: fn(async () => {}) },
  globals: { viewport: { value: 'mobile' } },
})

export const Empty = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Camera')).toHaveAttribute('capture', 'environment')
  },
})

export const Preview = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Camera'), mockPhoto())
    await expect(await canvas.findByRole('img', { name: 'Photo: phone-photo.png' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Retake' })).toBeVisible()
    await expect(args.onSend).not.toHaveBeenCalled()
  },
})

export const WrongType = meta.story({
  play: async ({ canvas }) => {
    // A camera app can still return a file outside `accept`.
    // `userEvent.upload` drops such files, so set the files directly.
    const input = canvas.getByLabelText<HTMLInputElement>('Camera')
    const data = new DataTransfer()
    data.items.add(pdf())
    input.files = data.files
    input.dispatchEvent(new Event('change', { bubbles: true }))
    await expect(await canvas.findByRole('alert')).toHaveTextContent('File type is not supported')
  },
})

export const UndecodablePreview = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    // Chrome cannot show HEIC, so the preview falls back to an icon.
    const heic = new File(['not decodable'], 'IMG_0001.HEIC', { type: 'image/heic' })
    await userEvent.upload(canvas.getByLabelText('Camera'), heic)
    await expect(await canvas.findByRole('button', { name: 'Send to desktop' })).toBeVisible()
    await waitFor(() => expect(canvasElement.querySelector('img')).toBeNull())
  },
})

// Test only: hidden from the sidebar and docs.
export const SendsThePhoto = meta.story({
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Camera'), mockPhoto())
    await userEvent.click(await canvas.findByRole('button', { name: 'Send to desktop' }))
    await expect(args.onSend).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'phone-photo.png' }),
    )
  },
})

const lostConnection = () => new Error('Connection to the desktop was lost')

export const Sending = meta.story({
  args: { onSend: fn(() => new Promise<void>(() => {})) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Camera'), mockPhoto())
    await userEvent.click(await canvas.findByRole('button', { name: 'Send to desktop' }))
    await expect(await canvas.findByRole('button', { name: 'Sending…' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Retake' })).toBeDisabled()
  },
})

export const Sent = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Camera'), mockPhoto())
    await userEvent.click(await canvas.findByRole('button', { name: 'Send to desktop' }))
    await expect(await canvas.findByRole('status')).toHaveTextContent('Photo sent')
    await expect(canvas.queryByRole('button')).toBeNull()
  },
})

export const SendError = meta.story({
  name: 'Send error',
  args: { onSend: fn(() => Promise.reject(lostConnection())) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Camera'), mockPhoto())
    await userEvent.click(await canvas.findByRole('button', { name: 'Send to desktop' }))
    await expect(await canvas.findByRole('alert')).toHaveTextContent('The photo was not sent')
    await expect(canvas.getByRole('button', { name: 'Try again' })).toBeEnabled()
    await expect(args.onSend).toHaveBeenCalledTimes(1)
  },
})

// Test only: hidden from the sidebar and docs.
export const RetryAfterError = meta.story({
  tags: ['!dev', '!autodocs'],
  // The first send fails. The retry succeeds.
  args: { onSend: fn(async () => {}) },
  beforeEach: ({ args }) => {
    let calls = 0
    mocked(args.onSend).mockImplementation(() =>
      ++calls === 1 ? Promise.reject(lostConnection()) : Promise.resolve(),
    )
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('Camera'), mockPhoto())
    await userEvent.click(await canvas.findByRole('button', { name: 'Send to desktop' }))
    await userEvent.click(await canvas.findByRole('button', { name: 'Try again' }))
    await expect(await canvas.findByRole('status')).toHaveTextContent('Photo sent')
    await expect(args.onSend).toHaveBeenCalledTimes(2)
  },
})
