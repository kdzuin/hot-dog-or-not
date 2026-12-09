import type { HandoverRelay } from './relay'

// A 1×1 PNG: the Image the fake phone sends.
const MOCK_PHOTO = Uint8Array.from(
  atob(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  ),
  (char) => char.charCodeAt(0),
)

export const mockPhoto = () => new File([MOCK_PHOTO], 'phone-photo.png', { type: 'image/png' })

export interface MockRelayConfig {
  /** Time from open to the phone connecting. */
  connectAfterMs: number
  /** Time from the phone connecting to the Image arriving. */
  photoAfterMs: number
  /** The Image the fake phone sends. */
  photo: () => File
}

/** A relay with a fake phone: it connects, then sends `photo`, on timers. */
export function createMockRelay({
  connectAfterMs,
  photoAfterMs,
  photo,
}: MockRelayConfig): HandoverRelay {
  return {
    listen(_sessionId, events) {
      let timer = setTimeout(() => {
        events.onDeviceConnected()
        timer = setTimeout(() => events.onPhoto(photo()), photoAfterMs)
      }, connectAfterMs)
      return () => clearTimeout(timer)
    },
  }
}
