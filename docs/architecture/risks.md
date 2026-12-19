# 8 · Risks & Technical Debt

| Item                                               | Impact                            | Mitigation                                                                                   |
| -------------------------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------- |
| Time zone / DST edge cases                         | Wrong result on DST switch nights | Only `HH:mm` is used, so a shift crossing a DST change is off by one hour; accepted for now. |
| Breaks ≥ 24 h impossible, shifts > 24 h impossible | None in practice                  | By design.                                                                                   |
| Flaky E2E on third-party browsers                  | Blocked releases                  | Retries in CI, traces on first retry.                                                        |
| Firebase service account in secrets                | Deploy access if leaked           | Stored base64 in GitHub Secrets, file removed after each run.                                |
| Clipboard API needs a secure context               | Copy fails on plain HTTP          | Hosting is HTTPS only.                                                                       |
