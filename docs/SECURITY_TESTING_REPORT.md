# Security Testing Report

## Document Information

| Field | Value |
|---|---|
| Project | [Project Name] |
| Version | 1.0 |
| Owner | [QA/Security] |
| Date | [YYYY-MM-DD] |

---

## 1. Objective

Summarize security testing activities, findings, risk ratings, and remediation status.

---

## 2. Scope

- In scope: [Auth, API, Admin, Payments]
- Out of scope: [Full pentest, social engineering]

---

## 3. Methods

- OWASP Top 10 checks (manual/automated)
- Dependency vulnerability scan
- AuthN/AuthZ validation
- Input validation (XSS/SQLi)
- Secrets scanning

---

## 4. Findings

| Finding ID | Title | Severity | Component | Description | Evidence | Status | Owner | ETA |
|---|---|---|---|---|---|---|---|---|
| SEC-001 | [Title] | High | API | [desc] | [link] | Open | [Team] | [Date] |

---

## 5. Risk Assessment

- Overall security posture: [Good / Moderate / Poor]
- Release recommendation: [Go/No-Go/Conditional]

---

## 6. Remediation Verification

| Finding ID | Fix PR | Retest Date | Result |
|---|---|---|---|
| SEC-001 | [link] | [date] | Pass/Fail |

---

## 7. Notes

- No sensitive data should be used in testing environments.
