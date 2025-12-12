# Risk Register

## Document Information

| Field | Value |
|---|---|
| Project | [Project Name] |
| Version | 1.0 |
| Owner | [QA Lead] |
| Date | [YYYY-MM-DD] |

---

## Purpose

Track product and delivery risks affecting quality, timeline, security, compliance, and operability. Keep this updated per sprint/release.

---

## Risk Scoring

- **Probability**: Low / Medium / High
- **Impact**: Low / Medium / High
- **Risk Level** (suggested):
  - High = High impact OR (Med impact + High probability)
  - Medium = Med/Med
  - Low = Low impact and Low/Med probability

---

## Risk Register Table

| Risk ID | Category | Description | Probability | Impact | Risk Level | Trigger / Signal | Mitigation | Contingency | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| RISK-001 | Product | Core login fails intermittently | Medium | High | High | Spike in 401/500, user reports | Add E2E smoke + monitoring | Rollback / hotfix | QA + Dev | Open |
| RISK-002 | Data | Seed data drift causes flaky tests | High | Medium | High | CI failures, inconsistent data | Versioned seeds, reset DB | Quarantine flaky tests | QA | Open |
| RISK-003 | Integration | Payment gateway timeouts | Medium | High | High | Increased latency, errors | Retry logic, circuit breaker | Failover provider | Eng | Open |
| RISK-004 | Security | Dependency vulnerabilities | Medium | High | High | CVE alerts | Automated scanning in CI | Patch/upgrade fast | Eng | Open |
| RISK-005 | Performance | Dashboard slow under load | Medium | Medium | Medium | p95 > threshold | Perf budget + profiling | Scale infra | DevOps | Open |

---

## Review Cadence

- Weekly during active development
- Mandatory review at release readiness

---

## Change Log

| Date | Change | Author |
|---|---|---|
| [Date] | Initial creation | [Name] |
