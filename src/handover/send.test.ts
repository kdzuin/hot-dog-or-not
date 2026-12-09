import { describe, expect, it } from 'vitest'
import { createImageSender } from './send'

const photo = () => new File([new Uint8Array(4)], 'photo.jpg', { type: 'image/jpeg' })

/** A send whose result the test controls. */
function controlledSend() {
  const calls: { resolve: () => void; reject: (e: Error) => void }[] = []
  const send = () =>
    new Promise<void>((resolve, reject) => {
      calls.push({ resolve, reject })
    })
  return { send, calls }
}

describe('Image sender (phone side of Handover)', () => {
  it('goes from idle to sending to sent', async () => {
    const { send, calls } = controlledSend()
    const sender = createImageSender(send)
    expect(sender.getState().status).toBe('idle')
    const done = sender.send(photo())
    expect(sender.getState().status).toBe('sending')
    calls[0].resolve()
    await done
    expect(sender.getState().status).toBe('sent')
  })

  it('shows an error when the send fails, and retry sends the same Image again', async () => {
    const { send, calls } = controlledSend()
    const sender = createImageSender(send)
    const first = sender.send(photo())
    calls[0].reject(new Error('Network down'))
    await first
    expect(sender.getState()).toMatchObject({ status: 'failed', message: 'Network down' })

    const second = sender.retry()
    expect(sender.getState().status).toBe('sending')
    calls[1].resolve()
    await second
    expect(sender.getState().status).toBe('sent')
  })

  it('ignores a second send while one is in progress', () => {
    const { send, calls } = controlledSend()
    const sender = createImageSender(send)
    void sender.send(photo())
    void sender.send(photo())
    expect(calls).toHaveLength(1)
  })

  it('notifies subscribers on each change', async () => {
    const { send, calls } = controlledSend()
    const sender = createImageSender(send)
    const seen: string[] = []
    sender.subscribe(() => seen.push(sender.getState().status))
    const done = sender.send(photo())
    calls[0].resolve()
    await done
    expect(seen).toEqual(['sending', 'sent'])
  })
})
