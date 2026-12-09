const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/

/** Removes all spaces (a pasted ID often has them) and makes the ID lower case. */
export const normalizeInspectionId = (raw: string): string => raw.replace(/\s+/g, '').toLowerCase()

/** True when the normalized value is a well-formed Inspection ID (a UUID). */
export const isInspectionId = (raw: string): boolean => UUID.test(normalizeInspectionId(raw))
