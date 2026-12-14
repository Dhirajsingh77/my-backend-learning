# Backend Study Index — Independent Learning Roadmap

This is the continuation of the Node.js + Express winter learning program. Materials are free to read in this repository. The remaining lessons are prepared in advance; reading a file is not the same as mastering it.

## Where I Stopped — December 15, 2026

Node fundamentals and Express CRUD/router/controllers/JSON persistence covered with guided practice. REST conventions assessment 7/10. Search/filter/sort/pagination correction 8/10 by code inspection; full tests not independently confirmed. MongoDB installed successfully on Ubuntu; CRUD practical completed, with wrong database and deprecated update() noted. **Current task: complete the nine query-operator exercises in the second MongoDB note.**

## Study in This Order

| Order | Lesson | Status at handoff |
|---|---|---|
| 1 | [MongoDB fundamentals](03-notes-mongodb/01-mongodb-fundamentals.md) | Covered |
| 2 | [CRUD and query operators](03-notes-mongodb/02-crud-and-query-operators.md) | Query assignment pending |
| 3 | [Indexes, modeling, aggregation](03-notes-mongodb/03-indexes-data-modeling-aggregation.md) | Upcoming |
| 4 | [Mongoose connection/schema/model](04-notes-mongoose/01-connection-schema-model.md) | Upcoming |
| 5 | [Mongoose CRUD and validation](04-notes-mongoose/02-crud-rest-api-validation.md) | Upcoming |
| 6 | [Queries, references and hooks](04-notes-mongoose/03-querying-relationships-hooks.md) | Upcoming |
| 7 | [Registration and login](05-notes-auth-security/01-passwords-registration-login.md) | Upcoming |
| 8 | [JWT, cookies, authorization](05-notes-auth-security/02-jwt-cookies-authorization.md) | Upcoming |
| 9 | [API security](05-notes-auth-security/03-api-security.md) | Upcoming |
| 10 | [Testing and debugging](06-notes-testing-deployment/01-api-testing-debugging.md) | Upcoming |
| 11 | [Frontend integration](06-notes-testing-deployment/02-frontend-integration.md) | Upcoming |
| 12 | [Deployment and Git hygiene](06-notes-testing-deployment/03-deployment-git-production.md) | Upcoming |
| 13 | [Independent expense tracker capstone](07-final-project/01-expense-tracker-project-spec.md) | Upcoming |

## How to Continue Without Plus

Study one note, write its examples yourself, run them, do the independent assignment before reading a reference solution, record mistakes, then answer interview questions without notes. Review after 1, 3 and 7 days. Use official docs and a free assistant for targeted debugging when needed.

Suggested daily split: 1–2 hours theory/guided examples, 2–3 hours independent coding, 30–60 minutes recall/review. Adjust to actual availability. Resume DSA from December 18 as previously planned. Aim for a tested independent project by the end of the winter program (January 12); do not rush all topics before subscription expiry at the cost of understanding.

## Priority Before December 17

Finish query operators, indexes and MongoDB modeling; then Mongoose connection, CRUD, validation, authentication and ownership if time permits. Security, tests, final project and deployment can continue after that. Do not mark a lesson finished merely because notes are present.

## My Known Weak Areas

- Calling a function vs referring to it; missing await.
- Tracking which variable contains the final result.
- Converting and validating query strings.
- Error status codes and ternary branch ordering.
- Resource-oriented REST endpoint names and idempotency.
- Checking active database before shell writes.
- Verifying every assignment requirement before submission.

## Copyable Mentor Handoff

I am learning backend development with CommonJS Node.js, Express and MongoDB on Ubuntu. My goal is a summer 2027 internship. Follow BACKEND-STUDY-INDEX.md in my repository. Give one concept at a time with what/why/syntax/examples/output, then an independent task. Review my actual code and tests, give a hint first, permit one correction attempt, then explain a worked solution if needed. Do not claim mastery without independent evidence. Maintain a mistake log based on real submissions. Avoid expensive courses; prefer official documentation and free tools. Help me build the Expense Tracker capstone independently.

## References

Node.js: https://nodejs.org/en/learn
Express: https://expressjs.com/
MongoDB: https://www.mongodb.com/docs/
Mongoose: https://mongoosejs.com/docs/
OWASP: https://cheatsheetseries.owasp.org/
