# Test Plan — Example (Release v2.5.0)

## Document Information

| Field | Value |
|---|---|
| Feature / Release | Release v2.5.0 (Payments + Dashboard) |
| Version | 1.0 |
| Owner | QA |
| Date | 2025-12-11 |
| Target Environment(s) | UAT, Staging |

---

## 1. Objective

Validate the release candidate for v2.5.0 focusing on payment reliability, dashboard performance, and regression stability of core journeys. Success = all critical journeys pass, no P0 open, and sign-off achieved.

---

## 2. Scope

### In Scope

- Checkout flow (card payment)
- Payment confirmation page
- Order creation + email notification
- Dashboard rendering (key widgets)
- Auth regression (login/logout)

### Out of Scope

- Full load test campaign (only perf smoke)
- Mobile native apps

---

## 3. Requirements / References

- Stories: ADO Iteration 2025.12 / Release v2.5.0
- API: `/payments`, `/orders`, `/dashboard`
- RTM: [docs/RTM.md](../docs/RTM.md)

---

## 4. Test Strategy for This Delivery

### Test Types

- Smoke (prod-like)
- Functional (UI + API)
- Regression (E2E automated)
- Exploratory (payments edge cases)
- Performance smoke (dashboard)
- Security basic (auth/session)

### Entry Criteria

- RC deployed to UAT + Staging
- Seeds loaded (seed tag `seeds-v2.5.0`)
- Feature flags: `PAYMENTS_V2=true`, `DASHBOARD_V2=true`

### Exit Criteria

- 0 open P0
- ≤ 2 open P1 with explicit acceptance + workaround
- Regression suite pass rate ≥ 95%
- Perf smoke p95 dashboard API < 2s

---

## 5. Test Environments

| Environment | URL | Build | Data Seed Version | Notes |
|---|---|---|---|---|
| UAT | <https://uat.example.com> | v2.5.0-rc3 | seeds-v2.5.0 | Prod-like config |
| Staging | <https://staging.example.com> | v2.5.0-rc3 | seeds-v2.5.0 | CI gates |

---

## 6. Test Data

- Accounts:
  - Admin: `admin@testmail.com / Test@1234`
  - Customer: `customer@testmail.com / Test@1234`
- Products:
  - In stock: `prod-001`
  - Out of stock: `prod-003`

---

## 7. Test Scenarios

### Critical User Journeys (P0)

- [CJ-01] Login → Browse products → Add to cart → Checkout → Pay → Order created
- [CJ-02] Payment failure handling (declined) shows correct error + no order created
- [CJ-03] Dashboard loads and renders widgets under 3s

### Functional Scenarios (P1/P2)

- [FS-01] Retry payment after timeout
- [FS-02] Order email notification sent
- [FS-03] Role-based access to admin dashboard

### Negative & Edge Cases

- [NE-01] Checkout with out-of-stock product
- [NE-02] Network interruption during payment confirmation

---

## 8. Traceability

| Requirement / Story | Test Case ID(s) | Automation | Status |
|---|---|---|---|
| PAY-101 Payment confirmation reliability | TC-PAY-001..005 | Yes | In progress |
| DASH-201 Dashboard performance | TC-DASH-001..003 | Partial | In progress |

---

## 9. Defect Management

- Tool: Azure DevOps
- Bug template: [docs/BUG_REPORT_TEMPLATE.md](../docs/BUG_REPORT_TEMPLATE.md)

---

## 10. Automation Plan

- Playwright suites:
  - `smoke` (gates)
  - `regression` (nightly + release)
- Reporter:
  - Playwright HTML
  - JSON output → Execution report generator

---

## 11. Risks & Mitigations

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| Payment gateway timeout | Medium | High | Monitor in UAT; add retry; fail fast with clear error |
| Dashboard slow rendering | Medium | Medium | Perf smoke tests; watch p95; profiling if failing |

---

## 12. Schedule

| Activity | Owner | Start | End |
|---|---|---|---|
| Test design | QA | 2025-12-10 | 2025-12-10 |
| Automation updates | SDET | 2025-12-10 | 2025-12-11 |
| Execution | QA | 2025-12-11 | 2025-12-11 |
| Bug fixes & retest | Dev | 2025-12-11 | 2025-12-12 |
| Sign-off | QA Lead | 2025-12-12 | 2025-12-12 |

---

## 13. Approvals

| Name | Role | Date | Approval |
|---|---|---|---|
| [Name] | QA Lead | [Date] | [ ] |
| [Name] | Product Owner | [Date] | [ ] |
