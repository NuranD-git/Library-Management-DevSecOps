# Library Management System — DevSecOps

**Collaborative academic cybersecurity project | IE3142 DevOps Security | Group 47 | 2026**

A security-focused adaptation of an existing MIT-licensed MERN library management application. The academic project combined STRIDE threat modelling, secure coding, containerization and automated security scanning.

> Academic security lab and portfolio project. Automated CI validation has passed all seven jobs on the dated snapshots below. Not production-ready: do not deploy publicly or use real library/member data. Live application testing remains pending.

## My contribution

**[nuranlk](https://github.com/nuranlk) (formerly NuranD-git) — Member 4: DevSecOps Pipeline Implementation & Security Automation**

The submitted group report (Appendix C, p. 24) assigns me GitHub Actions CI/CD, four security checks, secrets management, dependency and Docker image upgrades, and repository documentation. The original Nuran branch contains 21 commits attributed to my GitHub account. See [contributions](docs/CONTRIBUTIONS.md) for evidence and team attribution.

## Project scope

- MERN architecture: React, Express/Node.js and MongoDB.
- STRIDE threat model across four trust boundaries.
- Four documented secure coding case studies.
- GitHub Actions with Semgrep, npm audit, Gitleaks and Trivy.
- Docker-based delivery and environment-based secrets configuration.

## Historical academic results (September 2026)

| Check | Reported result |
| --- | --- |
| Custom Semgrep scan | 13 to 0 findings |
| npm audit | 17 to 0 vulnerabilities in reported local remediation scan |
| Trivy | 0 Critical, 4 High, 14 Medium, 32 Low residual findings |

These are historical results with scope and policy limitations, not fresh scans or a security certification. The original master CI run succeeded with report-only dependency and image scans; the latest Nuran full workflow failed its backend dependency audit and backend image scan. See [historical CI evidence](docs/CI-EVIDENCE.md).

## Portfolio preparation

The original branches have distinct histories and security implementations. This portfolio copy uses the master application and selected security design improvements inspired by the Nuran branch. It removes temporary test authentication, enforces server-side administrator checks, introduces JWT sign-in, limits published ports, and restores npm TLS verification. These changes are subsequent portfolio maintenance, not original assignment evidence. Backend regression tests and frontend compilation have passed; live functional tests remain pending.

## DevSecOps validation

The [security workflow](.github/workflows/security.yml) includes backend regression tests, frontend build, Semgrep, npm audit, Gitleaks and Trivy. High/Critical dependency and image findings block the workflow. See [pipeline policy](docs/CI-CD-PIPELINE.md) and [Actions](https://github.com/nuranlk/Library-Management-DevSecOps/actions). The [first portfolio run](https://github.com/nuranlk/Library-Management-DevSecOps/actions/runs/47496721575) passed all 10 backend regression tests, frontend build, Semgrep and Gitleaks; dependency and container gates failed. The [subsequent main run](https://github.com/nuranlk/Library-Management-DevSecOps/actions/runs/47499388170) passed six of seven jobs. The [Vite migration preview](https://github.com/nuranlk/Library-Management-DevSecOps/actions/runs/47500039775) built successfully and reported zero frontend npm vulnerabilities. Its exact verified lockfile is included in this integrated snapshot; the [integrated validation run](https://github.com/nuranlk/Library-Management-DevSecOps/actions/runs/47532604322) passed all seven jobs on December 5, 2026. Ten mocked backend regression tests passed; frontend npm audit reported zero findings and backend audit reported two Moderate findings. Both image scans passed the High/Critical gate. See [verified results and remediation](docs/TESTING.md).

## Technical report

[Read the sanitized portfolio technical report (PDF)](reports/Library-Management-DevSecOps-Technical-Report.pdf). This report distinguishes original group contributions from later AI-assisted portfolio changes and records the verified source snapshot and residual risks.

## Publication and validation scope

The [post-rewrite validation](https://github.com/nuranlk/Library-Management-DevSecOps/actions/runs/47621967260) and [subsequent documentation validation](https://github.com/nuranlk/Library-Management-DevSecOps/actions/runs/47622403718) passed all seven jobs on December 6, 2026. The portfolio source was sanitized and all three branch histories were rewritten to remove identified inherited media and contact placeholders. Residual historical object access remains possible; full third-party media rights clearance is not established. See [publication review](docs/PUBLICATION-REVIEW.md). Earlier CI evidence and PDF commit references describe pre-rewrite snapshots. Live browser, database and network isolation tests remain outstanding.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Threat model](docs/THREAT-MODEL.md)
- [Remediation and limitations](docs/VULNERABILITY-REMEDIATION.md)

## Attribution and licensing

- Original application: [iampranavdhar](https://github.com/iampranavdhar), copyright Sai Pranavdhar Reddy N (2022).
- Academic adaptation: [ChamikaR04/DevOps_Project](https://github.com/ChamikaR04/DevOps_Project), Group 47.
- Reference snapshots: [master 050f1c3](https://github.com/ChamikaR04/DevOps_Project/commit/050f1c3d6dd808bb57e2eae159630262badb3d31), [Nuran 414289a](https://github.com/ChamikaR04/DevOps_Project/commit/414289aedb68b584b17615f87426d250327fb183).
- Team redistribution permission confirmed by the portfolio maintainer.
- Original [MIT license](LICENSE) retained. No claim of sole authorship.

Account name note: the portfolio maintainer changed their GitHub username from `NuranD-git` to `nuranlk` on December 7, 2026. Dated reports and original commit evidence retain their historical attribution; the current profile is [nuranlk](https://github.com/nuranlk).
