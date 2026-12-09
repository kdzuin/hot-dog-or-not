import { describe, expect, it } from 'vitest'
import { formatBytes, MAX_IMAGE_BYTES, validateImage } from './validateImage'

describe('formatBytes', () => {
  it.each([
    [512, '512 B'],
    [2048, '2.0 KB'],
    [2_516_582, '2.4 MB'],
  ])('formats %i as %s', (bytes, text) => {
    expect(formatBytes(bytes)).toBe(text)
  })
})

const image = (name: string, type: string, size = 1024) =>
  new File([new Uint8Array(size)], name, { type })

describe('validateImage', () => {
  it('accepts a JPEG under the size limit', () => {
    expect(validateImage(image('dog.jpg', 'image/jpeg'))).toBeNull()
  })

  it('rejects a file larger than 10 MB', () => {
    expect(validateImage(image('big.png', 'image/png', MAX_IMAGE_BYTES + 1))).toBe(
      'File is larger than 10 MB',
    )
  })

  it.each([
    ['photo.png', 'image/png'],
    ['photo.webp', 'image/webp'],
    ['photo.heic', 'image/heic'],
    ['IMG_0001.HEIC', ''],
  ])('accepts %s', (name, type) => {
    expect(validateImage(image(name, type))).toBeNull()
  })

  it.each([
    ['anim.gif', 'image/gif'],
    ['notes.pdf', 'application/pdf'],
    ['unknown', ''],
  ])('rejects %s with the accepted types', (name, type) => {
    expect(validateImage(image(name, type))).toBe(
      'File type is not supported. Use JPEG, PNG, WebP, or HEIC',
    )
  })
})
