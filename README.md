# QA Deliverables

A clean, professional QA template repository you can reuse per project/release.

## Structure

- docs/
  - TEST_STRATEGY.md
  - TEST_PLAN_TEMPLATE.md
  - RISK_REGISTER.md
  - BUG_REPORT_TEMPLATE.md
  - RTM.md
  - QA_SIGNOFF_TEMPLATE.md
  - TEST_DATA_SEEDS.md
  - RELEASE_CHECKLIST.md
  - PERFORMANCE_REPORT.md
  - SECURITY_TESTING_REPORT.md
  - TESTING_ADR_TEMPLATE.md
  - TEST_EXECUTION_REPORT_TEMPLATE.md
- examples/
  - test-plan-example.md
  - risk-register-example.md
  - bug-report-example.md
  - execution-report-example.md
- scripts/
  - playwright-generate-execution-report.ts
  - seed-loader-example.ts

## How to use

### Templates

Copy the needed document(s) from docs/ into your project/release folder and fill placeholders.

Suggested workflow per release:

1. Update docs/RTM.md
2. Execute tests and generate an execution report
3. Fill docs/QA_SIGNOFF_TEMPLATE.md
4. Run docs/RELEASE_CHECKLIST.md

### Examples

Use examples/ as reference for tone and level of detail.

## Automation scripts

These scripts are optional and intended for CI usage.

### Install (Node.js)

1. Install Node.js 18+.
2. Install dependencies:

   npm install

### Generate execution report from Playwright JSON

This expects you to produce a Playwright JSON report (via Playwright JSON reporter).

Command:

npm run gen:execution-report -- --input path/to/report.json --output docs/TEST_EXECUTION_REPORT.md --project "My Project" --build "vX.Y.Z" --env "UAT" --window "2025-12-11 09:10 -> 09:58" --htmlReportUrl "https://..." --ciUrl "https://..." --adoUrl "https://..."

Output is a Markdown report you can attach to sign-off.

### Seed loader example (JSON -> SQL)

Command:

npm run seed:sql -- --input path/to/users.json --output scripts/out/users-insert.sql

This generates SQL INSERT statements as an example; adapt it to your actual schema/DB tool.

## Contributing

- Keep templates consistent and emoji-free.
- Prefer tables for summaries and checklists.
- Avoid tool-specific wording unless necessary.
