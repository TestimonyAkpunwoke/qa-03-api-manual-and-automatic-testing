# API Testing — Requirements and Test Traceability Matrix

## 1. Purpose

This matrix establishes traceability between the 20 manually executed API test cases and the automated Playwright API tests.

It identifies:

- Which manual scenarios have automated coverage.
- Which automated tests cover multiple manual scenarios.
- Additional automated scenarios beyond the original manual test cases.
- The current level of manual-to-automated test traceability.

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
| TC-API-013 | PUT with invalid authentication | `negative.spec.ts` | Covered |
| TC-API-014 | Retrieve nonexistent booking | `negative.spec.ts` | Covered |
| TC-API-015 | Create booking with incomplete data | `boundary.spec.ts` | Covered |
| TC-API-016 | Create booking with invalid data types | `boundary.spec.ts` | Covered |
| TC-API-017 | Create booking with invalid date format | `boundary.spec.ts` | Covered |
| TC-API-018 | Create booking with reversed dates | `boundary.spec.ts` | Covered |
| TC-API-019 | Create booking with negative price | `boundary.spec.ts` | Covered |
| TC-API-020 | Create booking with empty guest names | `boundary.spec.ts` | Covered |

## 3. Additional Automated Scenarios

The following automated scenarios extend beyond the original 20 manual test cases.

| Automated Test File | Additional Scenario |
|---|---|
| `negative.spec.ts` | PATCH without authentication |
| `negative.spec.ts` | DELETE without authentication |
| `negative.spec.ts` | PATCH with invalid authentication |
| `negative.spec.ts` | DELETE with invalid authentication |
| `negative.spec.ts` | Authentication request with invalid credentials |

These additional scenarios expand authorization and authentication coverage beyond the original manual test set.

## 4. Coverage Summary

| Metric | Count |
|---|---:|
| Total manual test cases | 20 |
| Manual scenarios mapped to automation | 20 |
| Manual scenarios not yet automated | 0 |
| Manual-to-automation traceability | 100% |
| Automated test cases | 19 |
| Additional automated scenarios | 5 |

**Important:** The 100% figure represents manual test scenarios mapped to automation. It does not mean there are 20 independent automated tests. The CRUD lifecycle test covers multiple manual scenarios within one automated test.

## 5. Interpretation

Automation coverage does not automatically establish test quality or API correctness.

The boundary tests currently characterise the API's observed behaviour. They do not establish that accepting invalid input is correct.

For example:

- An HTTP 500 response for incomplete booking data is an observed server behaviour, not an expected validation outcome.
- Acceptance of negative prices and reversed dates may indicate missing business validation.
- Invalid date parsing may result in malformed data.

Further assertions should be based on documented API contracts and agreed business rules.

## 6. Future Coverage Improvements

Although all 20 original manual scenarios now have automated coverage, further improvements remain valuable:

1. Introduce explicit API response-schema validation.
2. Expand negative testing for malformed payloads and unsupported values.
3. Add database-level validation using a separately controlled database.
4. Improve test coverage for API contract and business-rule expectations.
5. Verify the latest automation suite through GitHub Actions.

---

**Matrix status:** Updated to reflect all 20 original manual scenarios having automated coverage.