import { Menu } from 'lucide-react'
import { expect, fn, screen, waitFor } from 'storybook/test'
import preview from '../../.storybook/preview'
import { Button } from './Button'
import { Drawer } from './Drawer'

const meta = preview.meta({
  component: Drawer,
  args: {
    title: 'Tessera Inspection',
    trigger: (
      <Button variant="ghost" size="sm" aria-label="Open navigation">
        <Menu aria-hidden className="size-5" />
      </Button>
    ),
    children: <p>Drawer content</p>,
    onOpenChange: fn(),
  },
})

export const Default = meta.story()
export const DefaultOpen = meta.story({ args: { defaultOpen: true } })

export const OpensAndCloses = meta.story({
  tags: ['!dev'],
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole('button', { name: 'Open navigation' })
    await userEvent.click(trigger)
    // The drawer is portalled outside the story canvas
    const dialog = await screen.findByRole('dialog', { name: 'Tessera Inspection' })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(trigger).toHaveFocus())
    await expect(args.onOpenChange).toHaveBeenCalledTimes(2)
  },
})
