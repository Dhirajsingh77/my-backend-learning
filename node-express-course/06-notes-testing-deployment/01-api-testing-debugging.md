# API Testing and Debugging — Placement Revision Notes

## 1. Types of Tests

| Unit | Integration | End-to-end |
|---|---|---|
| Test isolated function | Test routes + middleware + database | Test complete user workflow |

Manual Postman tests are useful for exploration; automated tests prevent regressions.

## 2. Postman Workflow

Set local baseUrl = http://localhost:8000. Register two fictional users, login and save short-lived tokens in local variables. Never export populated secret variables.

| Scenario | Expected |
|---|---|
| Register valid user | 201 |
| Duplicate email | 409 |
| Invalid login | 401 |
| Protected route without token | 401 |
| Create valid expense | 201 |
| Negative or non-integer amount | 400 |
| Get own expense | 200 |
| Get another user's expense | 404 |
| Invalid ObjectId | 400 |
| Pagination limit 101 | 400 |
| Delete own expense | 204 |
| Delete again | 404 |

## 3. Automated Tests with Node Test Runner and Supertest

```bash
npm install --save-dev supertest
```

Separate app.js (exports app without listening) from index.js (connects DB and listens). Test files use a dedicated database, never your normal database.

test/health.test.js:

```js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../app");

test("health endpoint responds", async () => {
    const res = await request(app).get("/health");
    assert.equal(res.status, 200);
    assert.equal(res.body.ok, true);
});
```

Run node --test or set npm test script to node --test.

## 4. Database Integration Test Pattern

```js
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const request = require("supertest");
const app = require("../app");

before(async () => {
    await mongoose.connect("mongodb://127.0.0.1:27017/expense_api_test");
});
after(async () => {
    await mongoose.disconnect();
});
test("unauthenticated expenses rejected", async () => {
    const res = await request(app).get("/api/expenses");
    assert.equal(res.status, 401);
});
```

Set a dedicated test-only JWT secret and other test config before importing app. Use unique test emails per run, or explicit targeted cleanup in a guarded test database. Do not drop a database unless its identity is verified and it is disposable. Tests that create data should also assert database effects and isolate cases.

## 5. Debugging Method

```text
Reproduce → Read exact error → Identify layer → Inspect variables
          → Fix smallest cause → Rerun test → Check regression
```

| Symptom | Likely check |
|---|---|
| ReferenceError | Variable declaration/scope |
| TypeError .filter not a function | Actual data type; missing await |
| CastError | ObjectId or schema field type |
| E11000 | Unique index conflict |
| 404 all routes | URL, mount prefix, route order |
| Old output after edit | Saved file, running process, correct port |
| ECONNREFUSED | mongod status and URI |

## 6. Independent Practice

Write tests for validation, missing token, ownership and pagination. Include a positive and negative test for each core feature. Run the full suite after each change. Record failure messages and fixes.

Placement: Why automated tests? Unit vs integration? Why separate app.listen? Why test database isolation?

**My mistakes to revisit:** Stale server due to npm start instead of npm run dev; missing await, wrong response variable, incorrect status codes. Future testing exercise not assessed.
Reference: https://nodejs.org/api/test.html
