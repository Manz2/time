# 5 · Deployment & Delivery

## Infrastructure

```mermaid
flowchart LR
    subgraph gh["GitHub"]
        repo["Repository<br/>main + PR branches"]
        actions["GitHub Actions"]
        pages["GitHub Pages<br/>docs · playwright · coverage"]
    end
    subgraph fb["Firebase Hosting · time-97992"]
        prev["pr-&lt;n&gt; channels"]
        stag["staging channel"]
        live["live<br/>time-97992.web.app"]
    end
    repo --> actions
    actions --> prev
    actions --> stag
    stag -- "hosting:clone" --> live
    actions --> pages
```

## Pipeline

```mermaid
flowchart TB
    subgraph PR["Pull request"]
        direction LR
        ci["Lint · Unit tests<br/>Audit · Build · Docs"] --> preview["Preview channel<br/>pr-&lt;n&gt;"] --> e2e["Playwright<br/>vs. preview"]
    end
    subgraph MAIN["Push to main"]
        direction LR
        rel["semantic-release<br/>tag + release"] --> build["Test + build once<br/>with version"] --> staging["Deploy staging"] --> e2es["Playwright<br/>vs. staging"]
    end
    subgraph LIVE["Go live"]
        direction LR
        promote["Promote<br/>staging → live"] --> smoke{"Smoke test"}
        smoke -- pass --> docs["Docs + reports<br/>→ GitHub Pages"]
        smoke -- fail --> rollback["Roll back to<br/>previous live"]
    end
    e2e -- merge --> rel
    e2es --> promote
```

| Workflow                | Trigger                | Result                                                                                   |
| ----------------------- | ---------------------- | ---------------------------------------------------------------------------------------- |
| `deploy-preview.yml`    | PR to `main`           | Preview URL commented on the PR, E2E report artifact; eligible Dependabot PRs auto-merge |
| `deploy-production.yml` | Push to `main`, manual | Release, staging, live, rollback, Pages                                                  |
| `pr-title-lint.yml`     | PR opened/edited       | Enforces Conventional Commit titles                                                      |

**Key properties**

- _Build once, promote the artifact_: live gets exactly the bytes tested on staging.
- _Serialised_: `concurrency: production` lets only one production run proceed at a time.
- _Self-healing_: a failing live smoke test restores the previous live version.
- _Docs as code_: documentation is deployed by the same run, so it always matches what is live.
