# AGENTS.md

Guide for coding agents working in this repository. Keep changes small and the docs in sync.

## Project

Time: a React + TypeScript SPA that calculates net working time (end − start − break). Hosted on Firebase, docs on GitHub Pages. Architecture overview: [`docs/architecture/`](docs/architecture/).

## Commands

| Task                                 | Command                                                         |
| ------------------------------------ | --------------------------------------------------------------- |
| Install                              | `npm ci`                                                        |
| Dev server                           | `npm run dev`                                                   |
| Lint                                 | `npm run lint`                                                  |
| Unit tests (100 % coverage enforced) | `npm run test:coverage`                                         |
| E2E                                  | `npx playwright test`                                           |
| Build                                | `npm run build`                                                 |
| Docs                                 | `pip install -r docs/requirements.txt && mkdocs build --strict` |

Run lint, unit tests and build before every commit. Run `mkdocs build --strict` when `docs/` or `mkdocs.yml` changed.

## Rules

- Business logic goes in `src/util/` as pure functions; components in `src/components/` stay presentational.
- **100 % test coverage is mandatory, no exceptions.** Every new line and branch needs a test; never lower the thresholds in `jest.config.js` or exclude code to reach them. CI fails below 100 %.
- Use stable `data-testid`s and `aria-label`s for anything interactive.
- PR titles follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:` …); they decide the release version.
- Never commit to `main`, never edit `docs/changelog.md` (generated from GitHub Releases), never bump `package.json` version.

## Documentation

The docs are part of the change. Update them in the same PR when you change:

| Change                                       | Update                                         |
| -------------------------------------------- | ---------------------------------------------- |
| Feature or calculation rule                  | `docs/architecture/goals.md`, `runtime.md`     |
| New/renamed module or component              | `docs/architecture/building-blocks.md`         |
| Workflow, hosting, release process           | `docs/architecture/deployment.md`              |
| Testing, state, theming, versioning approach | `docs/architecture/concepts.md`                |
| Significant technical decision               | Add an ADR to `docs/architecture/decisions.md` |
| Known limitation or new risk                 | `docs/architecture/risks.md`                   |
| Commands or setup                            | `docs/guides/` and this file                   |

Style: English, short, tables over prose, diagrams as Mermaid code blocks. Avoid indented Material blocks (`???`, card lists): Prettier breaks them. Add new pages to `nav` in `mkdocs.yml`. The site deploys automatically from `main`.
