# Portfolio validation evidence

## Baseline — December 5, 2026

[GitHub Actions run 47496721575](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47496721575), commit `0f55ccd82e161c899f4b6a21df4168ef9ea171fd`.

| Job | Result |
| --- | --- |
| Build and regression tests | Passed: 10 tests, 0 failures; frontend build passed |
| Semgrep | Passed (custom rules and configured scope only) |
| Gitleaks | Passed |
| Backend npm audit | Failed: 8 findings (1 critical, 3 high, 4 moderate) |
| Frontend npm audit | Failed: 184 findings (11 critical, 40 high, 124 moderate, 9 low) |
| Backend Trivy | Image built; security scan failed |
| Frontend Trivy | Image built; security scan failed |

Current findings include backend Mongoose, body-parser, multer and proxy-addr, legacy frontend build dependencies and OS packages in runtime images (including BusyBox, OpenSSL and libxml2). Counts are npm audit findings, not unique confirmed exploitable application vulnerabilities. The scan database changes over time.

## Remediation

- Apply Alpine package upgrades to runtime stages and pull fresh base images during CI.
- Generate compatible dependency lockfile changes on an isolated remediation branch, without forced major-version upgrades or lifecycle scripts.
- Review generated changes and rerun all gates before claiming improvement.
- The legacy react-scripts 4 toolchain may require a separate migration. Do not remove or suppress findings simply to pass CI.

No live database, browser session, deployment or actual network isolation has been verified. The academic September scan evidence is separate from these new results. Do not deploy this application publicly.
