# Historical CI evidence

Evidence from the original group repository on September 30, 2026. No new portfolio run is claimed.

| Run | Observed outcome |
| --- | --- |
| [Master secure pipeline](https://github.com/ChamikaR04/DevOps_Project/actions/runs/36716710921) | Success; both dependency installs, npm audit steps, Gitleaks, Semgrep, backend Docker build and Trivy step succeeded. npm audit and Trivy were report-only, not blocking. |
| [Nuran final full workflow](https://github.com/ChamikaR04/DevOps_Project/actions/runs/36747855058) | Failure; Semgrep, Gitleaks and frontend build job passed. Backend npm audit and backend image scan failed; corresponding frontend scans were skipped. |
| [Nuran secret management](https://github.com/ChamikaR04/DevOps_Project/actions/runs/36747855267) | Success; presence of configured MONGO_URL was checked without displaying its value. |
| [Nuran earlier SAST workflow](https://github.com/ChamikaR04/DevOps_Project/actions/runs/36730458580) | Success; Semgrep job only. |

The Nuran workflow's Build and Test job builds the frontend but contains no explicit unit-test command. A successful workflow is not proof that the application is secure. The submitted report pp. 12–14 records historical Semgrep 13 to 0, local dependency audit 17 to 0, and final Trivy severity counts of 0 Critical, 4 High, 14 Medium, 32 Low. Current scans must be repeated on the reconciled source. Do not copy old secrets, unredacted logs or raw report screenshots.
