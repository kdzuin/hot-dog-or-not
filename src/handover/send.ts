/** Sends the Image from the phone to the desktop. Rejects when the send fails. */
export type SendImage = (image: File) => Promise<void>

export type ImageSenderState =
  | { status: 'idle' }
  | { status: 'sending'; image: File }
  | { status: 'sent'; image: File }
  | { status: 'failed'; image: File; message: string }

/** The phone side of Handover: send the Image, then sent, or error and retry. */
export function createImageSender(sendImage: SendImage) {
  let state: ImageSenderState = { status: 'idle' }
  const listeners = new Set<() => void>()

  const set = (next: ImageSenderState) => {
    state = next
    listeners.forEach((listener) => listener())
  }

  async function send(image: File) {
    if (state.status === 'sending' || state.status === 'sent') return
    set({ status: 'sending', image })
    try {
      await sendImage(image)
      set({ status: 'sent', image })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error'
      set({ status: 'failed', image, message })
    }
  }

  return {
    getState: (): ImageSenderState => state,

    subscribe(listener: () => void): () => void {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },

    send,

    /** Send the Image of the failed attempt again. */
    retry: () => (state.status === 'failed' ? send(state.image) : Promise.resolve()),

    /** Drop a failed attempt, so the Operator can take a new photo. */
    reset() {
      if (state.status === 'failed') set({ status: 'idle' })
    },
  }
}

export type ImageSender = ReturnType<typeof createImageSender>

/** A fake send for the prototype: it waits `delayMs`, then fails the first `failTimes` sends. */
export function createMockSend({
  delayMs,
  failTimes = 0,
}: {
  delayMs: number
  failTimes?: number
}): SendImage {
  let failures = 0
  return () =>
    new Promise((resolve, reject) =>
      setTimeout(() => {
        if (failures < failTimes) {
          failures++
          reject(new Error('Connection to the desktop was lost'))
        } else resolve()
      }, delayMs),
    )
}
