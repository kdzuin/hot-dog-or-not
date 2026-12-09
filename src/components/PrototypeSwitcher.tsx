// PROTOTYPE: throwaway. Floating variant switcher for `?variant=` prototypes.
import { useEffect } from 'react'
import { useSearchParams } from 'react-router'

type Props = { variants: { key: string; name: string }[] }

export function PrototypeSwitcher({ variants }: Props) {
  const [params, setParams] = useSearchParams()
  const index = Math.max(
    0,
    variants.findIndex((v) => v.key === params.get('variant')),
  )

  const go = (step: number) => {
    const next = variants[(index + step + variants.length) % variants.length]
    setParams((p) => {
      p.set('variant', next.key)
      return p
    })
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('input, textarea, [contenteditable]')) return
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (import.meta.env.PROD) return null
  const current = variants[index]
  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full bg-black px-4 py-2 font-mono text-sm text-white shadow-lg">
      <button type="button" aria-label="Previous variant" onClick={() => go(-1)}>
        ←
      </button>
      <span>
        {current.key} ({current.name})
      </span>
      <button type="button" aria-label="Next variant" onClick={() => go(1)}>
        →
      </button>
    </div>
  )
}
