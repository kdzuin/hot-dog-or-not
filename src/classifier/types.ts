export const VERDICTS = ['Hot Dog', 'Not Hot Dog'] as const

/** The definitive result of an Inspection. There is no third value. */
export type Verdict = (typeof VERDICTS)[number]

/** What the Classifier returns for one Image. */
export interface Classification {
  verdict: Verdict
  /** Between 0 and 1. It qualifies the Verdict. It never changes it. */
  confidence: number
  classifierVersion: string
}

export type ClassifierErrorCode = 'failure' | 'aborted'

/** The Classifier could not give a Verdict. An Error is not a Verdict. */
export class ClassifierError extends Error {
  readonly code: ClassifierErrorCode

  constructor(code: ClassifierErrorCode, message: string) {
    super(message)
    this.name = 'ClassifierError'
    this.code = code
  }
}

export interface ClassifyOptions {
  /** Abort to cancel the Inspection. The promise then rejects with code `aborted`. */
  signal?: AbortSignal
}

/**
 * The service that decides if an Image shows a hot dog.
 * Replace the mock with a real implementation of this interface.
 */
export interface Classifier {
  readonly version: string
  /** Resolves with a Classification. Rejects with a ClassifierError. */
  classify(image: Blob, options?: ClassifyOptions): Promise<Classification>
}
