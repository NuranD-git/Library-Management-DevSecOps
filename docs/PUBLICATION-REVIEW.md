# Publication preparation checklist

Initial review of upstream master (050f1c3) and Nuran (414289a). Neither branch is a secure release. GitHub reports no common ancestor when comparing these branches.

| Area | Required review |
| --- | --- |
| Authentication | Remove temporary test bypass; require verified identity; align token handling across frontend and backend. |
| Authorization | Ensure public registration cannot set privileges; protect user and transaction routes; allowlist updates. |
| Data | Exclude password hashes from API responses; use synthetic test data only. |
| Deployment | No published MongoDB port; local-only application bindings; fresh environment values. |
| Supply chain | Review supported image versions, restore npm TLS verification, synchronize lockfiles and scan current dependencies. |
| CI | Consolidate branch triggers, explicitly define blocking thresholds, add real regression tests and use least-privilege credentials. |
| Privacy | Exclude original private assignment, student IDs, signatures, password hashes, private paths, live secrets and unreviewed scan artifacts. |
| Evidence | Preserve original attribution and historical run results; record new validation separately. |

Keep this repository private until the reviewed source, documentation and release checks are complete. The original group repository remains unchanged.
