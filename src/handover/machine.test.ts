import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createHandoverMachine, type HandoverMachineDeps } from './machine'
import type { HandoverEvents } from './relay'
import { createMockRelay } from './mockRelay'

const photo = () => new File([new Uint8Array(4)], 'photo.jpg', { type: 'image/jpeg' })

const setup = (overrides: Partial<HandoverMachineDeps> = {}) =>
  createHandoverMachine({
    relay: createMockRelay({ connectAfterMs: 1000, photoAfterMs: 2000, photo }),
    baseUrl: 'https://example.test',
    createSessionId: () => 'abc123',
    ...overrides,
  })

describe('Handover state machine', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('opens a session with a capture URL for the QR code and waits for the device', () => {
    const machine = setup()
    expect(machine.getState().status).toBe('idle')
    machine.open()
    expect(machine.getState()).toEqual({
      status: 'waiting',
      sessionId: 'abc123',
      url: 'https://example.test/capture/abc123',
    })
  })

  it('goes from waiting to connected to received with the Image from the phone', () => {
    const machine = setup()
    machine.open()
    vi.advanceTimersByTime(1000)
    expect(machine.getState()).toMatchObject({ status: 'connected', sessionId: 'abc123' })
    vi.advanceTimersByTime(2000)
    const state = machine.getState()
    if (state.status !== 'received') throw new Error(`expected received, got ${state.status}`)
    expect(state.image.name).toBe('photo.jpg')
  })

  it('a late device event does not undo a received Image', () => {
    let events: HandoverEvents | undefined
    const machine = setup({
      relay: {
        listen: (_id, e) => {
          events = e
          return () => {}
        },
      },
    })
    machine.open()
    events?.onPhoto(photo())
    events?.onDeviceConnected()
    expect(machine.getState().status).toBe('received')
  })

  it('cancel stops the session: no late event changes the state', () => {
    const machine = setup()
    machine.open()
    machine.cancel()
    vi.advanceTimersByTime(5000)
    expect(machine.getState().status).toBe('idle')
  })

  it('open again starts a new session and drops the old one', () => {
    let n = 0
    const machine = setup({ createSessionId: () => `s${++n}` })
    machine.open()
    vi.advanceTimersByTime(500)
    machine.open()
    vi.advanceTimersByTime(600)
    expect(machine.getState()).toMatchObject({ status: 'waiting', sessionId: 's2' })
  })
})
