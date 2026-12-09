import { describe, expect, it } from 'vitest'
import { ClassifierError, createMockClassifier, type Classifier } from '@/classifier'
import { createInspectionMachine } from './machine'

const image = (bytes = 3, type = 'image/jpeg') =>
  new File([new Uint8Array(bytes)], 'x.jpg', { type })

describe('Inspection state machine', () => {
  it('goes from idle to selected to inspecting to Verdict with an Inspection record', async () => {
    const machine = createInspectionMachine({
      classifier: createMockClassifier({ verdict: 'Hot Dog', latencyMs: 0 }),
      now: () => new Date('2026-01-01T00:00:00Z'),
      createId: () => 'insp-1',
    })
    expect(machine.getState().status).toBe('idle')
    machine.select(image())
    expect(machine.getState().status).toBe('selected')
    const done = machine.start()
    expect(machine.getState().status).toBe('inspecting')
    await done
    const state = machine.getState()
    if (state.status !== 'verdict') throw new Error(`expected verdict, got ${state.status}`)
    expect(state.record).toMatchObject({
      inspectionId: 'insp-1',
      timestamp: '2026-01-01T00:00:00.000Z',
      verdict: 'Hot Dog',
      classifierVersion: 'mock-1.0.0',
    })
    expect(state.record.imageHash).toMatch(/^[0-9a-f]{64}$/)
  })

  it('ends in an Error when the Classifier fails, and retry inspects the same Image again', async () => {
    let fail = true
    const classifier: Classifier = {
      version: 'stub',
      classify: async () => {
        if (fail) throw new ClassifierError('failure', 'down')
        return { verdict: 'Not Hot Dog', confidence: 0.9, classifierVersion: 'stub' }
      },
    }
    const machine = createInspectionMachine({ classifier })
    const file = image()
    machine.select(file)
    await machine.start()
    const failed = machine.getState()
    if (failed.status !== 'error') throw new Error(`expected error, got ${failed.status}`)
    expect(failed.error).toEqual({ code: 'failure', message: 'down' })

    fail = false
    await machine.retry()
    const state = machine.getState()
    if (state.status !== 'verdict') throw new Error(`expected verdict, got ${state.status}`)
    expect(state.image).toBe(file)
    expect(state.record.verdict).toBe('Not Hot Dog')
  })

  it('cancel stops the Inspection and keeps the selected Image', async () => {
    const machine = createInspectionMachine({
      classifier: createMockClassifier({ latencyMs: 10_000 }),
    })
    const file = image()
    machine.select(file)
    const pending = machine.start()
    machine.cancel()
    expect(machine.getState()).toEqual({ status: 'selected', image: file })
    await pending
    expect(machine.getState()).toEqual({ status: 'selected', image: file })
  })

  it('reset returns to idle from any state', async () => {
    const machine = createInspectionMachine({
      classifier: createMockClassifier({ latencyMs: 0 }),
    })
    machine.select(image())
    await machine.start()
    expect(machine.getState().status).toBe('verdict')
    machine.reset()
    expect(machine.getState()).toEqual({ status: 'idle' })
  })

  it('a file that is not an image is an Error and is never sent to the Classifier', async () => {
    let calls = 0
    const machine = createInspectionMachine({
      classifier: {
        version: 'stub',
        classify: async () => {
          calls++
          return { verdict: 'Hot Dog', confidence: 1, classifierVersion: 'stub' }
        },
      },
    })
    machine.select(image(3, 'application/pdf'))
    const state = machine.getState()
    if (state.status !== 'error') throw new Error(`expected error, got ${state.status}`)
    expect(state.error.code).toBe('unsupported-file')
    await machine.retry()
    expect(calls).toBe(0)
  })

  it('notifies subscribers on each transition', () => {
    const machine = createInspectionMachine({ classifier: createMockClassifier() })
    const seen: string[] = []
    const unsubscribe = machine.subscribe(() => seen.push(machine.getState().status))
    machine.select(image())
    machine.reset()
    unsubscribe()
    machine.select(image())
    expect(seen).toEqual(['selected', 'idle'])
  })
})
