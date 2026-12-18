# API Testing — Test Execution and Findings Report

## 1. Document Information

| Attribute | Details |
|---|---|
| Project | QA Project 3 — API Testing |
| System Under Test | Restful Booker API |
| API Base URL | https://restful-booker.herokuapp.com |
| Manual Testing Tool | Postman |
| Automation Framework | Playwright Test |
| Programming Language | TypeScript |
| Execution Environment | macOS, Node.js |
| Report Type | Manual and Automated Test Execution |
| Latest Execution | 18 December 2026 |

## 2. Testing Objectives

The testing activities were designed to evaluate:

- API availability and endpoint behaviour.
- Authentication and authorization.
- Booking retrieval and data integrity.
- Booking creation, updates and deletion.
- Handling of invalid requests and boundary values.
- Consistency of API responses.
- Reliability of automated regression checks.

## 3. Manual Test Execution Summary

A total of 20 manual API test cases were executed using Postman.

| Test ID | Scenario | Observed HTTP Status | Execution Observation |
|---|---|---:|---|
| TC-API-001 | API health check | 201 | Expected response received |
| TC-API-002 | Valid authentication | 200 | Token returned |
| TC-API-003 | Retrieve booking IDs | 200 | Booking identifiers returned |
| TC-API-004 | Retrieve booking details | 200 | Existing booking retrieved |
| TC-API-005 | Create booking | 200 | Booking created |
| TC-API-006 | Full booking update | 200 | Booking updated |
| TC-API-007 | Verify PUT update | 200 | Updated values persisted |
| TC-API-008 | Partial booking update | 200 | Selected fields updated |
| TC-API-009 | Verify PATCH update | 200 | Updated values persisted |
| TC-API-010 | Delete booking | 201 | Deletion response received |
| TC-API-011 | Verify deletion | 404 | Deleted booking no longer available |
| TC-API-012 | PUT without authentication | 403 | Request rejected |
| TC-API-013 | PUT with invalid authentication | 403 | Request rejected |
| TC-API-014 | Retrieve nonexistent booking | 404 | Resource not found |
| TC-API-015 | Create booking with incomplete data | 500 | Server error observed |
| TC-API-016 | Invalid data types | 200 | Invalid values accepted/transformed |
| TC-API-017 | Invalid date format | 200 | Malformed date accepted/transformed |
| TC-API-018 | Reversed booking dates | 200 | Reversed dates accepted |
| TC-API-019 | Negative booking price | 200 | Negative value accepted |
| TC-API-020 | Empty guest names | 200 | Empty values accepted |

**Interpretation:** HTTP status codes are recorded as observed responses. A response code alone does not determine whether a test passes; the expected behaviour and response content must also be considered.

## 4. Automated Test Execution Summary

The Playwright API automation suite currently contains 19 automated cases.

### Latest successful local execution

| Metric | Result |
|---|---:|
| Total automated tests | 19 |
| Passed | 19 |
| Failed | 0 |
| Execution duration | 2.2 minutes |
| TypeScript type checking | Passed |
| Playwright workers | 1 |
| Retries | 0 |

Command executed:

```bash
npm run test:ci
```

The command performs TypeScript type checking before executing the API automation suite.

### Automated test inventory

| Test File | Test Count | Test Coverage |
|---|---:|---|
| `auth.spec.ts` | 1 | Valid authentication |
| `booking-crud.spec.ts` | 1 | Create, read, PUT, PATCH, verification and deletion |
| `booking-details.spec.ts` | 1 | Retrieve existing booking and validate response fields |
| `booking.spec.ts` | 1 | Retrieve booking identifiers |
| `boundary.spec.ts` | 6 | Incomplete data, invalid date format, invalid types, reversed dates, negative price and empty names |
| `negative.spec.ts` | 8 | Nonexistent booking, missing authentication, invalid authentication and invalid credentials |
| `ping.spec.ts` | 1 | API health check |
| **Total** | **19** | |

### Regression test maintenance

During the latest full regression run, the booking-details test initially failed because the selected existing booking did not contain the optional `additionalneeds` field.

The assertion was adjusted to validate the field's type when present rather than assuming it must always exist.

The isolated test subsequently passed, followed by a successful full regression run of all 19 tests.

## 5. Exploratory Testing Findings

The following behaviours were observed during manual and automated boundary testing.

