import { expect, fn, within } from 'storybook/test'
import preview from '../../.storybook/preview'
import { SEED_ENTRIES } from '@/history'
import { HistoryList } from './HistoryList'

const meta = preview.meta({
  component: HistoryList,
  args: { state: { status: 'loaded', entries: SEED_ENTRIES }, onOpen: fn(), onRetry: fn() },
})

export const Desktop = meta.story({
  globals: { viewport: { value: 'desktop', isRotated: false } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('table')).toBeVisible()
    await expect(canvas.getByRole('columnheader', { name: 'Operator' })).toBeVisible()
    await expect(within(canvas.getByRole('table')).getByText('Low confidence')).toBeVisible()
  },
})

export const Mobile = meta.story({
  globals: { viewport: { value: 'mobile' } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('table')).toBeNull()
    await expect(canvas.getAllByRole('listitem')).toHaveLength(SEED_ENTRIES.length)
  },
})

export const Empty = meta.story({
  args: { state: { status: 'loaded', entries: [] } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No Inspections yet.')).toBeVisible()
  },
})

export const Loading = meta.story({
  args: { state: { status: 'loading' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Loading History')
  },
})

export const ErrorState = meta.story({
  name: 'Error',
  args: { state: { status: 'error', message: 'The History could not load.' } },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('The History could not load.')
    await userEvent.click(canvas.getByRole('button', { name: 'Try again' }))
    await expect(args.onRetry).toHaveBeenCalled()
  },
})

// Test only: hidden from the sidebar and docs.
export const OpensAnEntry = meta.story({
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvas, userEvent }) => {
    const entry = SEED_ENTRIES[1]
    await userEvent.click(canvas.getByRole('button', { name: new RegExp(entry.inspectionId) }))
    await expect(args.onOpen).toHaveBeenCalledWith(entry)
  },
})
