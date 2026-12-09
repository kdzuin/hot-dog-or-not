import { expect, fn } from 'storybook/test'
import preview from '../../.storybook/preview'
import { InspectionIdForm } from './InspectionIdForm'

const id = '3f2a9c1e-7b4d-4e8a-9c21-5d6f0a1b2c3d'

const meta = preview.meta({
  component: InspectionIdForm,
  args: { onSubmit: fn() },
})

export const Empty = meta.story({})

export const Prefilled = meta.story({
  args: { defaultValue: id },
})

export const Disabled = meta.story({
  args: { defaultValue: id, disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Verify' })).toBeDisabled()
  },
})

export const TrimsPastedSpaces = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Inspection ID'), `  ${id.toUpperCase()}  `)
    await userEvent.click(canvas.getByRole('button', { name: 'Verify' }))
    await expect(args.onSubmit).toHaveBeenCalledWith(id)
  },
})

export const InvalidFormat = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Inspection ID'), 'not-an-id')
    await userEvent.click(canvas.getByRole('button', { name: 'Verify' }))
    await expect(canvas.getByText(/Enter an Inspection ID in the format/)).toBeVisible()
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
})
