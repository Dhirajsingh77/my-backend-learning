# Independent Capstone — Personal Expense Tracker API

## 1. Goal

Build a complete authenticated backend independently using Node.js, Express, MongoDB and Mongoose. This is a learning project, not a banking system. Use fictional data. The objective is independent implementation, not copying a finished repository.

## 2. Suggested Structure

```text
expense-tracker/
├── app.js
├── index.js
├── config/db.js
├── models/User.js
├── models/Expense.js
├── routes/authRoutes.js
├── routes/expenseRoutes.js
├── controllers/authController.js
├── controllers/expenseController.js
├── middleware/auth.js
├── middleware/errorHandler.js
├── test/
├── public/ (optional)
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

Use consistent casing on Ubuntu and preserve earlier practice projects.

## 3. Data Model

User: name, normalized email (unique index), passwordHash (excluded from normal queries), role default user, timestamps.

Expense: owner ObjectId ref User (required), title nonempty bounded string, amountPaise positive safe integer, category enum (food, travel, education, health, other), date valid date, optional bounded note, timestamps.

Use integer paise to avoid common decimal rounding issues. Example ₹125.50 = 12550 paise. Enforce a reasonable application maximum and validate totals. Store dates consistently (UTC) and document how date boundaries are interpreted.

Suggested index: { owner: 1, date: -1, _id: -1 }. For category filtering, evaluate a suitable compound index with explain().

## 4. API Contract

| Method | Endpoint | Success | Auth |
|---|---|---|---|
| POST | /api/auth/register | 201 | No |
| POST | /api/auth/login | 200 | No |
| GET | /api/expenses | 200 | Yes |
| POST | /api/expenses | 201 | Yes |
| GET | /api/expenses/summary | 200 | Yes |
| GET | /api/expenses/:id | 200 | Yes |
| PATCH | /api/expenses/:id | 200 | Yes |
| DELETE | /api/expenses/:id | 204 | Yes |
| GET | /health | 200 | No |

Register /summary before /:id so it is not treated as an ID.

List filters: category, startDate, endDate (exclusive), minAmount, maxAmount, search, sort, page, limit. Defaults page 1, limit 5; maximum 100. Validate all values and reject invalid ranges.

Example creation:
```json
{ "title": "Lunch", "amountPaise": 12550, "category": "food", "date": "2026-12-15T12:00:00.000Z" }
```

Never accept owner from client. Derive it from req.user.id on create and include it in every expense query. Do not expose password hashes. Return 404 for missing/other-owner records, 400 invalid input, 401 invalid auth, 409 duplicate email, generic 500 errors.

### Summary

Return total expense amount and category breakdown for the authenticated user and validated date range. Use aggregation match → group → sort; convert owner to ObjectId explicitly. Example:
```json
{ "totalPaise": 17550, "categories": [{ "category": "food", "totalPaise": 12550 }, { "category": "travel", "totalPaise": 5000 }] }
```

## 5. Milestones and Definition of Done

| Stage | Deliverable |
|---|---|
| A | Server connects, health route, models and validation |
| B | Register/login, hashed passwords, JWT middleware |
| C | Owned expense CRUD and status codes |
| D | Search/filter/sort/page and summary |
| E | Negative tests and security review |
| F | README, Git hygiene, optional UI/deployment |

Complete one milestone independently before proceeding. Use notes and official docs, but try 15 minutes of self-debugging before requesting help.

## 6. Acceptance Tests

Register two users; duplicate registration 409; wrong password 401; missing token 401; user A creates expense 201; user A gets it 200; user B gets/patches/deletes it 404; invalid amount/date/category 400; invalid ID 400; list/count/summary exclude user B data; combined filters correct; second page bounded; delete 204; repeated delete 404; restart server and verify persistence; no secrets or hashes in responses.

## 7. Self-Evaluation Rubric

| Criterion | Points |
|---|---:|
| Architecture and connection | 10 |
| Correct CRUD and status codes | 20 |
| Authentication and password safety | 15 |
| Ownership and authorization | 20 |
| Validation, search and pagination | 15 |
| Tests and debugging | 10 |
| README, Git and security hygiene | 10 |
| Total | 100 |

Target 80+ without relying on a complete copied solution. Authorization bypass or exposed credentials block completion regardless of numeric score.

## 8. Portfolio and Interview

Explain why MongoDB, how auth works, why owner filtering matters, how indexes help, what you tested, what remains limited and what you would improve. Never label an untested exercise production-ready.

**My mistakes:** Record after completing the project. Existing recurring issues: missing await, wrong variable in response, incomplete requirements and numeric query conversion.
