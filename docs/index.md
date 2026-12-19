---
hide:
  - navigation
  - toc
---

<div class="hero" markdown>

# Time

A single-page calculator for daily working hours: **end − start − break**.
React + TypeScript, hosted on Firebase, released fully automatically.

[Open the app](https://time-97992.web.app){ .md-button .md-button--primary }
[Source on GitHub](https://github.com/Manz2/time){ .md-button }

</div>

<div class="tm-cards">
  <a class="tm-card" href="architecture/goals/"><span class="tm-card__num">01</span><strong>Architecture</strong><span>Goals, context, building blocks, runtime, deployment and decisions, structured after arc42.</span></a>
  <a class="tm-card" href="architecture/deployment/"><span class="tm-card__num">02</span><strong>Delivery pipeline</strong><span>How a commit travels from pull request to staging, live and rollback.</span></a>
  <a class="tm-card" href="guides/development/"><span class="tm-card__num">03</span><strong>Development</strong><span>Local setup, commands and commit conventions.</span></a>
  <a class="tm-card" href="guides/testing/"><span class="tm-card__num">04</span><strong>Test reports</strong><span>Latest Playwright and coverage reports from production.</span></a>
</div>

## At a glance

| Aspect            | Details                                                                    |
| ----------------- | -------------------------------------------------------------------------- |
| **Purpose**       | Calculate net working time from start, end and break                       |
| **Stack**         | React 19, TypeScript, MUI, Day.js, Vite                                    |
| **Hosting**       | Firebase Hosting (`staging` channel → `live`)                              |
| **Quality gates** | ESLint, Jest (100 % coverage), Playwright on 4 browser profiles            |
| **Releases**      | semantic-release from Conventional Commits                                 |
| **Docs**          | This site, built with MkDocs and deployed to GitHub Pages on every release |
