import { expect, fn, screen, waitFor } from 'storybook/test'
import preview from '../../.storybook/preview'
import { setTheme } from '../lib/theme'
import { UserMenu } from './UserMenu'

const meta = preview.meta({
  component: UserMenu,
  args: { name: 'Alex Morgan', onLogout: fn() },
  decorators: [
    (Story) => (
      <div className="w-60 pt-48">
        <Story />
      </div>
    ),
  ],
  beforeEach() {
    setTheme('system')
    return () => setTheme('system')
  },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Alex Morgan')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Settings' })).toBeVisible()
  },
})

export const LongName = meta.story({
  args: { name: 'Maximiliana Konstantinopoulou-Vanderberg' },
})

export const Open = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Settings' }))
    await expect(await screen.findByRole('menuitemradio', { name: 'System' })).toHaveAttribute(
      'aria-checked',
      'true',
    )
    await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Log out' })).toBeVisible())
  },
})

export const SelectsTheme = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Settings' }))
    await userEvent.click(await screen.findByRole('menuitemradio', { name: 'Dark' }))
    await waitFor(() => expect(document.documentElement.dataset.theme).toBe('dark'))
    // The menu closes after the choice
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument())
  },
})

export const LogsOut = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Settings' }))
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Log out' }))
    await expect(args.onLogout).toHaveBeenCalledOnce()
    // The menu closes after the choice
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument())
  },
})
