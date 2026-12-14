# JWT, Sessions, Cookies and Authorization — Placement Revision Notes

## 1. How Login Persists

```text
Client sends credentials → Server verifies hash → Issues token/session
Client requests protected route → Verify credential → Check permission → Response
```

| Server-side session | Signed JWT |
|---|---|
| Random session ID maps to server state | Token carries claims |
| Can revoke session in store | Revocation needs design beyond signature verification |
| Requires shared store for multiple servers | Verification can be stateless |
| Commonly cookie-based | Cookie or Authorization header |

JWT contains header.payload.signature. Payload is encoded, not encrypted; never include passwords or secrets.

## 2. Issue a JWT

```bash
npm install jsonwebtoken
openssl rand -hex 32
```

Put the generated secret in local .env as JWT_SECRET. Do not commit it. Validate required env values at startup, and use HTTPS for real deployments.

```js
const jwt = require("jsonwebtoken");
function issueToken(user) {
    if (!process.env.JWT_SECRET) throw new Error("Missing JWT secret");
    return jwt.sign({}, process.env.JWT_SECRET, {
        subject: user.id,
        algorithm: "HS256",
        expiresIn: "15m",
        issuer: "expense-api",
        audience: "expense-client"
    });
}
```

In the previous login controller replace the success response with:
res.json({ user: publicUser(user), token: issueToken(user) });

## 3. Authentication Middleware

middleware/auth.js:

```js
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/User");

async function requireAuth(req, res, next) {
    const match = /^Bearer\s+(\S+)$/i.exec(req.get("Authorization") || "");
    if (!match) return res.status(401).json({ msg: "Authentication required" });

    let claims;
    try {
        claims = jwt.verify(match[1], process.env.JWT_SECRET, {
            algorithms: ["HS256"],
            issuer: "expense-api",
            audience: "expense-client"
        });
        if (typeof claims !== "object" ||
            !mongoose.isObjectIdOrHexString(claims.sub)) {
            throw new Error("Invalid subject");
        }
    } catch {
        return res.status(401).json({ msg: "Invalid or expired token" });
    }
    try {
        const user = await User.findById(claims.sub).select("role");
        if (!user) return res.status(401).json({ msg: "Authentication required" });
        req.user = { id: user.id, role: user.role };
        return next();
    } catch (err) { return next(err); }
}
module.exports = requireAuth;
```

Verify signature, expiry, intended issuer and audience. jwt.decode() does not verify authenticity. Looking up the current user also handles deleted users and current role.

## 4. Postman

After login, copy token to Authorization → Bearer Token. Use fake local credentials. Do not publish tokens or secrets in a collection export.

## 5. Authorization — Role and Ownership

```js
function requireRole(role) {
    return (req, res, next) => {
        if (req.user.role !== role) {
            return res.status(403).json({ msg: "Forbidden" });
        }
        next();
    };
}
router.get("/admin", requireAuth, requireRole("admin"), adminHandler);
```

### Resource ownership

```js
const expense = await Expense.findOne({
    _id: req.params.id,
    owner: req.user.id
});
if (!expense) return res.status(404).json({ msg: "Expense not found" });
```

Validate ID first. Apply owner condition to reads, updates, deletes, counts and aggregations. Never trust owner in req.body. A valid token alone does not allow access to another user's expense.

## 6. Cookies and Sessions — Browser Concepts

| Attribute | Purpose |
|---|---|
| HttpOnly | JavaScript cannot read cookie |
| Secure | Cookie sent over HTTPS |
| SameSite | Restricts cross-site sending |
| Max-Age | Expiry duration |

Example for an alternative cookie-based design:

```js
res.cookie("accessToken", token, {
    httpOnly: true, secure: true,
    sameSite: "lax", maxAge: 15 * 60 * 1000
});
```

This requires adapting middleware to read the cookie, CSRF defenses and HTTPS. HttpOnly is not a complete XSS defense. For learning we use bearer tokens in Postman and short-lived in-memory browser tokens; do not mix both transports casually. Server-side sessions require an appropriate session store, not production MemoryStore.

Logout with bearer JWT means removing the token client-side; stolen tokens remain valid until expiry unless a revocation strategy exists. Refresh-token rotation, revocation and recovery are advanced topics.

## 7. Independent Tests

Missing token 401; invalid token 401; expired token 401; valid token success; regular user on admin route 403; user B attempts user A's resource 404; deleted user token 401.

Placement: JWT signature vs encryption? 401 vs 403? Session vs JWT? CSRF vs XSS? Why ownership filter? What happens after logout?

**My mistakes:** Previously confused 400/404/500; authentication and authorization exercises are pending.
Reference: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
