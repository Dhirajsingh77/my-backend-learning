# Express.js Route and Query Parameters

## 1. Route parameters (`req.params`)

**What:** Named dynamic segments of a route path, exposed on `req.params` as strings.

**Why:** Identify a particular resource, such as a product by ID.

**Syntax:** `app.get('/products/:id', handler);`

**Example:**
```javascript
app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json(product);
});
```

**My mistakes:**
- Removed the previously correct `/:id` endpoint while adding query filtering.
- Put query filtering on `/api/products/:id` instead of `/api/products`.

## 2. Query parameters (`req.query`)

**What:** Values supplied after `?` in a URL; separate multiple fields with `&`. Simple query values are strings, missing fields are undefined, and repeated values can be arrays.

**Why:** Filter, search, sort or paginate a collection.

**Syntax:** `req.query.key`

**Example:**
```javascript
// GET /products?maxPrice=2000
app.get('/products', (req, res) => {
    const { maxPrice } = req.query;
    if (maxPrice === undefined) return res.json(products);
    if (typeof maxPrice !== 'string' || !maxPrice.trim() || !Number.isFinite(Number(maxPrice))) {
        return res.status(400).json({ message: 'Invalid maxPrice' });
    }
    res.json(products.filter(p => p.price <= Number(maxPrice)));
});
```

**My mistakes:**
- Used `app` after declaring `server`.
- Declared duplicate GET routes for the same path; the first response prevented the second handler from running.
- Tried to send multiple responses for one request.
- Used `p.maxPrice` instead of `p.price` and initially compared prices with equality instead of `<=`.
- Fixed combined filtering by reassigning `result = result.filter(...)` for each provided parameter and responding once.

## 3. Parameter validation

**What:** Check untrusted request values before using them.

**Why:** Distinguish malformed inputs (400) from missing resources (404).

**Syntax:** `Number.isInteger(Number(value))` for numeric IDs, plus range checks.

**Example:**
```javascript
const id = Number(req.params.id);
if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: 'Invalid ID' });
}
```

**My mistakes:** None recorded yet.
