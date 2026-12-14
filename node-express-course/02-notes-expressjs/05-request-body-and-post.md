# Express.js Request Body and POST

## 1. Request body (`req.body`)

**What:** Data supplied in an HTTP request body, available after appropriate parsing middleware.

**Why:** Receive submitted data, such as a new resource or updated fields.

**Syntax:** `const { name, age } = req.body ?? {};`

**Example:**
```javascript
// With JSON parsing middleware registered first
server.post('/users', (req, res) => {
    const { name } = req.body ?? {};
    if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({ message: 'Invalid name' });
    }
    res.json({ name });
});
```

**My mistakes:**
- Initially destructured `req.body` without a fallback for missing input.

## 2. JSON middleware (`express.json()`)

**What:** Built-in middleware that parses incoming JSON request bodies when the content type matches.

**Why:** Make parsed JSON accessible via `req.body`; without parsing it may be undefined.

**Syntax:** `server.use(express.json());`

**Example:**
```javascript
const express = require('express');
const server = express();
server.use(express.json()); // Before routes that read req.body
```

**My mistakes:** None recorded yet.

## 3. POST requests

**What:** HTTP method commonly used to submit data or create a resource.

**Why:** Allow clients to add data to the backend.

**Syntax:** `server.post('/users', (req, res) => {...});`

**Example:**
```javascript
const users = [];
server.post('/users', (req, res) => {
    const { name } = req.body ?? {};
    if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({ message: 'Invalid name' });
    }
    const user = { id: users.length + 1, name: name.trim() };
    users.push(user);
    res.status(201).json(user);
});
```

**My mistakes:**
- Used nonexistent `isempty()` and quoted variable names as literal strings.
- Used `&&` rather than `||` to reject invalid input; called `.trim()` on potentially non-string values and checked the wrong variable for category.
- Used array length instead of the required maximum ID plus one; misplaced parentheses and did not use the computed ID.
- Returned the entire collection instead of the newly created object.

## 4. Testing JSON POST with curl

**What:** Send a JSON request using the terminal.

**Why:** Test APIs without a frontend.

**Syntax:** `curl -i -X POST URL -H 'Content-Type: application/json' -d 'JSON'`

**Example:**
```bash
curl -i -X POST http://localhost:7000/users \
  -H 'Content-Type: application/json' \
  -d '{"name":"Aman"}'
```

**My mistakes:** None recorded yet.
