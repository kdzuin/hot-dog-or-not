/** What the relay reports about one Handover session. */
export interface HandoverEvents {
  /** The phone opened the capture URL. */
  onDeviceConnected: () => void
  /** The phone sent the Image. */
  onPhoto: (image: File) => void
}

/**
 * Carries a Handover session between the desktop and the phone.
 * In the MVP it is a mock. A real one would use a server channel.
 */
export interface HandoverRelay {
  /** Listen to one session. Call the returned function to stop. */
  listen(sessionId: string, events: HandoverEvents): () => void
}
