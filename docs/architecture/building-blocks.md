# 3 · Building Blocks

## Level 1 · Modules

```mermaid
flowchart TB
    main["main.tsx<br/><small>bootstrap</small>"] --> App

    subgraph components["src/components · UI"]
        App["App<br/><small>state + composition</small>"]
        TimeInput["TimeInput<br/><small>picker + ±15 min</small>"]
        Time["Time<br/><small>result + copy</small>"]
        GitHub["GitHub<br/><small>link + version</small>"]
    end

    subgraph util["src/util · logic"]
        calc["calculateTime()"]
        theme["darkTheme"]
    end

    App --> TimeInput & Time & GitHub
    App --> calc
    App --> theme
    calc --> dayjs[("Day.js")]
    TimeInput --> mui[("MUI X TimePicker")]
```

| Block           | Responsibility                                                                                | Notes                                           |
| --------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `App`           | Owns the three times as local state, sets defaults, renders the layout.                       | Single source of truth; no global store needed. |
| `TimeInput`     | Controlled time field plus ±15 min buttons with quarter-hour snapping.                        | Stateless; reports changes via `onChange`.      |
| `Time`          | Displays the result, copies it to the clipboard, shows a snackbar.                            | Keyboard accessible (`Enter`/`Space`).          |
| `GitHub`        | Repository link and the build version (`__APP_VERSION__`).                                    | Version is injected by Vite at build time.      |
| `calculateTime` | Pure function: `end − start − break`, wraps over midnight, returns `HH:mm` or `Invalid time`. | No UI dependency; the core business rule.       |
| `darkTheme`     | MUI theme.                                                                                    | One place for visual tokens.                    |

## Source layout

```text
src/
├── main.tsx            # React root
├── components/         # UI blocks + their *.test.tsx
└── util/               # pure logic + theme
tests/                  # Playwright E2E specs
docs/                   # this site (MkDocs)
.github/workflows/      # CI/CD
```
