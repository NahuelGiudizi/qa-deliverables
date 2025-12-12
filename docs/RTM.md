# Requirements Traceability Matrix (RTM)

## Document Information

| **Project Name**    |                          |
|---------------------|--------------------------|
| **Version**         | 1.0                      |
| **Date**            | [Date]                   |
| **Prepared By**     | [QA Lead Name]           |
| **Last Updated**    | [Date]                   |

---

## Purpose

This Requirements Traceability Matrix (RTM) ensures complete coverage of requirements through test cases and tracks defects associated with each requirement. It provides bidirectional traceability from requirements to test cases and defects.

---

## Traceability Matrix

| Req ID | Requirement Description | Priority | Test Case ID(s) | Test Status | Defect ID(s) | Defect Status | Coverage % | Comments |
|--------|------------------------|----------|-----------------|-------------|--------------|---------------|------------|----------|
| REQ-001 | User can log in with email and password | High | TC-001, TC-002, TC-003 | Passed | - | - | 100% | Covered by functional & security tests |
| REQ-002 | Password must meet complexity requirements | High | TC-004, TC-005 | Passed | BUG-023 | Closed | 100% | Fixed in v1.2 |
| REQ-003 | User can reset password via email | Medium | TC-006, TC-007 | Failed | BUG-045 | Open | 100% | Blocker for release |
| REQ-004 | System supports OAuth2 authentication | Medium | TC-008, TC-009, TC-010 | In Progress | - | - | 80% | Testing in progress |
| REQ-005 | API responds within 200ms for GET requests | High | TC-011, TC-012 | Passed | - | - | 100% | Performance validated |
| REQ-006 | User profile data is encrypted at rest | Critical | TC-013, TC-014, TC-015 | Passed | BUG-067 | Closed | 100% | Security requirement |
| REQ-007 | System handles 1000 concurrent users | High | TC-016 | Not Started | - | - | 0% | Scheduled for Sprint 5 |
| REQ-008 | Dashboard loads within 3 seconds | Medium | TC-017, TC-018 | Failed | BUG-089 | Open | 100% | Performance issue |

---

## Coverage Summary

| **Metric**                    | **Count** | **Percentage** |
|-------------------------------|-----------|----------------|
| Total Requirements            | 8         | 100%           |
| Requirements Covered          | 8         | 100%           |
| Requirements Not Covered      | 0         | 0%             |
| Test Cases Total              | 18        | -              |
| Tests Passed                  | 12        | 67%            |
| Tests Failed                  | 2         | 11%            |
| Tests In Progress             | 3         | 17%            |
| Tests Not Started             | 1         | 5%             |
| Defects Total                 | 4         | -              |
| Defects Open                  | 2         | 50%            |
| Defects Closed                | 2         | 50%            |

---

## Requirements Coverage by Module

| **Module**          | **Total Req** | **Covered** | **Coverage %** |
|---------------------|---------------|-------------|----------------|
| Authentication      | 4             | 4           | 100%           |
| Performance         | 2             | 2           | 100%           |
| Security            | 1             | 1           | 100%           |
| UI/UX               | 1             | 1           | 100%           |

---

## Gap Analysis

### Requirements Without Test Cases

| Req ID | Description | Risk Level | Action Plan |
|--------|-------------|------------|-------------|
| -      | -           | -          | All requirements covered |

### Test Cases Without Requirements

| Test Case ID | Description | Reason |
|--------------|-------------|--------|
| TC-099 | Exploratory security testing | Non-functional exploration |
| TC-100 | Accessibility audit | Compliance testing |

---

## Defect Impact on Requirements

### Critical Defects Blocking Requirements

| Defect ID | Requirement ID | Description | Status | Impact |
|-----------|----------------|-------------|--------|--------|
| BUG-045 | REQ-003 | Password reset email not sent | Open | **Blocker** - Cannot release |
| BUG-089 | REQ-008 | Dashboard takes 8s to load | Open | **High** - Performance degradation |

---

## Sign-Off Status

### Requirements Sign-Off

| Requirement ID | Approved By | Approval Date | Status |
|----------------|-------------|---------------|--------|
| REQ-001 to REQ-006 | Product Owner | 2024-01-15 | Approved |
| REQ-007 to REQ-008 | Product Owner | 2024-02-01 | Approved |

### Testing Sign-Off

| Module | QA Lead | Test Complete | Sign-Off |
|--------|---------|---------------|----------|
| Authentication | [QA Lead] | Yes | Signed |
| Performance | [QA Lead] | Partial | Issues found |
| Security | [QA Lead] | Yes | Signed |

---

## Revision History

| **Version** | **Date**     | **Author**      | **Changes**                          |
|-------------|--------------|-----------------|--------------------------------------|
| 1.0         | [Date]       | [Author]        | Initial RTM creation                 |
| 1.1         | [Date]       | [Author]        | Added performance requirements       |
| 1.2         | [Date]       | [Author]        | Updated defect statuses              |

---

## Notes

- **Forward Traceability**: From Requirements → Test Cases → Defects
- **Backward Traceability**: From Defects → Test Cases → Requirements
- **Coverage Goal**: 100% of requirements must have at least one test case
- **Update Frequency**: Updated weekly or after each sprint
- **Tools Used**: Azure DevOps for test case management, Excel for matrix tracking

---

## Legend

| Symbol | Meaning |
|--------|---------|
| PASS | Passed / Approved |
| FAIL | Failed / Rejected |
| IN_PROGRESS | In progress / Issues |
| BLOCKER | Blocker / Critical |
| HIGH | High priority |
| MEDIUM_LOW | Medium/Low priority |

---

**Document Owner**: [QA Lead Name]  
**Last Review Date**: [Date]  
**Next Review Date**: [Date]
