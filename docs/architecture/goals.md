# 1 · Goals & Constraints

## Requirements

| ID  | Requirement                                                                      |
| --- | -------------------------------------------------------------------------------- |
| F1  | Enter start, end and break time (24 h format).                                   |
| F2  | Show net working time `HH:mm` live; shifts across midnight are supported.        |
| F3  | Adjust every time in ±15 min steps, snapping to the next quarter hour.           |
| F4  | Copy the result to the clipboard with one click or key press.                    |
| F5  | Defaults: 08:00–17:00 with 1 h break; after noon the end time defaults to _now_. |

## Quality goals

| Priority | Quality             | Scenario                                                                                              |
| -------- | ------------------- | ----------------------------------------------------------------------------------------------------- |
| 1        | **Correctness**     | Every input combination yields the right result or `Invalid time`; guarded by 100 % unit coverage.    |
| 2        | **Deployability**   | A merge to `main` reaches production without manual steps and rolls back by itself if live is broken. |
| 3        | **Usability**       | Works one-handed on a phone; large, scalable inputs, keyboard accessible.                             |
| 4        | **Maintainability** | A new contributor understands the code base in under an hour.                                         |

## Constraints

- Static client only: no backend, no user data, no persistence.
- Hosting on Firebase Hosting (project `time-97992`).
- GitHub as single platform for code, CI/CD, releases and docs.
- `main` is protected; nothing is committed back to it by automation.
