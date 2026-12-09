import { expect } from 'storybook/test'
import preview from '../../.storybook/preview'
import { setTheme } from '../lib/theme'
import { ThemeSwitch } from './ThemeSwitch'

const meta = preview.meta({
  component: ThemeSwitch,
  beforeEach() {
    setTheme('system')
    return () => setTheme('system')
  },
})

export const System = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'System theme' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  },
})

export const StoredDark = meta.story({
  beforeEach() {
    setTheme('dark')
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Dark theme' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  },
})

export const SelectsTheme = meta.story({
  play: async ({ canvas, userEvent }) => {
    const dark = canvas.getByRole('button', { name: 'Dark theme' })

    await userEvent.click(dark)
    await expect(dark).toHaveAttribute('aria-pressed', 'true')
    await expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    await expect(localStorage.getItem('theme')).toBe('dark')

    // A second press keeps the selection
    await userEvent.click(dark)
    await expect(dark).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(canvas.getByRole('button', { name: 'System theme' }))
    await expect(document.documentElement).not.toHaveAttribute('data-theme')
    await expect(localStorage.getItem('theme')).toBeNull()
  },
})
