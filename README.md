# AI Workflow Reliability Lab

An assistant-assisted engineering portfolio prototype for Stepan Zuev. It demonstrates a policy-controlled, deterministic business-intake workflow using synthetic records. It is not a commercial deployment, an AI model benchmark, a production certification, or evidence of client work.

## Run

Open `index.html` in a modern browser with JavaScript enabled; no installation or networking required.
Run independent verification against the exact embedded engine:

```sh
node verify.cjs
```

## Walkthrough

- Load six example records: five canonical IDs after duplicate removal, two valid records pending approval, two invalid records and one above the per-action fee cap.
- Run the timeout scenario. Expected: one simulated action, $55 reserved, $0 confirmed spend, $45 available, system paused.
- Resume must be blocked until the operator reconciles the mock outcome.
- Confirm success and resume. Expected: one attempt, $55 confirmed spend, no reserve, $45 available.
- Alternatively confirm the action was absent. The reserve releases; a fresh approval is required for any new attempt.
- Run all 14 deterministic verification cases and export an audit JSON snapshot. Snapshot storage is browser-local and optional.

## Design / boundaries

The demo uses plain HTML, CSS and JavaScript. The fixtures use fictional example.test email addresses, no secrets, accounts, keys, client records or network integrations. Fees are simulated; no money is moved. The HTML consumes only synthetic input and is not intended for production data. Unknown amounts remain unknown; they cannot be approved. Approvals and budget are checked before simulated execution. A timeout preserves reservation and disables retry until reconciliation.

This implementation is single-tab and in-memory, not a concurrency-safe database or a real external connector. Local browser storage is optional and unencrypted; only synthetic fixtures should be saved. A production version would need account-scoped transactions, idempotent intent records, durable immutable audit events, verified provider evidence, least-privilege RBAC, secret management and data-retention controls.

## Test evidence

14 deterministic engine assertions passed in Node.js in an isolated environment. A previous live Chromium UI check could not run because the browser executable was missing; responsive styling is implemented but a live mobile browser check is not claimed. No assertions measure the accuracy or latency of an AI model.

## What to review

In the HTML source, see the embedded `engine` script for policy and state transitions; the second script binds the UI. The verifier reads the exact embedded implementation, avoiding a separate test copy. The optional GitHub Actions workflow runs Node verification on pushes and pull requests.

