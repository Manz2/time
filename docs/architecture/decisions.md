# 7 · Architecture Decisions

Short ADRs in the form context → decision → consequence. All are _accepted_.

## ADR-1 · Pure client-side SPA

- **Context** The calculation needs no data beyond three inputs.
- **Decision** Static React SPA, no backend.
- **Consequence** Zero runtime cost and attack surface; nothing can be stored or synced across devices.

## ADR-2 · Firebase Hosting with channels

- **Context** Each PR and each release should be testable on a real URL before users see it.
- **Decision** Firebase Hosting preview channels per PR, a `staging` channel, promotion via `hosting:clone`.
- **Consequence** Instant rollbacks and identical artifacts across stages; vendor lock-in is low because the output is plain static files.

## ADR-3 · Release first, build once

- **Context** The app should show its released version, and `main` is protected.
- **Decision** semantic-release runs first and only tags; the version is injected at build time.
- **Consequence** No bot commits on `main`; `package.json` version is meaningless by design.

## ADR-4 · 100 % unit coverage + multi-browser E2E

- **Context** Small code base, high correctness expectations, fully automated deploys.
- **Decision** Enforce 100 % coverage in Jest and run Playwright on every stage.
- **Consequence** Safe auto-merges and auto-deploys; every new branch needs a test.

## ADR-5 · Docs as code with MkDocs + Mermaid

- **Context** Docs drift when they live outside the repo; image diagrams go stale.
- **Decision** Markdown in `docs/`, arc42-lite structure, Mermaid diagrams, published by the production workflow.
- **Consequence** Docs are reviewed in PRs, built strictly in CI and always match the live release.
