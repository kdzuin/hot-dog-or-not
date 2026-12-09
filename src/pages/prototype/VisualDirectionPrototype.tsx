// PROTOTYPE: throwaway. Ticket "Visual direction and design tokens".
// Three token sets, switchable via `?variant=A|B|C` on /prototype/visual-direction.
// The question is the tokens, so every variant renders the same mock screen.
// Only the tokens change: palette, type, radius, and density (Tailwind `--spacing`).
// Toggle the theme with the ThemeSwitch in the nav to judge light and dark.
import '@fontsource-variable/inter'
import type { CSSProperties } from 'react'
import { useSearchParams } from 'react-router'
import { Camera, CircleCheck, CircleX, QrCode, TriangleAlert, Upload } from 'lucide-react'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { PrototypeSwitcher } from '@/components/PrototypeSwitcher'
import { cn } from '@/lib/cn'

type Tokens = Record<`--${string}`, string>

const dTokens: Tokens = {
  '--spacing': '0.27rem',
  '--radius-lg': '0.625rem',
  '--font-sans': '"Inter Variable", ui-sans-serif, system-ui, sans-serif',
  '--font-display': '"Inter Variable", ui-sans-serif, system-ui, sans-serif',
  '--panel-shadow': '0 1px 2px 0 oklch(0 0 0 / 0.05)',
  '--color-surface': 'light-dark(oklch(1 0 0), oklch(0.145 0 0))',
  '--color-panel': 'light-dark(oklch(1 0 0), oklch(0.205 0 0))',
  '--color-foreground': 'light-dark(oklch(0.145 0 0), oklch(0.985 0 0))',
  '--color-muted': 'light-dark(oklch(0.556 0 0), oklch(0.708 0 0))',
  '--color-border': 'light-dark(oklch(0.922 0 0), oklch(1 0 0 / 0.12))',
  '--color-accent': 'light-dark(oklch(0.205 0 0), oklch(0.922 0 0))',
  '--color-accent-fg': 'light-dark(oklch(0.985 0 0), oklch(0.205 0 0))',
  '--color-hotdog': 'light-dark(oklch(0.52 0.14 155), oklch(0.75 0.15 155))',
  '--color-nothotdog': 'light-dark(oklch(0.556 0 0), oklch(0.708 0 0))',
  '--color-warning': 'light-dark(oklch(0.5 0.13 70), oklch(0.8 0.15 80))',
  '--color-danger': 'light-dark(oklch(0.55 0.21 27), oklch(0.7 0.18 25))',
  '--color-error': 'light-dark(oklch(0.55 0.21 27), oklch(0.7 0.18 25))',
}

