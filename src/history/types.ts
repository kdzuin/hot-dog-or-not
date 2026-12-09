import type { InspectionRecord } from '@/inspection'

/** One past Inspection in the History: its Inspection record and the Operator. */
export interface HistoryEntry extends InspectionRecord {
  operator: string
}

/** The store of past Inspections. */
export interface InspectionHistory {
  /** Newest first. Rejects when the History cannot load. */
  list(): Promise<HistoryEntry[]>
  append(entry: HistoryEntry): void
}
