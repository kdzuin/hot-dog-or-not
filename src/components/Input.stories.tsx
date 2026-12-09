import { expect } from 'storybook/test'
import preview from '../../.storybook/preview'
import { Input } from './Input'

const meta = preview.meta({
  component: Input,
  args: { label: 'Email', placeholder: 'you@example.com' },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Email')
    await userEvent.type(input, 'ada@example.com')
    await expect(input).toHaveValue('ada@example.com')
  },
})

export const WithError = meta.story({
  args: { error: 'Enter a valid email address' },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(input).toHaveAccessibleDescription('Enter a valid email address')
  },
})
export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Email' })).toBeDisabled()
  },
})
