# 4 · Runtime View

## Calculating the working time

Every change re-renders `App`, which derives the result. There is no stored result that could drift out of sync.

```mermaid
sequenceDiagram
    actor U as User
    participant TI as TimeInput
    participant A as App (state)
    participant C as calculateTime
    participant T as Time

    U->>TI: types time or clicks ±15
    TI->>A: onChange(newTime)
    A->>A: setState → re-render
    A->>C: calculateTime(start, end, break)
    C-->>A: "07:45" | "Invalid time"
    A->>T: render result
    U->>T: click / Enter
    T->>T: clipboard.writeText + snackbar
```

## Rules inside `calculateTime`

1. Times are normalised to today, only `HH:mm` counts.
2. If end < start, end moves to the next day (night shift).
3. Break duration = its hours × 60 + minutes.
4. Negative totals return `Invalid time`, otherwise zero-padded `HH:mm`.
