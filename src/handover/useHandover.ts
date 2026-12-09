import { useEffect, useState, useSyncExternalStore } from 'react'
import { createHandoverMachine, type HandoverMachineDeps } from './machine'
import { createMockRelay, mockPhoto } from './mockRelay'

/**
 * One Handover state machine for the component's lifetime.
 * Without deps it uses the mock relay with a fake phone.
 */
export function useHandover(deps?: HandoverMachineDeps) {
  const [machine] = useState(() =>
    createHandoverMachine(
      deps ?? {
        relay: createMockRelay({ connectAfterMs: 2500, photoAfterMs: 3000, photo: mockPhoto }),
      },
    ),
  )
  const state = useSyncExternalStore(machine.subscribe, machine.getState)
  // Stop the session on unmount.
  useEffect(() => () => machine.cancel(), [machine])
  return { state, ...machine }
}
