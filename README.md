# QA Project 3: API Testing — Manual and Automated

A practical API testing project combining manual testing with Postman and automated API testing using Playwright and TypeScript.

## Project Overview

This project demonstrates a structured approach to API quality assurance, covering functional testing, authentication, CRUD operations, negative scenarios, boundary testing and automated regression checks.

The project uses the [Restful Booker API](https://restful-booker.herokuapp.com/) as its system under test.

### Objectives

- Design and execute manual API test cases.
- Validate API endpoints, HTTP responses and response payloads.
- Test authentication and authorization behaviour.
- Verify Create, Read, Update and Delete operations.
- Investigate negative and boundary scenarios.
- Build a reusable API automation framework.
- Integrate automated tests into a GitHub Actions CI workflow.
- Document test findings, limitations and quality risks.

## Technology Stack

| Technology | Purpose |
|---|---|
| Postman | Manual API testing |
| Playwright Test | API automation |
| TypeScript | Automation language |
| Node.js | JavaScript runtime |
| npm | Dependency management |
| Git and GitHub | Version control |
| GitHub Actions | Continuous integration |

## Project Structure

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

## Manual API Testing

Manual API testing was performed using Postman.

The test scenarios cover:

- API health checks.
- Authentication with valid and invalid credentials.
- Booking retrieval and booking details.
- Booking creation.
- Full booking updates using PUT.
- Partial booking updates using PATCH.
- Booking deletion.
- Missing and invalid authentication.
- Nonexistent booking identifiers.
- Invalid data types and boundary conditions.

**Manual test coverage:** 20 test cases.

The Postman collection and environment are maintained in the `postman/` directory.

## Automated API Testing

Automated tests are implemented using Playwright Test and TypeScript.

### Automated test coverage

| Test file | Coverage |
|---|---|
| `ping.spec.ts` | API health check |
| `auth.spec.ts` | Valid authentication |
| `booking.spec.ts` | Retrieve booking identifiers |
| `booking-details.spec.ts` | Retrieve an existing booking |
| `booking-crud.spec.ts` | Complete CRUD lifecycle |
| `negative.spec.ts` | Negative authentication and resource scenarios |
| `boundary.spec.ts` | Invalid data types, reversed dates, negative prices and empty names |

**Current automated suite:** 12 tests.

### Framework design

The automation framework uses:

- **Playwright fixtures:** Shared test setup and automatic cleanup of registered test data.
- **Authentication helper:** Reusable Basic Authentication header generation.
- **Booking data builder:** Reusable booking payloads with support for scenario-specific overrides.
- **Playwright assertions:** Validation of HTTP status codes and response data.
- **TypeScript strict checking:** Early detection of type-related errors.

## Running the Tests

### Prerequisites

- Node.js 24 or compatible supported version.
- npm.
- Git.

### Installation

Clone the repository:

```bash
git clone https://github.com/TestimonyAkpunwoke/qa-03-api-manual-and-automatic-testing.git

cd qa-03-api-manual-and-automatic-testing
```

Install dependencies:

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

This command runs TypeScript type checking followed by the Playwright API test suite.

### View the HTML report

```bash
npm run report
```

## Continuous Integration

GitHub Actions is configured to execute the automated quality checks on:

- Pushes to the `main` branch.
- Pull requests targeting the `main` branch.

The workflow:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs dependencies using `npm ci`.
4. Runs TypeScript type checking.
5. Executes API automation tests.
6. Uploads available Playwright reports as workflow artifacts.

Workflow configuration:

`.github/workflows/tests.yml`

## Exploratory and Boundary Testing Findings

During exploratory testing, the API accepted several unusual or invalid input values.

Observed behaviours include:

| Scenario | Observed behaviour |
|---|---|
| String supplied as booking price | Request accepted; returned price was `null` |
| String supplied as deposit status | Request accepted; returned value was `true` |
| Checkout before check-in | Reversed dates accepted |
| Negative booking price | Negative value accepted |
| Empty guest names | Empty strings accepted |

These observations indicate potential input-validation weaknesses.

They should not automatically be classified as confirmed defects without an agreed API contract or business rules defining the expected behaviour.

The automated boundary tests currently characterise the API's responses; they do not assert that accepting these values is correct.

## Scope and Limitations

- Testing is performed against the public Restful Booker demonstration API.
- The demonstration service may change or reset its data.
- Booking identifiers are therefore obtained dynamically where possible.
- The underlying application database is not directly accessible through the public API.
- Database-level verification is outside the current project scope.
- API behaviour may differ from that of a production booking platform.

## Future Improvements

- Expand automated test coverage.
- Improve response schema validation.
- Add more detailed test data and error-handling strategies.
- Establish explicit API contract expectations for boundary scenarios.
- Add manual-to-automated test traceability.
- Verify CI execution and report publication on GitHub.
- Conduct a separate database testing exercise.

## Author

**Testimony Akpunwoke**

- GitHub: [TestimonyAkpunwoke](https://github.com/TestimonyAkpunwoke/)
- LinkedIn: [Professional Profile](https://linkedin.com/in/testimony-engineer/)

---

*This project is part of a practical software quality engineering portfolio focused on API testing, automation, test architecture and continuous integration.*