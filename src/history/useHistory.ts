import { useCallback, useEffect, useState } from 'react'
import { inspectionHistory } from './mock'
import type { HistoryEntry, InspectionHistory } from './types'

export type HistoryState =
  | { status: 'loading' }
  | { status: 'loaded'; entries: HistoryEntry[] }
  | { status: 'error'; message: string }

/** Loads the History. `reload` loads it again, for example after an Error. */
export function useHistory(history: InspectionHistory = inspectionHistory) {
  const [state, setState] = useState<HistoryState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let live = true
    history.list().then(
      (entries) => {
        if (live) setState({ status: 'loaded', entries })
      },
      (error: unknown) => {
        if (live)
          setState({
            status: 'error',
            message: error instanceof Error ? error.message : 'The History could not load.',
          })
      },
    )
    return () => {
      live = false
    }
  }, [history, attempt])

  const reload = useCallback(() => {
    setState({ status: 'loading' })
    setAttempt((n) => n + 1)
  }, [])

  return { state, reload }
}
