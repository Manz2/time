# Testing

|              | Unit / component                                   | End-to-end                                             |
| ------------ | -------------------------------------------------- | ------------------------------------------------------ |
| Tool         | Jest + React Testing Library                       | Playwright                                             |
| Location     | `src/**/*.test.ts(x)`                              | `tests/*.spec.ts`                                      |
| Runs against | jsdom                                              | PR preview, staging, live (smoke)                      |
| Gate         | 100 % coverage (`jest.config.js`)                  | All projects green                                     |
| Report       | [Coverage](https://manz2.github.io/time/coverage/) | [Playwright](https://manz2.github.io/time/playwright/) |

## Guidelines

- Test what the user sees; select elements by role or `data-testid`.
- Mock the clock for time-of-day logic (see `App.beforeNoon` / `App.afterNoon`).
- Tag desktop-only E2E tests with `@desktopOnly`; they are skipped on mobile.
- Set `BASE_URL` to run E2E against a deployed environment.