### Finding 1: Invalid data types accepted

**Scenario:** A string was supplied where a numeric booking price was expected, and a string was supplied where a boolean was expected.

Observed response:

- HTTP 200.
- `totalprice` returned as `null`.
- `depositpaid` returned as `true`.

**Potential risk:** Unexpected type coercion or silent data transformation could result in inconsistent application data.

### Finding 2: Reversed booking dates accepted

**Scenario:** Checkout date was earlier than check-in date.

Observed response:

- HTTP 200.
- Both dates were accepted and returned in the response.

**Potential risk:** Invalid booking periods could be stored if the application does not enforce date-order validation elsewhere.

### Finding 3: Negative booking price accepted

**Scenario:** A booking was submitted with `totalprice: -500`.

Observed response:

- HTTP 200.
- Negative price was retained.

**Potential risk:** Negative booking amounts may create incorrect financial records if not rejected by business validation.

### Finding 4: Empty guest names accepted

**Scenario:** Both guest name fields were supplied as empty strings.

Observed response:

- HTTP 200.
- Empty strings were retained.

**Potential risk:** Incomplete guest information may be stored.

### Finding 5: Incomplete booking data produced a server error

**Scenario:** A booking request was submitted with only the following fields:

```json
{
  "firstname": "Testimony",
  "totalprice": 250,
  "depositpaid": true
}
```

Observed response:

- HTTP 500.

**Potential risk:** Invalid client input may be causing an unhandled server-side exception instead of a controlled validation response.

The automated test characterises the observed HTTP 500 response. It does not assume a particular error response body.

### Finding 6: Invalid date format accepted

**Scenario:** Booking dates were supplied in `DD-MM-YYYY` format instead of `YYYY-MM-DD`.

Observed response:

- HTTP 200.
- The API accepted the request.
- The checkout date was returned as `0NaN-aN-aN`.

**Potential risk:** Invalid date parsing may result in corrupted or unusable booking-date values.

These findings are observations from the public demonstration API. They are potential quality concerns, not confirmed production defects without an agreed API contract and business requirements.

## 6. Test Environment and Data Management

The public demonstration API was used as the system under test.

During execution, the following behaviours were encountered:

- Booking identifiers were not always persistent.
- Previously available booking records sometimes disappeared.
- Dynamically retrieving booking identifiers was more reliable than assuming fixed IDs.
- Authentication behaviour differed between protected and public endpoints.
- Combining authentication mechanisms during early manual tests caused confusing results.

The automated framework uses dynamically generated booking identifiers and a cleanup fixture to reduce test-data pollution.

The Playwright configuration uses one worker and zero retries. This is deliberate because the public demonstration API has shared, potentially unstable test data. Sequential execution reduces the risk of concurrent test-data interference, while zero retries ensures intermittent failures are not silently hidden.

## 7. Scope Limitations

- The underlying database is not directly accessible.
- Database-level assertions were therefore not performed.
- The public demonstration service may reset or modify its data.
- The API's implementation and validation rules may differ from a production booking system.
- The boundary tests characterise observed behaviour rather than enforce unverified business rules.
- The current report records local automation results; remote CI verification must be recorded separately after checking the corresponding GitHub Actions run.

## 8. Overall Assessment

The project demonstrates:

- Manual API testing with Postman.
- Automated API testing with Playwright Test and TypeScript.
- Authentication and authorization testing.
- CRUD lifecycle verification.
- Negative testing.
- Boundary and input-validation testing.
- Response assertions and data-integrity checks.
- Automated test-data cleanup.
- TypeScript validation and regression execution.

The latest local execution completed with 19 passing tests and no failures.

The most significant observations concern input validation and handling of incomplete requests.

The current automation suite provides a repeatable baseline for checking API behaviour. Further improvements should focus on explicit API contract expectations, response schema validation, database-level testing and verified CI execution.

## 9. Recommended Next Improvements

1. Establish expected validation rules for booking fields.
2. Add response schema and data-type assertions where appropriate.
3. Review API security coverage and authorization behaviour.
4. Perform a separate database testing exercise using a locally controlled database.
5. Verify the GitHub Actions workflow after pushing the latest changes.
6. Preserve execution reports and relevant evidence.
7. Complete final project documentation and retrospective.

---

**Report status:** Updated following the 19-test successful local regression execution on 18 December 2026.