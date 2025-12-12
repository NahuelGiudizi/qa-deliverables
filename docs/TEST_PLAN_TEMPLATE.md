# Test Plan (Template)

## Document Information

| Field | Value |
|---|---|
| Feature / Release | [Name] |
| Version | 1.0 |
| Owner | [QA] |
| Date | [YYYY-MM-DD] |
| Target Environment(s) | [UAT/Staging/Prod] |

---

## 1. Objective

Describe what will be tested and why. Include release/feature goals and success criteria.

---

## 2. Scope

### In Scope

- [Feature area 1]
- [Feature area 2]

### Out of Scope

- [Explicitly excluded items]

---

## 3. Requirements / References

- PRD: [link]
- User stories: [link]
- API spec (OpenAPI/Swagger): [link]
- Design (Figma): [link]
- RTM: [docs/RTM.md](RTM.md)

---

## 4. Test Strategy for This Delivery

### Test Types

- Smoke
- Functional
- Regression
- Exploratory
- API
- Performance (smoke)
- Security (basic)
- Accessibility (targeted)

### Entry Criteria

- Code merged to release branch
- Environments deployed and stable
- Test data seeds loaded
- Feature flags configured

### Exit Criteria

- 0 open P0
- P1 accepted only with explicit sign-off + workaround
- Required test suites executed
- Report published

---

## 5. Test Environments

| Environment | URL | Build | Data Seed Version | Notes |
|---|---|---|---|---|
| UAT | [url] | [build] | [seed tag] | |
| Staging | [url] | [build] | [seed tag] | |

---

## 6. Test Data

- Seeds: [docs/TEST_DATA_SEEDS.md](TEST_DATA_SEEDS.md)
- Test accounts:
  - Admin: [email]
  - User: [email]
- Special datasets: [describe]

---

## 7. Test Scenarios

### Critical User Journeys (P0)

- [CJ-01] Login
- [CJ-02] Checkout / purchase
- [CJ-03] Create / edit core entity

### Functional Scenarios (P1/P2)

- [FS-01] Validation errors
- [FS-02] Permissions / roles

### Negative & Edge Cases

- [NE-01] Rate limiting / throttling
- [NE-02] Concurrent updates

---

## 8. Test Cases & Traceability

| Requirement / Story | Test Case ID(s) | Automation | Status |
|---|---|---|---|
| [REQ-001] | [TC-001] | Yes/No | Not started |

---

## 9. Defect Management

- Tracking tool: Azure DevOps
- Severity definitions:
  - P0: release blocker
  - P1: major impact
  - P2: moderate impact
  - P3: cosmetic

Bug template: [docs/BUG_REPORT_TEMPLATE.md](BUG_REPORT_TEMPLATE.md)

---

## 10. Automation Plan

- Suites: smoke / regression / feature
- Ownership: QA/SDET
- Reporting: Playwright HTML + execution report

---

## 11. Risks & Mitigations

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| [risk] | Low/Med/High | Low/Med/High | [plan] |

---

## 12. Schedule

| Activity | Owner | Start | End |
|---|---|---|---|
| Test design | QA | | |
| Automation updates | SDET | | |
| Execution | QA | | |
| Bug fixes & retest | Dev | | |
| Sign-off | QA Lead | | |

---

## 13. Approvals

| Name | Role | Date | Approval |
|---|---|---|---|
| [Name] | QA Lead | [Date] | [ ] |
| [Name] | Product Owner | [Date] | [ ] |
