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

## Post-cleanup validation and clean publication plan

[Run 47533943980](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47533943980), commit `968f7dbb182113dc5a9eabbaf8f493737bf307e0`, passed all seven jobs. Ten mocked tests passed; zero frontend audit findings, two Moderate backend findings, zero custom Semgrep findings, no Gitleaks leaks. Both image gates passed. This is a dated CI result, not evidence of browser or live database behavior.

Removed inherited footer contact placeholders and unused legacy React icon assets; replaced the browser icon with the new original library SVG. Removed stale backend Yarn lockfile (npm is the supported package manager). The semantic UI CDN stylesheet remains, with related external-resource and runtime testing risks. Further review of all third-party dependencies and licensing is not equivalent to a legal clearance.

### Publication strategy

Preserve this private repository and its remediation history, including the original CI evidence. Do not expose the older branches by making this repository public. A new independent repository, initialized from a sanitized tracked-file ZIP (without .git metadata, old branches, original report, or Actions logs), is the safer publication route if original illustration rights are not established. Do not fork or clone with history for that purpose. The new repository must run its own CI and document its own evidence links; historical links may require access to this private archive. No force push or history deletion is required. The export is a release candidate, not a production-ready build.

## History remediation — December 6, 2026 (supersedes earlier proposed publication strategy)

The maintainer elected to retain this repository and completed a local verified private bundle backup and three-branch history rewrite using git-filter-repo. Remote branch heads were verified: main `5c2baaf818c84c9b19071ad915194d8824496083`, dependency-remediation `3892f6fc1edc797d9e06b4a23d528f499d1ebeb3`, frontend-modernization `fcb0e76f649fc402e95eb7ba032001b38562f5b2`. All 15 reachable commits were checked for eight targeted media paths and original blob hashes; none were found. Local verification reported the main tree unchanged and targeted contact placeholders absent. Post-rewrite CI passed all seven jobs ([run 47621967260](https://github.com/NuranD-git/Library-Management-DevSecOps/actions/runs/47621967260)). Earlier logs were checked for selected credential patterns, not comprehensively cleared for publication.

**Release blocker:** two removed stock images were still retrievable through the authenticated repository API at a superseded commit ID after rewriting. This demonstrates residual old-object access, not merely a theoretical cache concern. Public visibility has not been changed. Obtain applicable media redistribution rights or confirmed removal of residual objects before release. GitHub Support's documented sensitive-data removal service does not cover ordinary non-sensitive data. Do not assume deleting Actions runs or force-pushing again removes these objects. Keep the private bundle offline; avoid reintroducing the original history. The maintainer may ask GitHub Support about applicable removal options. See https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository and https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility.

## Maintainer publication decision — December 6, 2026

The maintainer explicitly elected to proceed with the existing repository and accepted the disclosed residual historical-object risk after the branch rewrite and repeated successful automated checks. This supersedes the earlier recommendation to delay publication, but does not establish third-party rights, comprehensive privacy clearance or removal of cached objects. Historical Actions logs may become public upon a visibility change. The private full-history backup must remain offline. The repository visibility was still private at the time of this documentation update; the maintainer must make the visibility change separately. This is source-code portfolio publication only, not public application deployment.
