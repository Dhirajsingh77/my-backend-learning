# Authentication, Password Hashing and Login — Placement Revision Notes

## 1. Authentication vs Authorization

| Authentication | Authorization |
|---|---|
| Who are you? | What may you access? |
| Login / verify identity | Check role or ownership |
| Missing/invalid credentials: 401 | Access refused: 403 (or 404 to hide resource) |

## 2. Hashing vs Encryption

A password hash is a one-way verification value. Encryption is reversible with a key. Never store plaintext passwords, log passwords or return password hashes to clients.

For new production systems prefer Argon2id (or scrypt when appropriate); bcrypt is included here because it is widely encountered in Node tutorials. Enforce its 72-byte input limit; cost 12 is a learning starting point, benchmark for your server.

```bash
npm install bcryptjs
```

```js
const bcrypt = require("bcryptjs");
const hash = await bcrypt.hash(password, 12);
const correct = await bcrypt.compare(password, hash);
```

Use inside async functions. A salt makes identical passwords generate different hashes.

## 3. User Model

models/User.js:

```js
const mongoose = require("mongoose");
const schema = new mongoose.Schema({
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, unique: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["user", "admin"], default: "user" }
}, { timestamps: true });
module.exports = mongoose.model("User", schema);
```

Ensure the unique email index exists before accepting registrations (manage indexes explicitly in production). select:false is defense in depth; always return an explicit safe response object.

## 4. Registration

```js
const bcrypt = require("bcryptjs");
const User = require("../models/User");

function publicUser(u) {
    return { id: u.id, name: u.name, email: u.email, role: u.role };
}

async function register(req, res, next) {
    try {
        const { name, email, password } = req.body ?? {};
        if (typeof name !== "string" || !name.trim() ||
            name.trim().length > 100 ||
            typeof email !== "string" || email.length > 254 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
            typeof password !== "string" || password.length < 15 ||
            Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).json({ msg: "Invalid registration" });
        }
        const passwordHash = await bcrypt.hash(password, 12);
        const user = await User.create({
            name: name.trim(), email: email.trim().toLowerCase(), passwordHash
        });
        res.status(201).json(publicUser(user));
    } catch (err) { next(err); }
}
```

Do not accept role from the public registration body. Handle duplicate key error 11000 as a conflict in the error handler; a preliminary findOne is not sufficient against concurrent requests. Production applications also need email verification and account-recovery design; this is a learning example.

## 5. Login Verification

```js
async function login(req, res, next) {
    try {
        const { email, password } = req.body ?? {};
        if (typeof email !== "string" || email.length > 254 ||
            typeof password !== "string" ||
            Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).json({ msg: "Invalid login" });
        }
        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+passwordHash");
        if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
            return res.status(401).json({ msg: "Invalid credentials" });
        }
        // Learning step only: issue a session/token in next lesson.
        res.json({ user: publicUser(user) });
    } catch (err) { next(err); }
}
module.exports = { register, login };
```

This verifies credentials but does not yet authenticate future requests. The next lesson adds JWT. Rate-limit login; production systems should also mitigate timing-based account enumeration.

## 6. Practice

Register a fictional user, inspect hashed password in local mongosh, confirm no hash in HTTP response, try duplicate email and incorrect password. Test a body containing role:admin and ensure the registered role remains user.

Interview: hashing vs encryption? salt vs cost? Why unique index? Why never trust client role? What does select:false do?

**My mistakes:** Future assignment not assessed. Do not label predicted mistakes as actual ones.

Reference: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
