import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { InspectionIdForm } from '@/components/InspectionIdForm'
import { VerificationOutcome, type VerificationState } from '@/components/VerificationOutcome'
import {
  createMockVerifier,
  isInspectionId,
  normalizeInspectionId,
  parseMockVerifierConfig,
} from '@/verify'

export function Verify() {
  const { inspectionId: rawId } = useParams()
  const navigate = useNavigate()
  const verifier = useMemo(
    () => createMockVerifier(parseMockVerifierConfig(new URLSearchParams(location.search))),
    [],
  )
  const inspectionId = rawId && isInspectionId(rawId) ? normalizeInspectionId(rawId) : undefined
  const [attempt, setAttempt] = useState(0)
  const key = `${inspectionId}#${attempt}`
  // The outcome belongs to one ID and one attempt. Until it arrives, the state is "checking".
  const [done, setDone] = useState<{ key: string; state: VerificationState }>()
  const state: VerificationState | undefined = !inspectionId
    ? undefined
    : done?.key === key
      ? done.state
      : { status: 'checking', inspectionId }

  useEffect(() => {
    if (!inspectionId) return
    const controller = new AbortController()
    verifier.verify(inspectionId, { signal: controller.signal }).then(
      (result) => setDone({ key, state: result }),
      (error: unknown) => {
        if (controller.signal.aborted) return
        setDone({
          key,
          state: {
            status: 'error',
            inspectionId,
            message: error instanceof Error ? error.message : 'Unknown error.',
          },
        })
      },
    )
    return () => controller.abort()
  }, [verifier, inspectionId, key])

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">Verify</h1>
        <p className="text-sm text-muted">
          Enter an Inspection ID to confirm that its Inspection record is genuine. This check is
          intended for clients and auditors who received a Verdict from this application.
        </p>
      </header>
      <InspectionIdForm
        key={rawId}
        defaultValue={rawId ?? ''}
        disabled={state?.status === 'checking'}
        onSubmit={(id) => {
          if (id === inspectionId) setAttempt((n) => n + 1)
          else void navigate(`/verify/${id}${location.search}`)
        }}
      />
      {rawId && !inspectionId && (
        <p role="alert" className="text-sm text-danger">
          The link has an Inspection ID in the wrong format.
        </p>
      )}
      {state && <VerificationOutcome state={state} onRetry={() => setAttempt((n) => n + 1)} />}
    </div>
  )
}
