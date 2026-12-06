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

## Remediation evidence — December 5, 2026

- [Second main run](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47497919399): build/tests, Semgrep, Gitleaks and frontend Trivy passed; both npm audit jobs and backend Trivy failed. Frontend runtime image passed the High/Critical threshold after Alpine upgrades.
- [Compatible update preview](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47497967323): backend candidate 2 Moderate findings (0 High/Critical), frontend candidate 175 findings (9 Low, 120 Moderate, 36 High, 10 Critical).
- [Diff review run](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47498513033): backend candidate gate passed; frontend candidate gate failed. Exact lockfile patches reviewed and applied with context validation. Repeat build and scan results are pending. No threshold was changed.

## Integrated migration evidence

- [Third main run](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47499388170): six of seven jobs passed, including 10/10 regression tests, both Trivy gates, backend audit (2 Moderate findings), Semgrep and Gitleaks. Frontend audit failed with 175 findings.
- [Vite preview](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47500039775): Vite 7.3.8 production build passed; npm audit reported zero vulnerabilities.
- [Lockfile verification](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47500349972): exact tested artifact checksum passed. Lockfile SHA-256 b9ebcf330a65c689d7103e6f7f4def5826bce27f5faee36b87c5a5e815e879b3; Git blob 0d97ebf09a566cd9a8139d1ebdb107f26412f2a0. Manifest compatibility and registry integrity fields reviewed. Integrated validation pending.

## Final integrated validation — December 5, 2026

[Run 47532604322](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47532604322), commit `bb13673ef2f195217ef56fd908465aabae68969e`: 7/7 jobs passed. Backend regression tests: 10/10; frontend production build passed (5.77 s); Semgrep: four custom rules on seven files, zero findings; Gitleaks: no leaks detected; frontend npm audit: zero findings; backend npm audit: two Moderate findings; both application container High/Critical gates passed. No security gate was relaxed. These are dated results for this source snapshot, not a live deployment or comprehensive security certification. MongoDB image was not included in the two image scans.

## Post-media-cleanup validation

[Run 47533943980](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47533943980) passed 7/7 jobs at commit `968f7dbb182113dc5a9eabbaf8f493737bf307e0`; 10 tests passed, frontend audit 0, backend audit 2 Moderate, custom Semgrep 0 findings, no Gitleaks leaks, both application image gates passed. Later release-preparation edits require their own validation.

## Rewritten history validation — December 6, 2026

[Run 47621967260](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47621967260), rewritten main `5c2baaf818c84c9b19071ad915194d8824496083`: all seven jobs passed, 10/10 backend mocked tests, frontend audit zero findings, backend audit two Moderate, four custom Semgrep rules on seven files zero findings, Gitleaks no leaks, both application image gates passed. The current source tree was preserved during history cleanup. Historical CI runs refer to pre-rewrite commit identifiers; no claim of live browser/database or network isolation validation is made.

## Documentation verification — December 6, 2026

[Run 47622403718](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47622403718) completed with all seven jobs successful at commit `ecae574f65a6516ea21fdb238ebc8bda91ef9b6d`. Subsequent publication-decision edits are documentation-only; they are not a new runtime test or copyright clearance.
