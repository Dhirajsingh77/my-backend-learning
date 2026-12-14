# Express Middleware

## 1. Middleware

**What:** A function that runs during the HTTP request-response cycle and receives `req`, `res` and `next`.

**Why:** Share logic such as logging, parsing and validation between routes.

**Syntax:** `app.use((req, res, next) => { /* work */ next(); });`

**Example:**
```javascript
app.use((req, res, next) => {
    console.log(req.method, req.path);
    next();
});
```

**My mistakes:** Initially encountered `req.method is not a function` while running an older version of the server; restarted to load corrected code. Later used `req.body()` instead of the property `req.body`.

## 2. next()

**What:** Passes control to the next matching middleware or handler. `next()` does not itself send a response or end the current JavaScript function.

**Why:** Continue processing after shared logic finishes.

**Syntax:** `next();` or `return next();` if no subsequent statements should run in the current function.

**Example:**
```javascript
app.use((req, res, next) => {
    req.receivedAt = new Date().toISOString();
    next();
});
app.get('/api/info', (req, res) => {
    res.json({ receivedAt: req.receivedAt });
});
```

**My mistakes:** Initially described a middleware with neither `next()` nor a response as an immediate failure; the request actually remains pending.

## 3. Middleware execution order

**What:** Express processes matching middleware and routes in registration order.

**Why:** Parsers must run before handlers that read parsed data; fallback handlers belong after routes.

**Syntax:** `app.use(middleware); app.get(path, handler);`

**Example:**
```javascript
app.use(express.json());
app.get('/api/info', (req, res) => res.json({ status: 'ok' }));
app.use((req, res) => res.status(404).json({ message: 'Page not found' }));
```

**My mistakes:** Initially expected a logger registered after a response-sending route to execute; verified that it does not. Confused function declaration order with route registration order. Forgot to register `express.json()` before a validation route.

## 4. Ending the request

**What:** Middleware can send a response instead of calling `next()`. If it does neither, the client normally waits until timeout or disconnection.

**Why:** Reject invalid requests or handle fallbacks without executing later handlers.

**Syntax:** `return res.status(400).json({ message: 'Invalid request' });`

**Example:**
```javascript
app.use((req, res, next) => {
    if (req.query.mode === 'invalid') {
        return res.status(400).json({ message: 'Invalid mode' });
    }
    next();
});
```

**My mistakes:** None recorded yet.

## 5. Route-level middleware

**What:** Middleware registered as a callback for a particular route.

**Why:** Apply shared logic only to selected routes.

**Syntax:** `app.get('/about', logger, timer, handler);`

**Example:**
```javascript
app.get('/about', logger, (req, res) => res.send('About page'));
```

**My mistakes:** Registered only `timer` when the assignment required both `logger` and `timer`.

## 6. Validation middleware

**What:** Middleware that checks request data before a route processes it.

**Why:** Keep validation separate from application logic.

**Syntax:** Return an error response on invalid data; otherwise call `next()`.

**Example:**
```javascript
app.use(express.json());
const validateProduct = (req, res, next) => {
    const { name, price } = req.body ?? {};
    if (typeof name !== 'string' || !name.trim() || !Number.isFinite(price) || price <= 0) {
        return res.status(400).json({ message: 'Invalid input' });
    }
    next();
};
```

**My mistakes:** Used `Number.isInteger` for prices and initially accepted zero with `price < 0`. In Postman, selected raw Text instead of JSON, causing an unparsed body.
