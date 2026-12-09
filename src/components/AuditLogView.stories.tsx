import { expect } from 'storybook/test'
import preview from '../../.storybook/preview'
import { seedEvents } from '@/audit'
import { AuditLogView } from './AuditLogView'

const meta = preview.meta({
  component: AuditLogView,
  args: { state: { status: 'loaded', events: seedEvents } },
})

export const Desktop = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('table')).toBeVisible()
    await expect(canvas.getAllByRole('row')).toHaveLength(seedEvents.length + 1)
    await expect(canvas.queryByRole('button', { name: /delete|edit/i })).toBeNull()
  },
})

export const Mobile = meta.story({
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('list', { name: 'Audit events' })).toBeVisible()
  },
})

export const FilterByAction = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.selectOptions(canvas.getByLabelText('Action'), 'Verdict issued')
    await expect(canvas.getAllByRole('row')).toHaveLength(2)
    await expect(canvas.getByRole('cell', { name: 'Verdict issued' })).toBeVisible()
  },
})

export const Empty = meta.story({
  args: { state: { status: 'loaded', events: [] } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No audit events.')).toBeVisible()
  },
})

export const Loading = meta.story({
  args: { state: { status: 'loading' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Loading the Audit Log')
  },
})

export const ErrorState = meta.story({
  name: 'Error',
  args: { state: { status: 'error', message: 'The Audit Log is not available.' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('Cannot load the Audit Log.')
  },
})
