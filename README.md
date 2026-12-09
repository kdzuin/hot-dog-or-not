# Hot Dog or Not

An Operator submits an Image. The Classifier decides if the Image shows a hot dog. The app shows the Verdict and its Confidence. The terms are in [GLOSSARY.md](GLOSSARY.md).

React, TypeScript, Vite, Tailwind v4, Base UI, React Router, Storybook.

Live: [app](https://hot-dog-or-not-steel.vercel.app) · [Storybook](https://hot-dog-or-not-storybook.vercel.app)

## Develop

```sh
nvm use
pnpm install
pnpm dev         # app on :5173
pnpm storybook   # Storybook on :6006
pnpm test        # tests and story tests in Chromium
pnpm typecheck
pnpm build
```

## Architecture

```
src/
  classifier/   Classifier interface (types.ts) and the mock (mock.ts)
  inspection/   Inspection state machine, useInspection hook, Inspection record helpers
  handover/     Handover state machine, relay interface, mock relay, useHandover hook
  history/      History store interface, mock, useHistory hook
  audit/        Audit Log interface, mock, useAuditEvents hook
  verify/       RecordVerifier interface, Inspection ID check, mock
  components/   UI components, each with stories
  pages/        Route pages and the nav items
  foundations/  Design token stories
  lib/          cn(), theme, JSON download, and Image validation helpers
  router.tsx    Routes
  index.css     Design tokens. Each token holds its light and dark value.
```

Routes:

| Path                     | Page       | Purpose                                |
| ------------------------ | ---------- | -------------------------------------- |
| `/`                      | `Inspect`  | Submit an Image and get a Verdict.     |
| `/history`               | `History`  | List past Inspections.                 |
| `/audit-log`             | `AuditLog` | List Audit Log entries.                |
| `/verify/:inspectionId?` | `Verify`   | Do a Verification of an Inspection ID. |
| `/capture/:sessionId`    | `Capture`  | The phone side of a Handover.          |

The flow of one Inspection:

1. A page calls `useInspection()`.
2. The hook creates one Inspection state machine. The machine gets a `Classifier` as a dependency.
3. The machine calls `classifier.classify(image, { signal })`.
4. The Classifier resolves with a `Classification` (Verdict, Confidence, Classifier version), or rejects with a `ClassifierError`.
5. The machine goes to a Verdict state or to an Error state. The page renders that state.

The UI and the machine know only the `Classifier` interface. They do not know the mock.

## Mocks

The MVP uses mocks behind each interface. The UI knows only the interfaces.

| Interface           | Mock                   | Notes                                                       |
| ------------------- | ---------------------- | ----------------------------------------------------------- |
| `Classifier`        | `createMockClassifier` | Deterministic: the same Image always gets the same Verdict. |
| `HandoverRelay`     | `createMockRelay`      | A fake phone connects, then sends a 1×1 PNG, on timers.     |
| `InspectionHistory` | `createMockHistory`    | Seeded entries. New entries stay in memory.                 |
| `AuditLog`          | `createMockAuditLog`   | Seeded events. Append only.                                 |
| `RecordVerifier`    | `createMockVerifier`   | Knows the seed records only.                                |

URL parameters control the Classifier mock on `/`:

| Parameter                       | Effect                                       |
| ------------------------------- | -------------------------------------------- |
| `?verdict=hot-dog\|not-hot-dog` | Force the Verdict.                           |
| `?latency=<ms>`                 | Set the delay. The default is 1200 ms.       |
| `?fail=1`                       | Reject every Inspection with code `failure`. |

On `/verify`, `?latency=<ms>` (default 600 ms) and `?fail=1` control the verifier mock.

## Replace the mock Classifier

1. Write a module that implements `Classifier` from `src/classifier/types.ts`:

   ```ts
   import { ClassifierError, VERDICTS, type Classifier } from '@/classifier'

   export function createHttpClassifier(endpoint: string): Classifier {
     const version = 'http-1.0.0'
     return {
       version,
       async classify(image, options) {
         let response: Response
         try {
           response = await fetch(endpoint, {
             method: 'POST',
             body: image,
             signal: options?.signal,
           })
         } catch (error) {
           if (options?.signal?.aborted)
             throw new ClassifierError('aborted', 'The Inspection was cancelled.')
           throw new ClassifierError('failure', String(error))
         }
         if (!response.ok) throw new ClassifierError('failure', `HTTP ${response.status}`)
         const body: unknown = await response.json().catch(() => null)
         const { verdict, confidence } = (body ?? {}) as Record<string, unknown>
         const validVerdict = VERDICTS.find((v) => v === verdict)
         if (!validVerdict || typeof confidence !== 'number' || confidence < 0 || confidence > 1) {
           throw new ClassifierError('failure', 'The Classifier sent an invalid response.')
         }
         return { verdict: validVerdict, confidence, classifierVersion: version }
       },
     }
   }
   ```

2. Keep the contract:
   - Resolve with a `verdict` of `'Hot Dog'` or `'Not Hot Dog'` only. There is no third value.
   - Give `confidence` between 0 and 1.
   - Reject only with `ClassifierError`. Use code `aborted` when the signal aborts, and `failure` for all other problems.
3. Pass it to the hook: `useInspection({ classifier: createHttpClassifier(url) })`. To change the default for all pages, change the fallback in `src/inspection/useInspection.ts`.
4. Test the new Classifier as `src/classifier/mock.test.ts` tests the mock.

## Deploy

Two Vercel projects deploy from this repo:

| Target    | Config                  | Output             |
| --------- | ----------------------- | ------------------ |
| App       | `vercel.json`           | `dist`             |
| Storybook | `vercel.storybook.json` | `storybook-static` |

Vercel detects Vite for the app. `vercel.json` rewrites all paths to `index.html`, so client routes work on reload.

Deploy from the CLI:

```sh
vercel login
pnpm deploy:app        # links the hot-dog-or-not project, then deploys
pnpm deploy:storybook  # links the hot-dog-or-not-storybook project, then deploys
```

Each script runs `vercel link` first, so it always deploys to its own project. A CLI deploy with `--local-config vercel.storybook.json` does not read `vercel.json`.

A Git deploy reads only `vercel.json`. For Git deploys of Storybook, set the same values as `vercel.storybook.json` in the Vercel dashboard: build command `pnpm build-storybook`, output directory `storybook-static`. The rewrite in `vercel.json` then also applies to Storybook. Static files take priority over the rewrite, so Storybook still works.
