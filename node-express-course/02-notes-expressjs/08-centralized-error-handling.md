# Express Centralized Error Handling

## 1. Error-handling middleware

**What:** Middleware with four parameters `(err, req, res, next)` that handles forwarded errors.

**Why:** Centralize error responses and avoid repeating response formatting.

**Syntax:** `app.use((err, req, res, next) => { ... });` after normal routes.

**Example:**
```javascript
app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status || 500;
    res.status(status).json({ message: status >= 500 ? 'Internal server error' : err.message });
});
```

**My mistakes:** Used `res.status(err.status)` without a fallback for errors that have no status. Corrected to default to 500.

## 2. next(err)

**What:** Forwards an error to the next matching error-handling middleware, skipping normal handlers.

**Why:** Let one handler format the error response.

**Syntax:** `return next(error);`

**Example:**
```javascript
const error = new Error('Item not found');
error.status = 404;
return next(error);
```

**My mistakes:** Initially expected normal middleware to execute after an error response; learned that `next(err)` skips normal handlers. Omitted the `next` callback parameter in a route that called it, and forgot to assign status 400 to validation errors.

## 3. Synchronous and asynchronous errors

**What:** Express catches synchronous throws inside handlers. Express 5 also forwards rejected promises returned by handlers to error middleware.

**Why:** Handle unexpected failures without repeating response logic.

**Syntax:** `throw new Error('Unexpected failure');` or `return next(err);` from a catch block.

**Example:**
```javascript
app.get('/example', (req, res) => {
    throw new Error('Example failure');
});
```

**My mistakes:** None recorded for throwing synchronous errors.

## 4. 404 fallback

**What:** A normal middleware that runs after unmatched routes and forwards a not-found error.

**Why:** Return a consistent JSON response when no route matches.

**Syntax:** `app.use((req, res, next) => { ... });` before error middleware.

**Example:**
```javascript
app.use((req, res, next) => {
    const err = new Error('Page not found');
    err.status = 404;
    next(err);
});
```

**My mistakes:** Used a GET-only wildcard with no `next` parameter and status 400; replaced it with a final normal middleware forwarding status 404.
