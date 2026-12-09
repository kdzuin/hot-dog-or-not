import { expect, fn } from 'storybook/test'
import preview from '../../.storybook/preview'
import { InspectionOutcome } from './InspectionOutcome'

const image = new File(['x'], 'lunch.png', { type: 'image/png' })

const record = {
  inspectionId: '3f2a9c1e-7b4d-4e8a-9c21-5d6f0a1b2c3d',
  timestamp: '2026-12-09T10:15:00.000Z',
  verdict: 'Hot Dog' as const,
  confidence: 0.93,
  classifierVersion: 'mock-1.0.0',
  imageHash: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
}

const meta = preview.meta({
  component: InspectionOutcome,
  args: {
    state: { status: 'inspecting', image },
    onRetry: fn(),
    onReset: fn(),
    onExport: fn(),
  },
})

export const Inspecting = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Inspecting lunch.png')
    await expect(canvas.queryByRole('button', { name: 'Inspect another' })).toBeNull()
  },
})

export const Verdict = meta.story({
  args: { state: { status: 'verdict', image, record } },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { name: 'Hot Dog' })).toBeVisible()
    await expect(canvas.getByText(record.inspectionId)).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Inspect another' }))
    await expect(args.onReset).toHaveBeenCalled()
  },
})

export const NotHotDogLowConfidence = meta.story({
  args: {
    state: {
      status: 'verdict',
      image,
      record: { ...record, verdict: 'Not Hot Dog', confidence: 0.7 },
    },
  },
})

export const ErrorState = meta.story({
  name: 'Error',
  args: {
    state: {
      status: 'error',
      image,
      error: { code: 'failure', message: 'The Classifier is not available.' },
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('The Classifier is not available.')
    await userEvent.click(canvas.getByRole('button', { name: 'Retry' }))
    await expect(args.onRetry).toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('button', { name: 'Inspect another' }))
    await expect(args.onReset).toHaveBeenCalled()
  },
})

export const UnsupportedFile = meta.story({
  args: {
    state: {
      status: 'error',
      image,
      error: { code: 'unsupported-file', message: 'The file is not an Image.' },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('The file is not an Image.')
    await expect(canvas.queryByRole('button', { name: 'Retry' })).toBeNull()
  },
})

export const Mobile = meta.story({
  args: { state: { status: 'verdict', image, record } },
  globals: { viewport: { value: 'mobile' } },
})