const variants: { key: string; name: string; tokens: Tokens }[] = [
  {
    key: 'A',
    name: 'Lab Instrument: cool slate, compact, mono data',
    tokens: {
      '--spacing': '0.21rem',
      '--radius-lg': '0.125rem',
      '--font-sans': 'ui-sans-serif, system-ui, "Segoe UI", sans-serif',
      '--font-display': 'ui-sans-serif, system-ui, sans-serif',
      '--color-surface': 'light-dark(oklch(0.985 0.003 240), oklch(0.17 0.01 240))',
      '--color-panel': 'light-dark(oklch(1 0 0), oklch(0.21 0.012 240))',
      '--color-foreground': 'light-dark(oklch(0.22 0.02 240), oklch(0.94 0.005 240))',
      '--color-muted': 'light-dark(oklch(0.5 0.02 240), oklch(0.7 0.02 240))',
      '--color-border': 'light-dark(oklch(0.88 0.01 240), oklch(0.32 0.015 240))',
      '--color-accent': 'light-dark(oklch(0.5 0.11 200), oklch(0.62 0.11 200))',
      '--color-accent-fg': 'light-dark(oklch(1 0 0), oklch(0.15 0.01 240))',
      '--color-hotdog': 'light-dark(oklch(0.55 0.16 50), oklch(0.75 0.15 60))',
      '--color-nothotdog': 'light-dark(oklch(0.45 0.05 240), oklch(0.78 0.04 240))',
    },
  },
  {
    key: 'B',
    name: 'Certification Authority: navy and paper, serif, stamp',
    tokens: {
      '--spacing': '0.25rem',
      '--radius-lg': '0.375rem',
      '--font-sans': 'ui-sans-serif, system-ui, sans-serif',
      '--font-display': 'Charter, "Iowan Old Style", Georgia, ui-serif, serif',
      '--color-surface': 'light-dark(oklch(0.975 0.008 85), oklch(0.18 0.025 260))',
      '--color-panel': 'light-dark(oklch(0.995 0.004 85), oklch(0.22 0.03 260))',
      '--color-foreground': 'light-dark(oklch(0.24 0.05 260), oklch(0.95 0.01 85))',
      '--color-muted': 'light-dark(oklch(0.48 0.03 260), oklch(0.74 0.02 85))',
      '--color-border': 'light-dark(oklch(0.87 0.015 85), oklch(0.34 0.03 260))',
      '--color-accent': 'light-dark(oklch(0.33 0.1 260), oklch(0.72 0.1 255))',
      '--color-accent-fg': 'light-dark(oklch(0.99 0.004 85), oklch(0.18 0.025 260))',
      '--color-hotdog': 'light-dark(oklch(0.48 0.17 25), oklch(0.72 0.15 25))',
      '--color-nothotdog': 'light-dark(oklch(0.33 0.1 260), oklch(0.78 0.08 255))',
    },
  },
  {
    key: 'C',
    name: 'Brand Forward: mustard and ketchup, roomy, rounded',
    tokens: {
      '--spacing': '0.28rem',
      '--radius-lg': '0.875rem',
      '--font-sans': 'ui-rounded, "SF Pro Rounded", system-ui, sans-serif',
      '--font-display': 'ui-rounded, "SF Pro Rounded", system-ui, sans-serif',
      '--color-surface': 'light-dark(oklch(0.99 0.01 95), oklch(0.16 0.01 60))',
      '--color-panel': 'light-dark(oklch(1 0 0), oklch(0.22 0.015 60))',
      '--color-foreground': 'light-dark(oklch(0.2 0.02 60), oklch(0.96 0.01 95))',
      '--color-muted': 'light-dark(oklch(0.48 0.03 60), oklch(0.74 0.03 80))',
      '--color-border': 'light-dark(oklch(0.9 0.03 95), oklch(0.33 0.02 60))',
      '--color-accent': 'light-dark(oklch(0.5 0.19 28), oklch(0.68 0.17 32))',
      '--color-accent-fg': 'light-dark(oklch(1 0 0), oklch(0.16 0.01 60))',
      '--color-hotdog': 'light-dark(oklch(0.5 0.19 28), oklch(0.72 0.16 35))',
      '--color-nothotdog': 'light-dark(oklch(0.42 0.02 60), oklch(0.8 0.02 80))',
    },
  },
  { key: 'D', name: 'Monochrome: Inter, shadcn-like, roomy like C', tokens: dTokens },
  {
    key: 'E',
    name: 'D + Violet brand accent',
    tokens: {
      ...dTokens,
      '--color-brand': 'light-dark(oklch(0.55 0.25 290), oklch(0.68 0.21 290))',
      '--color-brand-fg': 'light-dark(oklch(1 0 0), oklch(0.15 0 0))',
    },
  },
  {
    key: 'F',
    name: 'D + Electric Blue brand accent',
    tokens: {
      ...dTokens,
      '--color-brand': 'light-dark(oklch(0.55 0.23 262), oklch(0.68 0.18 258))',
      '--color-brand-fg': 'light-dark(oklch(1 0 0), oklch(0.15 0 0))',
    },
  },
  {
    key: 'G',
    name: 'D + Magenta brand accent',
    tokens: {
      ...dTokens,
      '--color-brand': 'light-dark(oklch(0.57 0.25 345), oklch(0.7 0.21 345))',
      '--color-brand-fg': 'light-dark(oklch(1 0 0), oklch(0.15 0 0))',
    },
  },
  {
    key: 'H',
    name: 'D + Mustard Orange brand accent',
    tokens: {
      ...dTokens,
      '--color-brand': 'light-dark(oklch(0.72 0.17 60), oklch(0.76 0.16 65))',
      '--color-brand-fg': 'light-dark(oklch(0.2 0.03 60), oklch(0.18 0.03 60))',
    },
  },
  {
    key: 'I',
    name: 'D + Cyan brand accent',
    tokens: {
      ...dTokens,
      '--color-brand': 'light-dark(oklch(0.56 0.12 220), oklch(0.76 0.13 215))',
      '--color-brand-fg': 'light-dark(oklch(1 0 0), oklch(0.15 0 0))',
    },
  },
  {
    key: 'J',
    name: 'D + Indigo brand accent',
    tokens: {
      ...dTokens,
      '--color-brand': 'light-dark(oklch(0.5 0.24 278), oklch(0.66 0.19 278))',
      '--color-brand-fg': 'light-dark(oklch(1 0 0), oklch(0.15 0 0))',
    },
  },
  {
    key: 'K',
    name: 'D + Fuchsia brand accent',
    tokens: {
      ...dTokens,
      '--color-brand': 'light-dark(oklch(0.55 0.27 318), oklch(0.7 0.24 318))',
      '--color-brand-fg': 'light-dark(oklch(1 0 0), oklch(0.15 0 0))',
    },
  },
  {
    key: 'L',
    name: 'D + Hot Pink brand accent',
    tokens: {
      ...dTokens,
      '--color-brand': 'light-dark(oklch(0.6 0.23 5), oklch(0.72 0.19 5))',
      '--color-brand-fg': 'light-dark(oklch(1 0 0), oklch(0.15 0 0))',
    },
  },
  {
    key: 'M',
    name: 'D + Teal brand accent',
    tokens: {
      ...dTokens,
      '--color-brand': 'light-dark(oklch(0.53 0.1 190), oklch(0.74 0.12 188))',
      '--color-brand-fg': 'light-dark(oklch(1 0 0), oklch(0.15 0 0))',
    },
  },
  {
    key: 'I1',
    name: 'Cyan, Hot Dog = brand cyan',
    tokens: {
      ...dTokens,
      '--color-brand': 'light-dark(oklch(0.56 0.12 220), oklch(0.76 0.13 215))',
      '--color-brand-fg': 'light-dark(oklch(1 0 0), oklch(0.15 0 0))',
      '--color-hotdog': 'light-dark(oklch(0.56 0.12 220), oklch(0.76 0.13 215))',
    },
  },
  {
    key: 'I2',
    name: 'Cyan, Hot Dog = lime',
    tokens: {
      ...dTokens,
      '--color-brand': 'light-dark(oklch(0.56 0.12 220), oklch(0.76 0.13 215))',
      '--color-brand-fg': 'light-dark(oklch(1 0 0), oklch(0.15 0 0))',
      '--color-hotdog': 'light-dark(oklch(0.55 0.16 130), oklch(0.82 0.19 128))',
    },
  },
  {
    key: 'I3',
    name: 'Cyan, Hot Dog = deep emerald',
    tokens: {
      ...dTokens,
      '--color-brand': 'light-dark(oklch(0.56 0.12 220), oklch(0.76 0.13 215))',
      '--color-brand-fg': 'light-dark(oklch(1 0 0), oklch(0.15 0 0))',
      '--color-hotdog': 'light-dark(oklch(0.48 0.15 160), oklch(0.72 0.17 160))',
    },
  },
]

