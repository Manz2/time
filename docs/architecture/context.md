# 2 · Context & Scope

The app runs entirely in the browser. The only external systems are those that build, host and report on it.

```mermaid
flowchart LR
    user(["👤 User"])
    dev(["👩‍💻 Developer"])

    subgraph sys["Time"]
        app["Time SPA<br/><small>React · TypeScript</small>"]
    end

    gh["GitHub<br/><small>Repo · Actions · Releases · Pages</small>"]
    fb["Firebase Hosting"]
    cc["Codecov"]

    user -- "uses via browser" --> app
    fb -- "serves static bundle" --> app
    dev -- "pushes code, opens PRs" --> gh
    gh -- "deploys preview / staging / live" --> fb
    gh -- "uploads coverage" --> cc
    gh -- "publishes docs + reports" --> pages["GitHub Pages"]
```

| Neighbour        | Interface                        | Purpose                                   |
| ---------------- | -------------------------------- | ----------------------------------------- |
| User             | Browser (HTTPS)                  | Enters times, reads and copies the result |
| Firebase Hosting | Static files from `dist/`        | Preview channels, `staging`, `live`       |
| GitHub Actions   | Workflows in `.github/workflows` | Build, test, release, deploy              |
| GitHub Pages     | Static site                      | This documentation and test reports       |
| Codecov          | Upload action                    | Coverage history and PR badges            |
