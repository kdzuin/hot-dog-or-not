import { expect, fn } from 'storybook/test'
import preview from '../../.storybook/preview'
import { VerificationOutcome } from './VerificationOutcome'

const record = {
  inspectionId: '3f2a9c1e-7b4d-4e8a-9c21-5d6f0a1b2c3d',
  timestamp: '2026-12-09T10:15:00.000Z',
  verdict: 'Hot Dog' as const,
  confidence: 0.93,
  classifierVersion: 'mock-1.0.0',
  imageHash: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
}

const meta = preview.meta({
  component: VerificationOutcome,
  args: {
    state: { status: 'checking', inspectionId: record.inspectionId },
    onRetry: fn(),
    onExport: fn(),
  },
})

export const Checking = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Verifying')
  },
})

export const Verified = meta.story({
  args: { state: { status: 'verified', record } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Verified: this Inspection record is genuine/)).toBeVisible()
    await expect(canvas.getByText(record.imageHash)).toBeVisible()
  },
})

export const NotFound = meta.story({
  args: { state: { status: 'not-found', inspectionId: record.inspectionId } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Not found')).toBeVisible()
  },
})

export const ErrorState = meta.story({
  name: 'Error',
  args: {
    state: {
      status: 'error',
      inspectionId: record.inspectionId,
      message: 'The record service is not available.',
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('Verification failed')
    await userEvent.click(canvas.getByRole('button', { name: 'Try again' }))
    await expect(args.onRetry).toHaveBeenCalled()
  },
})