const record = [
  ['Inspection ID', 'INS-2026-12-09-000417'],
  ['Timestamp', '2026-12-09 14:32:07 UTC'],
  ['Classifier version', 'hdc-mock 0.3.1'],
  ['Image hash', 'sha256:9f2c…a71e'],
]

// Customisable: the Confidence below which the Verdict gets a Low Confidence badge
const lowConfidenceThreshold = 80

function Verdict({ hotDog, confidence }: { hotDog: boolean; confidence: number }) {
  const tone = hotDog ? 'var(--color-hotdog)' : 'var(--color-nothotdog)'
  const Icon = hotDog ? CircleCheck : CircleX
  const low = confidence < lowConfidenceThreshold
  return (
    <section
      aria-label="Verdict"
      className="rounded-lg border border-border bg-(--color-panel) p-6 shadow-(--panel-shadow)"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs tracking-widest text-muted uppercase">Verdict</p>
        {low && (
          <span
            className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium"
            style={{
              color: 'var(--color-warning, var(--color-muted))',
              borderColor:
                'color-mix(in oklch, var(--color-warning, var(--color-muted)) 35%, transparent)',
              background:
                'color-mix(in oklch, var(--color-warning, var(--color-muted)) 10%, transparent)',
            }}
          >
            <TriangleAlert aria-hidden className="size-3" />
            Low Confidence
          </span>
        )}
      </div>
      <p
        className="mt-2 flex items-center gap-2 font-(family-name:--font-display) text-4xl font-bold"
        style={{ color: tone }}
      >
        <Icon aria-hidden className="size-8 shrink-0" />
        {hotDog ? 'Hot Dog' : 'Not Hot Dog'}
      </p>
      <div className="mt-4 flex items-center gap-3 text-sm">
        <span className="text-muted">Confidence</span>
        <div className="h-1.5 flex-1 rounded-full bg-border">
          <div
            className="h-full rounded-full"
            style={{ width: `${confidence}%`, background: tone }}
          />
        </div>
        <span className="font-mono tabular-nums">{confidence}%</span>
      </div>
    </section>
  )
}

