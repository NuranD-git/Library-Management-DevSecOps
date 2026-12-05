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

## Release review — December 5, 2026

Integrated CI passed 7/7 jobs ([evidence](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47532604322)). The sanitized PDF excludes original private academic materials. Inherited third-party stock illustrations and remote media references need replacement or independently verified rights; team permission does not establish third-party media rights. Historical branches and commits retain original assets even after current-tree replacement. Keep private until rights/history concerns are resolved. Runtime browser/database tests, actual network isolation, residual application risks and a comprehensive privacy review remain outstanding.

### Current-tree media remediation

Removed five inherited illustrations with unverified reuse rights and replaced frontend remote image URLs and profile references with original local SVG placeholders. Removed external Google Fonts import. The inherited Semantic UI stylesheet CDN reference remains a separate external dependency; pin/vendor it in future and test dropdown styling. No claim of complete third-party rights clearance is made. Earlier commits and other branches still contain inherited images. No history rewrite or branch deletion has been performed. Obtain rights or use a fresh sanitized publication repository/history before public release.
