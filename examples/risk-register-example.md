# Risk Register — Example

## Document Information

| Field | Value |
|---|---|
| Project | Example E-Commerce Platform |
| Version | 1.0 |
| Owner | QA Lead |
| Date | 2025-12-11 |

---

## Risk Register

| Risk ID | Category | Description | Probability | Impact | Risk Level | Trigger / Signal | Mitigation | Contingency | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| RISK-010 | Data | Excel → JSON seed transformation drops columns | Medium | High | High | Missing fields in DB; failing tests | Schema validation + contract tests for seeds | Roll back seeds; hotfix transform | QA | Open |
| RISK-011 | Automation | Flaky E2E due to shared accounts | High | Medium | High | CI intermittent failures | Unique accounts per run + reset DB | Quarantine unstable tests | SDET | Open |
| RISK-012 | Integration | Payment provider latency spikes | Medium | High | High | p95 increases; timeouts | Retries + circuit breaker + synthetic monitoring | Failover / degrade gracefully | Eng/DevOps | Open |
| RISK-013 | Security | Session tokens not rotated on password change | Low | High | Medium | Security review finding | Add test + implement rotation | Hotfix + incident plan | Eng | Open |
| RISK-014 | Performance | Dashboard API returns heavy payload | Medium | Medium | Medium | p95 > 2s; high CPU | Paginate + cache; reduce payload | Scale; feature flag rollback | Eng/DevOps | Open |

---

## Review Notes

- Weekly review cadence during active release cycle.
- High risks must have an owner and mitigation within the sprint.
