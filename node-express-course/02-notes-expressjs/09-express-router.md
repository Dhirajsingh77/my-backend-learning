# Express Router

## 1. Router

**What:** `express.Router()` creates a modular, mountable routing instance.

**Why:** Group related routes into separate files instead of placing every route in the main application.

**Syntax:** `const router = express.Router();`

**Example:**
```javascript
// routes/books.js
const express = require('express');
const router = express.Router();
router.get('/', (req, res) => res.json([{ id: 1, title: 'JavaScript Basics' }]));
module.exports = router;
```

**My mistakes:** Compared numeric dataset IDs with string `req.params.id`; fixed by converting with `Number()`.

## 2. Mounting a router

**What:** Register a router on the main app with an optional URL prefix.

**Why:** Share a common prefix across related routes.

**Syntax:** `app.use('/api/books', bookRouter);`

**Example:**
```javascript
const express = require('express');
const app = express();
const bookRouter = require('./routes/books');
app.use('/api/books', bookRouter);
app.listen(8000);
```
A router path `/` now matches `/api/books`, and `/:id` matches `/api/books/:id`.

**My mistakes:** None recorded for mounting routers.

## 3. Middleware and Router

**What:** Router-level middleware can be registered with `router.use()` or passed to route callbacks.

**Why:** Apply shared logic to related routes and preserve centralized error handling in the main app.

**Syntax:** `router.use(middleware);`

**Example:**
```javascript
router.use((req, res, next) => {
    console.log(req.method, req.originalUrl);
    next();
});
```
Register JSON parsing before mounted routers and the app's fallback and error handler after them.

**My mistakes:** Calculated the HTTP error status but forgot `res.status(status)` and used an always-true condition instead of `status >= 500` in the main error handler.
