import { expect, fn, screen, waitFor } from 'storybook/test'
import preview from '../../.storybook/preview'
import { Button } from './Button'
import { Modal } from './Modal'

const meta = preview.meta({
  component: Modal,
  args: {
    title: 'Invite teammate',
    description: 'They will get an email with a link.',
    trigger: <Button>Open modal</Button>,
    children: <p>Modal content</p>,
    onOpenChange: fn(),
  },
})

export const Default = meta.story()
export const DefaultOpen = meta.story({ args: { defaultOpen: true } })

export const OpensAndCloses = meta.story({
  tags: ['!dev'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }))
    // The dialog is portalled outside the story canvas
    const dialog = await screen.findByRole('dialog')
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
})
