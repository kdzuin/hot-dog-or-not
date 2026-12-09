import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'
import { Tokens } from './Tokens'

const meta = preview.meta({ component: Tokens })

export const Colors = meta.story({
  args: { section: 'colors' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('--color-hotdog')).toBeVisible()
    await expect(canvas.getByText('--color-error')).toBeVisible()
  },
})

export const Typography = meta.story({ args: { section: 'typography' } })

export const Shape = meta.story({ args: { section: 'shape' } })

export const Semantics = meta.story({
  args: { section: 'semantics' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Hot Dog')).toBeVisible()
    await expect(canvas.getByText('Not Hot Dog')).toBeVisible()
    await expect(canvas.getByRole('alert')).toHaveTextContent('Error')
  },
})
