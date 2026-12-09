import { useEffect, useState, useSyncExternalStore } from 'react'
import { createMockClassifierFromUrl } from '@/classifier'
import { createInspectionMachine, type InspectionMachineDeps } from './machine'

/**
 * One Inspection state machine for the component's lifetime.
 * Without deps it uses the mock Classifier, configured from the URL.
 */
export function useInspection(deps?: InspectionMachineDeps) {
  const [machine] = useState(() =>
    createInspectionMachine(deps ?? { classifier: createMockClassifierFromUrl() }),
  )
  const state = useSyncExternalStore(machine.subscribe, machine.getState)
  // Cancel a running Inspection on unmount.
  useEffect(() => () => machine.cancel(), [machine])
  return { state, ...machine }
}
