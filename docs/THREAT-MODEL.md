# STRIDE threat model

Adapted from the original group report pp. 4–5; ratings below are the academic assessment, not new test results.

| Category | Original risk | Control direction |
| --- | --- | --- |
| Spoofing | High | Signed expiring JWT and verified identity |
| Tampering | High | Server-side role checks and field allowlists |
| Repudiation | Medium | Structured audit records (pending) |
| Information disclosure | High | Restrict user and transaction access, exclude hashes |
| Denial of service | Medium | Bounded request size, controlled errors, rate limits (pending) |
| Elevation of privilege | High | Administrator-only provisioning, least privilege |

Trust boundaries: browser to presentation tier, frontend to API, API to database, and CI to build environment. Validate all controls against the reconciled application before claiming effectiveness.
