# QA Project 3: API Testing — Manual and Automated

A practical API testing project combining manual testing with Postman and automated API testing using Playwright and TypeScript.

## 1. Project Overview

This project demonstrates a structured approach to API quality assurance using the [Restful Booker API](https://restful-booker.herokuapp.com/) as the system under test.

The project covers functional API testing, authentication and authorization, CRUD operations, negative testing, boundary testing, automated regression testing, and continuous integration.

### Objectives

- Design and execute manual API test cases.
- Validate API endpoints, HTTP responses, and response payloads.
- Test authentication and authorization behaviour.
- Verify Create, Read, Update, and Delete operations.
- Investigate negative and boundary scenarios.
- Build a reusable API automation framework.
- Integrate automated tests into a GitHub Actions CI workflow.
- Maintain test documentation, traceability, execution evidence, and quality findings.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Postman | Manual API testing |
| Playwright Test | API automation |
| TypeScript | Automation language |
| Node.js | JavaScript runtime |
| npm | Dependency management |
| Git and GitHub | Version control |
| GitHub Actions | Continuous integration |

## 3. Project Structure

```text
qa-03-api-manual-and-automatic-testing/
├── .github/
│   └── workflows/
│       └── tests.yml
├── docs/
│   ├── test-execution-and-findings.md
│   └── test-traceability-matrix.md
├── postman/
│   ├── QA-03-API-Testing.postman_collection.json
│   └── QA-03-Restful-Booker.postman_environment.json
├── tests/
│   ├── api/
│   │   ├── auth.spec.ts
│   │   ├── booking-crud.spec.ts
│   │   ├── booking-details.spec.ts
│   │   ├── booking.spec.ts
│   │   ├── boundary.spec.ts
│   │   ├── negative.spec.ts
│   │   └── ping.spec.ts
│   ├── fixtures/
│   │   └── api.fixture.ts
│   └── helpers/
│       ├── auth.ts
│       └── booking-data.ts
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

## 4. Manual API Testing

Manual API testing was performed using Postman.

A total of **20 manual API test cases** were designed and executed.

### Test coverage

- API health checks.
- Authentication with valid and invalid credentials.
- Booking retrieval and booking details.
- Booking creation.
- Full booking updates using PUT.
- Partial booking updates using PATCH.
- Booking deletion and deletion verification.
- Missing and invalid authentication.
- Nonexistent booking identifiers.
- Incomplete request payloads.
- Invalid data types and date formats.
- Reversed booking dates.
- Negative prices and empty guest names.

The Postman collection and environment are maintained in the `postman/` directory.

## 5. Automated API Testing

Automated tests were implemented using Playwright Test and TypeScript.

### Automated test coverage

| Test file | Test count | Coverage |
|---|---:|---|
| `ping.spec.ts` | 1 | API health check |
| `auth.spec.ts` | 1 | Valid authentication |
| `booking.spec.ts` | 1 | Retrieve booking identifiers |
| `booking-details.spec.ts` | 1 | Retrieve an existing booking and validate response fields |
| `booking-crud.spec.ts` | 1 | Create, read, PUT, PATCH, verify and delete a booking |
| `negative.spec.ts` | 8 | Nonexistent booking, missing authentication, invalid authentication and invalid credentials |
| `boundary.spec.ts` | 6 | Incomplete data, invalid date format, invalid data types, reversed dates, negative prices and empty guest names |
| **Total** | **19** | |

**Current automated suite: 19 test cases.**

All 20 original manual test scenarios have corresponding automated coverage. Some manual scenarios are covered within a single end-to-end automated test.

### Framework design

The automation framework uses:

- **Playwright fixtures:** Shared test setup and automatic cleanup of registered test data.
- **Authentication helpers:** Reusable Basic Authentication header generation, including invalid credentials for negative testing.
- **Booking data builder:** Reusable booking payloads with support for scenario-specific overrides.
- **Playwright assertions:** Validation of HTTP status codes, response properties, data types, and data integrity.
- **TypeScript strict checking:** Early detection of type-related errors.
- **Sequential execution:** One worker and zero retries to reduce interference when testing against a shared public demonstration API.

### CRUD lifecycle verification

The automated CRUD test verifies the complete booking lifecycle:

1. Create a booking.
2. Retrieve the newly created booking.
3. Verify the returned data.
4. Perform a full update using PUT.
5. Retrieve the booking and verify the updated values.
6. Perform a partial update using PATCH.
7. Verify that the intended field changed and other fields remained unchanged.
8. Delete the booking.
9. Verify that the deleted booking returns HTTP 404.

### Latest local execution

| Metric | Result |
|---|---:|
| Automated test cases | 19 |
| Passed | 19 |
| Failed | 0 |
| Execution duration | 2.2 minutes |
| TypeScript type checking | Passed |

**Execution date:** 18 December 2026.

## 6. Running the Tests

### Prerequisites

- Node.js 24 or a compatible supported version.
- npm.
- Git.

### Clone the repository

```bash
git clone https://github.com/TestimonyAkpunwoke/qa-03-api-manual-and-automatic-testing.git

cd qa-03-api-manual-and-automatic-testing
```

### Install dependencies

```bash
npm ci
```

### Execute automated API tests

```bash
npm run test:api
```

### Run TypeScript type checking

```bash
npm run typecheck
```

### Run the complete local quality check

```bash
npm run test:ci
```

This command performs TypeScript type checking before executing the Playwright API test suite.

### View the HTML report

```bash
npm run report
```

## 7. Continuous Integration

GitHub Actions is configured to execute automated quality checks on:

- Pushes to the `main` branch.
- Pull requests targeting the `main` branch.

The workflow performs the following steps:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs dependencies using `npm ci`.
4. Runs TypeScript type checking.
5. Executes the API automation suite.
6. Uploads available Playwright reports as workflow artifacts.

Workflow configuration:

`.github/workflows/tests.yml`

**CI verification:** The latest pushed commit completed successfully in GitHub Actions.

## 8. Exploratory and Boundary Testing Findings

Exploratory testing was performed to investigate how the API handles incomplete, malformed, and unusual input values.

The following behaviours were observed:

| Scenario | Observed behaviour |
|---|---|
| Incomplete booking payload | HTTP 500 response |
| String supplied as booking price | Request accepted; returned price was `null` |
| String supplied as deposit status | Request accepted; returned value was `true` |
| Invalid date format | Request accepted; checkout date returned as `0NaN-aN-aN` |
| Checkout before check-in | Reversed dates accepted |
| Negative booking price | Negative value accepted |
| Empty guest names | Empty strings accepted |

### Quality observations

These behaviours indicate potential input-validation and data-integrity concerns.

However, they are treated as observed behaviours rather than confirmed defects because the expected validation rules must be established through an agreed API contract and business requirements.

The automated boundary tests characterise the current API behaviour. They do not assume that accepting invalid input is correct.

Further details are available in:

- `docs/test-execution-and-findings.md`
- `docs/test-traceability-matrix.md`

## 9. Test Traceability

The project maintains traceability between the original 20 manual test cases and the automated Playwright tests.

| Metric | Result |
|---|---:|
| Original manual test cases | 20 |
| Manual scenarios mapped to automation | 20 |
| Manual scenarios not yet automated | 0 |
| Manual-to-automation traceability | 100% |
| Independent automated test cases | 19 |
| Additional automated scenarios | 5 |

The 100% traceability figure represents manual scenarios mapped to automation. It does not mean that 20 separate Playwright tests exist.

The CRUD lifecycle test, for example, covers multiple manual scenarios within one automated test.

See `docs/test-traceability-matrix.md` for the detailed mapping.

## 10. Scope and Limitations

- Testing was performed against the public Restful Booker demonstration API.
- The demonstration service may change or reset its data.
- Booking identifiers are obtained dynamically where possible.
- The underlying application database is not directly accessible through the public API.
- Database-level verification is outside the current API project's scope.
- API behaviour may differ from that of a production booking platform.
- Boundary tests characterise observed behaviour rather than enforce unverified business rules.

## 11. Future Improvements

Further improvements include:

1. Introduce explicit API response-schema validation.
2. Establish expected validation rules for booking fields.
3. Expand security and authorization testing.
4. Perform a separate database testing exercise using a locally controlled database.
5. Improve API contract and business-rule verification.
6. Preserve execution reports and relevant test evidence.
7. Complete the final project retrospective.

## 12. Author

**Testimony Akpunwoke**

- GitHub: [TestimonyAkpunwoke](https://github.com/TestimonyAkpunwoke/)
- LinkedIn: [Professional Profile](https://linkedin.com/in/testimony-engineer/)

---

*This project is part of a practical software quality engineering portfolio focused on API testing, automation, test architecture, test strategy, and continuous integration.*