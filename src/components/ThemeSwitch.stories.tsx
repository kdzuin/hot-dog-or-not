import { expect, screen, waitFor } from 'storybook/test'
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

export const ShowsTooltip = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('button', { name: 'Light theme' }))
    // The tooltip is portalled outside the story canvas
    const tooltip = await screen.findByText('Light theme')
    await waitFor(() => expect(tooltip).toBeVisible())
  },
})

export const Menu = meta.story({
  args: { variant: 'menu' },
  globals: { viewport: { value: 'mobile', isRotated: false } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Theme: System' })).toBeVisible()
  },
})

export const MenuOpen = meta.story({
  args: { variant: 'menu' },
  globals: { viewport: { value: 'mobile', isRotated: false } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Theme: System' }))
    await expect(await screen.findByRole('menuitemradio', { name: 'System' })).toHaveAttribute(
      'aria-checked',
      'true',
    )
  },
})

export const MenuSelectsTheme = meta.story({
  tags: ['!dev'],
  args: { variant: 'menu' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Theme: System' }))
    await userEvent.click(await screen.findByRole('menuitemradio', { name: 'Dark' }))
    await expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    await expect(localStorage.getItem('theme')).toBe('dark')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(canvas.getByRole('button', { name: 'Theme: Dark' })).toBeVisible()
  },
})
