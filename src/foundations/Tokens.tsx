import { CircleCheck, CircleX, TriangleAlert } from 'lucide-react'

const groups = {
  Neutrals: ['surface', 'panel', 'foreground', 'muted', 'border', 'accent', 'accent-fg'],
  Brand: ['brand', 'brand-fg'],
  Actions: ['danger', 'danger-fg'],
  Semantics: ['hotdog', 'nothotdog', 'warning', 'error'],
} as const

type Section = 'colors' | 'typography' | 'shape' | 'semantics'

function Colors() {
  return (
    <div className="flex flex-col gap-6">
      {Object.entries(groups).map(([group, names]) => (
        <section key={group} aria-labelledby={`group-${group}`}>
          <h2 id={`group-${group}`} className="mb-3 text-sm font-semibold">
            {group}
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {names.map((name) => (
              <li key={name} className="flex flex-col gap-2 text-sm">
                <span
                  aria-hidden
                  className="h-12 rounded-lg border border-border"
                  style={{ background: `var(--color-${name})` }}
                />
                <code>--color-{name}</code>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function Typography() {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-4xl font-bold">Hot Dog</p>
      <p className="text-2xl font-semibold">New Inspection</p>
      <p className="text-base">Drop an Image here, or choose a file.</p>
      <p className="text-sm text-muted">Inspection record · Classifier version</p>
      <p className="font-mono text-sm">INS-2026-12-09-000417 · sha256:9f2c…a71e</p>
    </div>
  )
}

function Shape() {
  return (
    <div className="flex flex-wrap gap-4">
      {(['sm', 'md', 'lg', 'xl'] as const).map((r) => (
        <div
          key={r}
          className="flex size-24 items-center justify-center border border-border bg-panel text-sm shadow-panel"
          style={{ borderRadius: `var(--radius-${r})` }}
        >
          rounded-{r}
        </div>
      ))}
      <div className="flex flex-col justify-center gap-2 text-sm">
        <div className="h-2 w-4 bg-foreground" aria-hidden />
        <code>--spacing: 0.27rem</code>
      </div>
    </div>
  )
}

function Semantics() {
  return (
    <div className="flex flex-col gap-4">
      <p className="flex items-center gap-2 text-3xl font-bold text-hotdog">
        <CircleCheck aria-hidden className="size-7" />
        Hot Dog
      </p>
      <p className="flex items-center gap-2 text-3xl font-bold text-nothotdog">
        <CircleX aria-hidden className="size-7" />
        Not Hot Dog
      </p>
      <span className="inline-flex w-fit items-center gap-1 rounded-full border border-warning/35 bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning">
        <TriangleAlert aria-hidden className="size-3" />
        Low Confidence
      </span>
      <div role="alert" className="rounded-lg border border-error/40 bg-error/10 p-3 text-sm">
        <strong>Error:</strong> The file type is not supported. Use JPEG or PNG.
      </div>
    </div>
  )
}

const sections = { colors: Colors, typography: Typography, shape: Shape, semantics: Semantics }

/** Shows the design tokens of `src/index.css`. Storybook only. */
export function Tokens({ section }: { section: Section }) {
  const Content = sections[section]
  return (
    <div className="p-4">
      <Content />
    </div>
  )
}
