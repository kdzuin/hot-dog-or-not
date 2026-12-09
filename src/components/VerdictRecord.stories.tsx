import { expect, fn } from 'storybook/test'
import preview from '../../.storybook/preview'
import { recordFileName, recordToJson, type InspectionRecord } from '@/inspection'
import { VerdictRecord } from './VerdictRecord'

const record: InspectionRecord = {
  inspectionId: '3f2a9c1e-7b4d-4e8a-9c21-5d6f0a1b2c3d',
  timestamp: '2026-12-09T10:15:00.000Z',
  verdict: 'Hot Dog',
  confidence: 0.93,
  classifierVersion: 'mock-1.0.0',
  imageHash: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
}

const meta = preview.meta({ component: VerdictRecord, args: { record, onExport: fn() } })

export const HotDog = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Hot Dog' })).toBeVisible()
    await expect(canvas.getByText('93%')).toBeVisible()
    await expect(canvas.queryByText('Low confidence')).toBeNull()
  },
})

export const NotHotDog = meta.story({
  args: { record: { ...record, verdict: 'Not Hot Dog', confidence: 0.88 } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Not Hot Dog' })).toBeVisible()
  },
})

export const LowConfidence = meta.story({
  args: { record: { ...record, confidence: 0.72 } },
  play: async ({ canvas }) => {
    // The Verdict stays; only a text flag qualifies it.
    await expect(canvas.getByRole('heading', { name: 'Hot Dog' })).toBeVisible()
    await expect(canvas.getByText('Low confidence')).toBeVisible()
  },
})

export const Mobile = meta.story({ globals: { viewport: { value: 'mobile' } } })

// Test only: hidden from the sidebar and docs.
export const ShowsTheInspectionRecord = meta.story({
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas }) => {
    await expect(canvas.getByText(record.inspectionId)).toBeVisible()
    await expect(canvas.getByText(record.classifierVersion)).toBeVisible()
    await expect(canvas.getByText(record.imageHash)).toBeVisible()
    await expect(canvas.getByRole('time')).toHaveAttribute('datetime', record.timestamp)
  },
})

// Test only: hidden from the sidebar and docs.
export const ExportsJson = meta.story({
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Export JSON' }))
    await expect(args.onExport).toHaveBeenCalledWith(recordToJson(record), recordFileName(record))
  },
})
