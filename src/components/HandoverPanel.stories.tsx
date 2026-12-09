import { expect, fn } from 'storybook/test'
import preview from '../../.storybook/preview'
import { createMockRelay, mockPhoto, useHandover } from '@/handover'
import { HandoverPanel } from './HandoverPanel'

const url = 'https://hot-dog-or-not-steel.vercel.app/capture/demo'

const meta = preview.meta({
  component: HandoverPanel,
  args: { state: { status: 'idle' }, onOpen: fn(), onCancel: fn() },
})

export const Idle = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show QR code' }))
    await expect(args.onOpen).toHaveBeenCalled()
  },
})

export const Waiting = meta.story({
  args: { state: { status: 'waiting', sessionId: 'demo', url } },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('img', { name: `QR code for ${url}` })).toBeVisible()
    await expect(canvas.getByRole('status')).toHaveTextContent('Waiting for the phone')
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await expect(args.onCancel).toHaveBeenCalled()
  },
})

export const Connected = meta.story({
  args: { state: { status: 'connected', sessionId: 'demo', url } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Phone connected')
  },
})

export const Received = meta.story({
  args: { state: { status: 'received', sessionId: 'demo', image: mockPhoto() } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Photo received: phone-photo.png')
    await expect(canvas.queryByRole('button', { name: 'Cancel' })).toBeNull()
  },
})

export const Mobile = meta.story({
  args: { state: { status: 'waiting', sessionId: 'demo', url } },
  globals: { viewport: { value: 'mobile' } },
})

/** The mock relay drives the whole flow: a fake phone connects, then sends a photo. */
function LiveHandover() {
  const handover = useHandover({
    relay: createMockRelay({ connectAfterMs: 300, photoAfterMs: 300, photo: mockPhoto }),
    baseUrl: 'https://hot-dog-or-not-steel.vercel.app',
  })
  return <HandoverPanel state={handover.state} onOpen={handover.open} onCancel={handover.cancel} />
}

export const Live = meta.story({
  render: () => <LiveHandover />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show QR code' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('Waiting for the phone')
    await expect(await canvas.findByText(/Phone connected/)).toBeVisible()
    await expect(await canvas.findByText(/Photo received/)).toBeVisible()
  },
})
