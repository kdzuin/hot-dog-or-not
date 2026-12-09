export const MAX_IMAGE_BYTES = 10 * 1024 * 1024

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']
// Browsers often give HEIC files an empty MIME type, so the extension also counts.
const ACCEPTED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif']

/** The value for the `accept` attribute of a file input. */
export const IMAGE_ACCEPT = [...ACCEPTED_TYPES, ...ACCEPTED_EXTENSIONS].join(',')

function hasAcceptedType(file: File) {
  if (ACCEPTED_TYPES.includes(file.type)) return true
  const name = file.name.toLowerCase()
  return ACCEPTED_EXTENSIONS.some((extension) => name.endsWith(extension))
}

const TYPES_LABEL = 'JPEG, PNG, WebP, or HEIC'
const MAX_LABEL = `${MAX_IMAGE_BYTES / (1024 * 1024)} MB`

/** The limits in words, for the Operator. */
export const IMAGE_LIMITS = `${TYPES_LABEL}. Up to ${MAX_LABEL}.`

/** Returns a validation message for the Operator, or `null` when the Image is valid. */
export function validateImage(file: File): string | null {
  if (!hasAcceptedType(file)) return `File type is not supported. Use ${TYPES_LABEL}`
  if (file.size > MAX_IMAGE_BYTES) return `File is larger than ${MAX_LABEL}`
  return null
}

/** Formats a byte count for the Operator, for example "2.4 MB". */
export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
