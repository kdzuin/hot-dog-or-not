import { expect, fn, screen, waitFor } from 'storybook/test'
import preview from '../../.storybook/preview'
import { Combobox } from './Combobox'

const items = [
  { value: 'de', label: 'Germany' },
  { value: 'nl', label: 'Netherlands' },
  { value: 'pl', label: 'Poland' },
  { value: 'pt', label: 'Portugal' },
]

const meta = preview.meta({
  component: Combobox,
  args: { label: 'Country', placeholder: 'Search countries', items, onValueChange: fn() },
})

export const Default = meta.story()

export const FiltersAndSelects = meta.story({
  tags: ['!dev'],
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Country' })
    await userEvent.type(input, 'pol')
    // The popup is portalled outside the story canvas
    await userEvent.click(await screen.findByRole('option', { name: 'Poland' }))
    await expect(input).toHaveValue('Poland')
    await expect(args.onValueChange).toHaveBeenCalled()
  },
})

export const Selected = meta.story({ args: { defaultValue: items[1] } })

export const NoResults = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox'), 'zzz')
    const message = await screen.findByText('No results')
    await waitFor(() => expect(message).toBeVisible())
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Show options' })).toBeDisabled()
  },
})
