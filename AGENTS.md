<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->

## Tests

Test behavior, state flags and accessibility: for a disabled control, assert `toBeDisabled()`. Leave looks (class names, color, opacity, cursor) to visual review, because style assertions add friction.

## Commits

The pre-commit hook formats and lints staged files, then runs the typecheck and all tests. When it fails, fix the cause and commit again. Never skip it (`--no-verify`, `HUSKY=0`) and never weaken a check or delete a test to get a commit through, unless the user asks.

Use semantic commit messages: `type(scope): summary`. The scope is optional. Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.

## Communication

Write in Simplified Technical English at about 80% strictness: short sentences, active voice, one instruction per sentence, the same term for the same thing. Technical names and code stay as they are. The user can change the level for a session.

Be extremely concise. When concision conflicts with Simplified Technical English, Simplified Technical English wins: keep the grammar.

## Agent skills

### Issue tracker

GitHub Issues in `kdzuin/hot-dog-or-not`, through the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
