# Development

## Setup

```bash
npm ci
npm run dev          # http://localhost:5173
```

## Commands

| Task                   | Command                                                                         |
| ---------------------- | ------------------------------------------------------------------------------- |
| Lint / fix             | `npm run lint` · `npm run lint:fix` · `npx prettier --write .`                  |
| Unit tests             | `npm test` · `npm run test:coverage`                                            |
| E2E (local dev server) | `npx playwright test`                                                           |
| Debug one E2E test     | `npx playwright test tests/time.spec.ts:68 --project=chromium --headed --debug` |
| Production build       | `npm run build`                                                                 |
| Docs preview           | `pip install -r docs/requirements.txt && mkdocs serve`                          |

## Conventions

PR titles follow [Conventional Commits](https://www.conventionalcommits.org/); they become the squash commit and decide the next version.

| Prefix                                              | Release |
| --------------------------------------------------- | ------- |
| `fix:` `perf:`                                      | patch   |
| `feat:`                                             | minor   |
| `feat!:` or `BREAKING CHANGE:`                      | major   |
| `chore:` `docs:` `test:` `refactor:` `style:` `ci:` | none    |

## Docs

Rules for keeping docs in sync (also for coding agents) are in [`AGENTS.md`](https://github.com/Manz2/time/blob/main/AGENTS.md).

Edit Markdown in `docs/`, diagrams are Mermaid code blocks. PRs build the site with `--strict`; the production workflow publishes it to [GitHub Pages](https://manz2.github.io/time/).
