# Introduction

This project demonstrates a complete CI/CD setup built around GitHub Actions. The pipeline ensures reliable testing, preview environments, and production deployment.

# CI/CD Pipeline Stages

1. Pull Request Workflow

    - Install dependencies
    - Run ESLint
    - Run Jest unit tests with coverage
    - Build the project
    - Deploy a temporary Firebase Hosting preview channel
    - Run Playwright E2E tests against the preview environment
    - Publish Playwright reports as build artifacts

2. Production Deployment Workflow
Triggered on pushes to main (and dispatched after Dependabot auto-merges). Only one production run is active at a time (`concurrency: production`); a newer run waits instead of racing.
    - Run semantic-release (see below), so the build knows its version
    - Install dependencies, lint, unit tests, security audit
    - Upload coverage to Codecov
    - Build once, with the release tag stamped into the app (`__APP_VERSION__`)
    - Deploy that build to the Firebase `staging` channel
    - Run the full Playwright suite against staging
    - Promote the exact staging build to live (`firebase hosting:clone`)
    - Smoke test live with Playwright (Chromium)
    - If the live smoke test fails: automatically roll back live to the version that was live before
    - Generate the release notes page from GitHub Releases and publish reports and documentation to GitHub Pages

3. Scheduled Dependency Updates
Dependabot runs weekly to update direct dependencies except major versions.

## Automated Release

Releases are fully automated and run as the first job of the production workflow on `main`.
semantic-release performs the following steps:

1. **Analyze commit messages** using the Conventional Commits format.
2. **Determine the next version** (patch, minor, major).
3. **Create a Git tag** for the release.
4. **Create a GitHub Release** including auto-generated release notes.

Nothing is committed back to `main` (the branch is protected). Instead:

- The app version comes from the latest tag (`git describe --tags`) at build time and is shown in the app.
- The release notes page (`docs/changelog.md`) is generated from GitHub Releases when the docs are deployed.

### Branch Strategy
Release automation only runs on the `main` branch.  
Pull requests are validated using a PR title linter to ensure that all PR titles follow the Conventional Commits format. This guarantees predictable and consistent versioning during the release step.

### Benefits
- No manual tagging  
- No manual changelog editing  
- Prevents inconsistent versioning  
- Provides clear release notes for every version  
- Works seamlessly with automated deployments


# Goals of the Pipeline

- Prevent merging untested code
- Provide preview environments for every pull request
- Automatically validate UI behavior with E2E tests
- Produce transparent build artifacts and reports
- Enforce code quality with linting and formatting

# Diagram
```plantuml
@startuml
title CI/CD Pipeline Overview

actor Developer

Developer -> GitHub : Push / Pull Request

' PR Pipeline
GitHub -> "GitHub Actions\nPR Workflow" : Trigger
"GitHub Actions\nPR Workflow" -> Node : Install deps
"GitHub Actions\nPR Workflow" -> ESLint : Run lint
"GitHub Actions\nPR Workflow" -> Jest : Run unit tests
"GitHub Actions\nPR Workflow" -> Vite : Build application
"GitHub Actions\nPR Workflow" -> Firebase : Deploy Preview Channel
"GitHub Actions\nPR Workflow" -> Playwright : Run E2E tests\nagainst Preview
Playwright --> "GitHub Actions\nPR Workflow" : Upload HTML report

' Merge to Main
Developer -> GitHub : Merge to main branch

' Production Pipeline
GitHub -> "GitHub Actions\nProd Workflow" : Trigger
"GitHub Actions\nProd Workflow" -> "semantic-release" : Tag + GitHub Release
"GitHub Actions\nProd Workflow" -> Node : Install deps
"GitHub Actions\nProd Workflow" -> ESLint : Run lint
"GitHub Actions\nProd Workflow" -> Jest : Run tests with coverage
"GitHub Actions\nProd Workflow" -> Codecov : Upload coverage
"GitHub Actions\nProd Workflow" -> Vite : Build once (with version)
"GitHub Actions\nProd Workflow" -> Firebase : Deploy staging channel
"GitHub Actions\nProd Workflow" -> Playwright : Run E2E tests\nagainst staging
"GitHub Actions\nProd Workflow" -> Firebase : Promote staging to live
"GitHub Actions\nProd Workflow" -> Playwright : Smoke test live
"GitHub Actions\nProd Workflow" -> Firebase : Roll back on failure
"GitHub Actions\nProd Workflow" -> GitHubPages : Publish Playwright reports

' Dependabot
"Dependabot" -> GitHub : Weekly dependency update PR

@enduml
```