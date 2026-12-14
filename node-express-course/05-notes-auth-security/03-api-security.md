# Backend API Security — Placement Revision Notes

## 1. Defense in Depth

Security is not a single package. Validate input, authenticate, authorize, limit abuse, protect secrets and log safely at every layer.

## 2. Basic Express Hardening

```bash
npm install helmet cors express-rate-limit
```

```js
const helmet = require("helmet");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");

app.use(helmet());
app.use(express.json({ limit: "100kb" }));

// Only needed for a separately hosted frontend:
app.use(cors({ origin: "http://localhost:5173" }));

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false
});
app.post("/api/auth/login", loginLimiter, login);
```

Set middleware before routes; deploy CORS with your real allowed origin. For multiple instances use a shared rate-limit store. Configure trust proxy only according to the host's actual proxy chain. CORS is a browser policy, not authentication. Postman is not blocked by browser CORS.

## 3. Input Validation and NoSQL Injection

Bad:
```js
await User.findOne(req.body);
await Expense.find(req.query);
```

Good:
```js
if (typeof req.body?.email !== "string") {
    return res.status(400).json({ msg: "Invalid email" });
}
const user = await User.findOne({ email: req.body.email.trim().toLowerCase() });
```

Build allowlisted filters and update fields. Reject objects/arrays when strings or numbers are expected. Never accept arbitrary update operators from clients. Limit regex length and escape literal text.

## 4. Broken Access Control

For an owned expense:
```js
await Expense.findOneAndDelete({
    _id: validatedId,
    owner: req.user.id
});
```

Validate validatedId before querying. Do not fetch by ID alone. Never allow changes to owner or role through ordinary PATCH routes.

## 5. XSS and CSRF

| Risk | Mitigation |
|---|---|
| XSS: untrusted script runs in browser | Escape output; textContent; CSP; avoid untrusted innerHTML |
| CSRF: browser automatically sends credentials with unwanted request | CSRF tokens/origin verification and appropriate SameSite cookie policy |
| Password guessing | Rate limits, safe password hashing, monitoring |
| Secret leakage | .env ignored, platform secret store, rotate exposed credentials |

HTTPS protects data in transit. Do not store real passwords or JWTs in GitHub notes, screenshots or exported Postman collections.

## 6. Error Handling and Logging

Log server failures, but redact authorization headers, passwords, connection strings and personal data. Send generic 5xx responses. Use proper status codes for invalid inputs, auth failures and rate limits (429).

## 7. Dependency and Database Security

```bash
npm audit
npm outdated
```

Review fixes and run tests after upgrades; do not blindly run force updates. Commit package-lock.json, exclude node_modules. Keep the local database bound to loopback, never expose an unauthenticated MongoDB port. Production needs authenticated least-privilege database users, TLS and backups.

## 8. Practice Checklist

- Send malformed JSON and oversized body: reject safely.
- Try invalid field types and unexpected update fields: 400.
- Try accessing another user's record with your own token: no access.
- Verify login rate limiting using only your local test account.
- Check that responses and logs never expose secrets.
- Review .gitignore and staged files before pushing.

Placement: What does Helmet do? Why is CORS not authorization? Difference between CSRF and XSS? Why allowlist fields? How does rate limiting work?

**My mistakes:** Future security assessment pending. Earlier error-handler ternary exposed internal details; keep it on revision list.

References: https://expressjs.com/en/advanced/best-practice-security/ ; https://cheatsheetseries.owasp.org/
