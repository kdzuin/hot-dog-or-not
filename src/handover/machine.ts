import type { HandoverRelay } from './relay'

export type HandoverState =
  | { status: 'idle' }
  /** The QR code shows `url`. No phone has opened it yet. */
  | { status: 'waiting'; sessionId: string; url: string }
  /** The phone opened `url` and takes the photo. */
  | { status: 'connected'; sessionId: string; url: string }
  | { status: 'received'; sessionId: string; image: File }

export interface HandoverMachineDeps {
  relay: HandoverRelay
  /** The origin the phone opens. Defaults to the current origin. */
  baseUrl?: string
  createSessionId?: () => string
}

export function createHandoverMachine({
  relay,
  baseUrl = window.location.origin,
  createSessionId = () => crypto.randomUUID().slice(0, 8),
}: HandoverMachineDeps) {
  let state: HandoverState = { status: 'idle' }
  const listeners = new Set<() => void>()
  /** Stops the current session. A stopped session never writes state. */
  let stopListening: (() => void) | undefined

  const stop = () => {
    stopListening?.()
    stopListening = undefined
  }

  const set = (next: HandoverState) => {
    state = next
    listeners.forEach((listener) => listener())
  }

  return {
    getState: (): HandoverState => state,

    subscribe(listener: () => void): () => void {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },

    /** Start a new session. A running session stops. */
    open() {
      stop()
      const sessionId = createSessionId()
      const url = `${baseUrl}/capture/${sessionId}`
      set({ status: 'waiting', sessionId, url })
      stopListening = relay.listen(sessionId, {
        onDeviceConnected: () => {
          if (state.status === 'waiting') set({ status: 'connected', sessionId, url })
        },
        onPhoto: (image) => {
          stop()
          set({ status: 'received', sessionId, image })
        },
      })
    },

    /** Stop the session and go back to idle. */
    cancel() {
      stop()
      set({ status: 'idle' })
    },
  }
}

export type HandoverMachine = ReturnType<typeof createHandoverMachine>
