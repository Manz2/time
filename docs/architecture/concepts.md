# 6 · Cross-cutting Concepts

## Time handling

All date arithmetic goes through **Day.js**. Business rules live only in `calculateTime`, so the UI never computes durations itself.

## State

Local React state in `App`, results are derived on render. A global store would add complexity without benefit at this size.

## UI & theming

MUI components with a single dark theme (`src/util/theme.ts`). Sizes scale with the viewport (`vw`) to stay usable on phones. Interactive elements carry `aria-label`s and stable `data-testid`s.

## Testing

| Level            | Tool                   | Scope                                             | Gate                              |
| ---------------- | ---------------------- | ------------------------------------------------- | --------------------------------- |
| Unit / component | Jest + Testing Library | Components, `calculateTime`, time-of-day defaults | 100 % branches, lines, functions  |
| End-to-end       | Playwright             | Real browser against preview, staging and live    | Chromium, WebKit, Pixel 5, Chrome |

Tests check behaviour (what the user sees) rather than implementation. Time-dependent tests mock the clock to stay deterministic.

## Versioning

Conventional Commits → semantic-release decides the version and creates tag and GitHub Release. The build reads the tag (`git describe --tags`) into `__APP_VERSION__`; `package.json` keeps `0.0.0` on purpose. Release notes on this site are generated from GitHub Releases.

## Dependency management

Dependabot opens weekly PRs for direct dependencies (no majors). Patch and minor npm updates that pass the full preview pipeline are merged automatically.
