# API Testing — Requirements and Test Traceability Matrix

## 1. Purpose

This matrix establishes traceability between the 20 manually executed API test cases and the automated Playwright API tests.

It identifies:
- Which manual scenarios have automated coverage.
- Which scenarios are only partially covered.
- Which scenarios still require automation.
- Additional automated scenarios not directly mapped to the original manual cases.

## 2. Traceability Matrix

| Manual Test ID | Test Scenario | Automated Test | Automation Status |
|---|---|---|---|
| TC-API-001 | API health check | `ping.spec.ts` | Covered |
| TC-API-002 | Valid authentication | `auth.spec.ts` | Covered |
| TC-API-003 | Retrieve booking IDs | `booking.spec.ts` | Covered |
| TC-API-004 | Retrieve booking details | `booking-details.spec.ts` | Covered |
| TC-API-005 | Create a booking | `booking-crud.spec.ts` | Covered |
| TC-API-006 | Full booking update using PUT | `booking-crud.spec.ts` | Covered |
| TC-API-007 | Verify PUT update | `booking-crud.spec.ts` | Covered |
| TC-API-008 | Partial booking update using PATCH | `booking-crud.spec.ts` | Covered |
| TC-API-009 | Verify PATCH update | `booking-crud.spec.ts` | Covered |
| TC-API-010 | Delete a booking | `booking-crud.spec.ts` | Covered |
| TC-API-011 | Verify booking deletion | `booking-crud.spec.ts` | Covered |
| TC-API-012 | PUT without authentication | `negative.spec.ts` | Covered |
| TC-API-013 | PUT with invalid authentication | — | Not automated |
| TC-API-014 | Retrieve nonexistent booking | `negative.spec.ts` | Covered |
| TC-API-015 | Create booking with incomplete data | — | Not automated |
| TC-API-016 | Create booking with invalid data types | `boundary.spec.ts` | Covered |
| TC-API-017 | Create booking with invalid date format | — | Not automated |
| TC-API-018 | Create booking with reversed dates | `boundary.spec.ts` | Covered |
| TC-API-019 | Create booking with negative price | `boundary.spec.ts` | Covered |
| TC-API-020 | Create booking with empty guest names | `boundary.spec.ts` | Covered |

## 3. Additional Automated Scenarios

The following automated scenario extends beyond the original manual test cases:

| Automated Test | Scenario |
|---|---|
| `negative.spec.ts` | Authentication request with invalid credentials |

## 4. Coverage Summary

| Metric | Count |
|---|---:|
| Total manual test cases | 20 |
| Automated coverage | 17 |
| Not yet automated | 3 |

**Important:** The 17 figure represents manual test scenarios mapped to automation, not 17 independent automated test executions. Some manual scenarios are covered by a single end-to-end automated test.

## 5. Outstanding Automation

The following manual scenarios should be considered for future automation:

1. TC-API-013 — PUT with invalid authentication.
2. TC-API-015 — Booking creation with incomplete data.
3. TC-API-017 — Booking creation with invalid date format.

## 6. Interpretation

Automation coverage does not automatically establish test quality or API correctness.

The boundary tests currently characterise the API's observed behaviour. They do not establish that accepting invalid input is correct.

Further assertions should be based on documented API contracts and agreed business rules.

This matrix should be updated whenever manual or automated test coverage changes.