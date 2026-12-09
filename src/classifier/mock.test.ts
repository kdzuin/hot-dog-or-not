import { describe, expect, it } from 'vitest'
import { ClassifierError, VERDICTS } from './types'
import { createMockClassifier, DEFAULT_LATENCY_MS, parseMockConfig } from './mock'

const image = (bytes: number) => new Blob([new Uint8Array(bytes)])

describe('parseMockConfig', () => {
  it('reads verdict, latency, and fail', () => {
    expect(parseMockConfig(new URLSearchParams('verdict=not-hot-dog&latency=0&fail=1'))).toEqual({
      verdict: 'Not Hot Dog',
      latencyMs: 0,
      fail: true,
    })
  })

  it('uses the default latency for an empty value', () => {
    expect(parseMockConfig(new URLSearchParams('latency=')).latencyMs).toBe(DEFAULT_LATENCY_MS)
  })

  it('falls back to defaults for missing or invalid values', () => {
    expect(parseMockConfig(new URLSearchParams('verdict=maybe&latency=-5&fail=no'))).toEqual({
      verdict: undefined,
      latencyMs: DEFAULT_LATENCY_MS,
      fail: false,
    })
  })
})

describe('createMockClassifier', () => {
  it('returns the forced Verdict', async () => {
    const classifier = createMockClassifier({ verdict: 'Hot Dog', latencyMs: 0 })
    const classification = await classifier.classify(image(3))
    expect(classification.verdict).toBe('Hot Dog')
    expect(classification.classifierVersion).toBe(classifier.version)
  })

  it('always returns one of the two Verdicts with Confidence in 0..1', async () => {
    const classifier = createMockClassifier({ latencyMs: 0 })
    for (const size of [0, 1, 7, 42]) {
      const classification = await classifier.classify(image(size))
      expect(VERDICTS).toContain(classification.verdict)
      expect(classification.confidence).toBeGreaterThanOrEqual(0)
      expect(classification.confidence).toBeLessThanOrEqual(1)
    }
  })

  it('is deterministic for the same Image', async () => {
    const classifier = createMockClassifier({ latencyMs: 0 })
    expect(await classifier.classify(image(5))).toEqual(await classifier.classify(image(5)))
  })

  it('rejects with a failure Error when fail is set', async () => {
    const classifier = createMockClassifier({ fail: true, latencyMs: 0 })
    await expect(classifier.classify(image(1))).rejects.toMatchObject({ code: 'failure' })
  })

  it('rejects with an aborted Error when the signal is already aborted', async () => {
    const pending = createMockClassifier({ latencyMs: 0 }).classify(image(1), {
      signal: AbortSignal.abort(),
    })
    await expect(pending).rejects.toBeInstanceOf(ClassifierError)
    await expect(pending).rejects.toMatchObject({ code: 'aborted' })
  })

  it('rejects with an aborted Error on cancel', async () => {
    const controller = new AbortController()
    const pending = createMockClassifier({ latencyMs: 10_000 }).classify(image(1), {
      signal: controller.signal,
    })
    controller.abort()
    await expect(pending).rejects.toBeInstanceOf(ClassifierError)
    await expect(pending).rejects.toMatchObject({ code: 'aborted' })
  })
})
