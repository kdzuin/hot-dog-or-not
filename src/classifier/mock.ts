import { ClassifierError, type Classifier, type Classification, type Verdict } from './types'

export const MOCK_CLASSIFIER_VERSION = 'mock-1.0.0'
export const DEFAULT_LATENCY_MS = 1200

export interface MockClassifierConfig {
  /** Force this Verdict. Without it, the Verdict comes from the Image size. */
  verdict?: Verdict
  latencyMs: number
  /** Reject every Inspection with code `failure`. */
  fail: boolean
}

const VERDICT_PARAMS: Record<string, Verdict> = {
  'hot-dog': 'Hot Dog',
  'not-hot-dog': 'Not Hot Dog',
}

/**
 * Read the mock config from URL params:
 * `?verdict=hot-dog|not-hot-dog`, `?latency=<ms>`, `?fail=1`.
 * Unknown or invalid values fall back to the defaults.
 */
export function parseMockConfig(params: URLSearchParams): MockClassifierConfig {
  const latency = Number(params.get('latency'))
  const fail = params.get('fail')
  return {
    verdict: VERDICT_PARAMS[params.get('verdict') ?? ''],
    latencyMs:
      params.has('latency') && Number.isFinite(latency) && latency >= 0
        ? latency
        : DEFAULT_LATENCY_MS,
    fail: fail === '1' || fail === 'true',
  }
}

function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer)
      reject(new ClassifierError('aborted', 'The Inspection was cancelled.'))
    }
    if (signal?.aborted) return abort()
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort)
      resolve()
    }, ms)
    signal?.addEventListener('abort', abort, { once: true })
  })
}

export function createMockClassifier(config: Partial<MockClassifierConfig> = {}): Classifier {
  const { verdict, latencyMs = DEFAULT_LATENCY_MS, fail = false } = config
  return {
    version: MOCK_CLASSIFIER_VERSION,
    async classify(image, options): Promise<Classification> {
      await wait(latencyMs, options?.signal)
      if (fail) {
        throw new ClassifierError('failure', 'The Classifier is not available.')
      }
      // Deterministic: the same Image always gets the same Verdict and Confidence.
      const seed = image.size
      return {
        verdict: verdict ?? (seed % 2 === 0 ? 'Hot Dog' : 'Not Hot Dog'),
        confidence: 0.7 + (seed % 30) / 100,
        classifierVersion: MOCK_CLASSIFIER_VERSION,
      }
    },
  }
}

/** The mock Classifier, configured from the current URL. */
export function createMockClassifierFromUrl(search = window.location.search): Classifier {
  return createMockClassifier(parseMockConfig(new URLSearchParams(search)))
}
