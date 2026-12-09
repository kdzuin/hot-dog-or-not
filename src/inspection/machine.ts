import { ClassifierError, type Classifier, type Verdict } from '@/classifier'

/** The traceable record of one Inspection. */
export interface InspectionRecord {
  inspectionId: string
  /** ISO 8601. */
  timestamp: string
  verdict: Verdict
  confidence: number
  classifierVersion: string
  /** SHA-256 of the Image bytes, hex. */
  imageHash: string
}

export type InspectionState =
  | { status: 'idle' }
  | { status: 'selected'; image: File }
  | { status: 'inspecting'; image: File }
  | { status: 'verdict'; image: File; record: InspectionRecord }
  | { status: 'error'; image: File; error: InspectionError }

/** Why an Inspection gave no Verdict. */
export interface InspectionError {
  /** `unsupported-file`: the file is not an Image. `failure`: the Classifier failed. */
  code: 'unsupported-file' | 'failure'
  message: string
}

export interface InspectionMachineDeps {
  classifier: Classifier
  now?: () => Date
  createId?: () => string
}

async function sha256Hex(blob: Blob): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer())
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

export function createInspectionMachine({
  classifier,
  now = () => new Date(),
  createId = () => crypto.randomUUID(),
}: InspectionMachineDeps) {
  let state: InspectionState = { status: 'idle' }
  const listeners = new Set<() => void>()
  const done = Promise.resolve()
  /** The running Inspection. Abort it to cancel; a stale run never writes state. */
  let run: AbortController | undefined

  const stop = () => {
    run?.abort()
    run = undefined
  }

  const set = (next: InspectionState) => {
    state = next
    listeners.forEach((listener) => listener())
  }

  return {
    getState: (): InspectionState => state,

    subscribe(listener: () => void): () => void {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },

    select(image: File) {
      stop()
      set(
        image.type.startsWith('image/')
          ? { status: 'selected', image }
          : {
              status: 'error',
              image,
              error: { code: 'unsupported-file', message: 'The file is not an Image.' },
            },
      )
    },

    start: (): Promise<void> => (state.status === 'selected' ? inspect(state.image) : done),

    /** Inspect the same Image again after a Classifier failure. */
    retry: (): Promise<void> =>
      state.status === 'error' && state.error.code === 'failure' ? inspect(state.image) : done,

    /** Stop the running Inspection. The Image stays selected. */
    cancel() {
      if (state.status !== 'inspecting') return
      stop()
      set({ status: 'selected', image: state.image })
    },

    /** Drop the Image and any running Inspection. */
    reset() {
      stop()
      set({ status: 'idle' })
    },
  }

  async function inspect(image: File): Promise<void> {
    stop()
    const current = new AbortController()
    run = current
    set({ status: 'inspecting', image })
    let classification, imageHash
    try {
      ;[classification, imageHash] = await Promise.all([
        classifier.classify(image, { signal: current.signal }),
        sha256Hex(image),
      ])
    } catch (error) {
      if (run !== current) return
      run = undefined
      set({
        status: 'error',
        image,
        error: {
          code: 'failure',
          message: error instanceof ClassifierError ? error.message : 'The Inspection failed.',
        },
      })
      return
    }
    if (run !== current) return
    run = undefined
    set({
      status: 'verdict',
      image,
      record: {
        inspectionId: createId(),
        timestamp: now().toISOString(),
        verdict: classification.verdict,
        confidence: classification.confidence,
        classifierVersion: classification.classifierVersion,
        imageHash,
      },
    })
  }
}

export type InspectionMachine = ReturnType<typeof createInspectionMachine>
