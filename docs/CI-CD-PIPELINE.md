# DevSecOps pipeline

The portfolio workflow runs on main pushes, pull requests to main and manual dispatch. Jobs are independent so failures do not hide unrelated results. No registry push, deployment, real credentials or public service is used.

| Job | Enforcement |
| --- | --- |
| Build and regression tests | Backend syntax, Node test runner, dependency installs and frontend compilation must pass |
| Semgrep SAST | Custom rules are blocking with --error; limited rules and scope, not a comprehensive audit |
| npm audit | Both lockfiles; High/Critical findings block; lower severities still appear in audit output |
| Gitleaks | Full local repository history; findings block; comments and report artifact uploads disabled |
| Docker / Trivy | Both images independently built; High/Critical findings block, including unfixed findings |

The tests use mocked database operations and synthetic identities, and exercise route handlers and middleware directly. No live database, browser session, HTTP listener or deployed application is tested. Tests are new portfolio work, not original assignment evidence.

This is an initial validation workflow; action release tags and the unpinned Semgrep package are remaining supply-chain hardening items. No real deployment secret needs to be configured in GitHub Actions for these checks. Inspect private logs before public release, especially any secret-scan findings. Rotate exposed values rather than simply deleting them.

## How to run

Open the Actions tab, select DevSecOps validation, and use Run workflow on main. The workflow also starts automatically after commits. Inspect failed jobs individually. Do not weaken thresholds merely to obtain a green run. Record actual outcomes and separate historical evidence from new runs.

See [portfolio validation evidence](TESTING.md) for verified baseline outcomes and remediation status.