function Screen({ brand }: { brand: boolean }) {
  return (
    <div className="font-sans">
      <header className="flex items-center gap-6 border-b border-border pb-4">
        <span className="font-(family-name:--font-display) text-lg font-semibold">
          Frankton Inspection &amp; Certification
        </span>
        <nav className="flex gap-4 text-sm">
          <span className="font-semibold">Inspect</span>
          <span className="text-muted">History</span>
          <span className="text-muted">Audit Log</span>
        </nav>
      </header>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="flex flex-col gap-4">
          <h1 className="font-(family-name:--font-display) text-2xl font-semibold">
            New Inspection
          </h1>
          <div className="flex flex-col items-center gap-3 rounded-lg border-2 border-dashed border-border bg-(--color-panel) p-8 text-center text-sm text-muted shadow-(--panel-shadow)">
            <Upload aria-hidden className="size-6" />
            Drop an Image here, or choose a file. JPEG or PNG, up to 10 MB.
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              start={<Upload />}
              className={cn(
                brand &&
                  'bg-(--color-brand) bg-linear-to-b from-white/20 to-transparent text-(--color-brand-fg) shadow-md shadow-(color:--color-brand)/30 hover:bg-(--color-brand)/90',
              )}
            >
              Choose Image
            </Button>
            <Button variant="secondary" start={<Camera />}>
              Use camera
            </Button>
            <Button variant="ghost" start={<QrCode />}>
              Handover
            </Button>
          </div>
          <Input label="Reference (optional)" placeholder="Batch or lot number" />
          <div
            role="alert"
            className="rounded-lg border border-(--color-error,var(--color-danger))/40 bg-(--color-error,var(--color-danger))/10 p-3 text-sm"
          >
            <strong>Error:</strong> The file type is not supported. Use JPEG or PNG.
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <Verdict hotDog confidence={94} />
          <Verdict hotDog={false} confidence={71} />
          <section
            aria-label="Inspection record"
            className="rounded-lg border border-border bg-(--color-panel) shadow-(--panel-shadow)"
          >
            <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">
              Inspection record
            </h2>
            <dl className="divide-y divide-border text-sm">
              {record.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-2">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-mono">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex gap-2 border-t border-border p-3">
              <Button size="sm" variant="secondary">
                Copy record
              </Button>
              <Button size="sm" variant="ghost">
                New Inspection
              </Button>
            </div>
          </section>
        </section>
      </div>
    </div>
  )
}

export function VisualDirectionPrototype() {
  const [params] = useSearchParams()
  const current = variants.find((v) => v.key === params.get('variant')) ?? variants[0]
  return (
    <>
      <div
        className="relative isolate -mx-4 overflow-hidden bg-surface px-4 py-6 pb-20 text-foreground"
        style={current.tokens as CSSProperties}
      >
        {'--color-brand' in current.tokens && (
          <>
            {/* Dot pattern that fades out diagonally from the same corner */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                backgroundImage:
                  'radial-gradient(circle, color-mix(in oklch, var(--color-brand) 22%, transparent) 2.4px, transparent 2.9px)',
                backgroundSize: '20px 20px',
                maskImage: 'linear-gradient(330deg, black, transparent 33%)',
              }}
            />
          </>
        )}
        <Screen brand={'--color-brand' in current.tokens} />
      </div>
      <PrototypeSwitcher variants={variants} />
    </>
  )
}
