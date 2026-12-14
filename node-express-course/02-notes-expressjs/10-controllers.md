# Express Controllers

## 1. Controller functions

**What:** Named request handlers kept separately from route definitions.

**Why:** Keep routes concise and separate request processing from endpoint registration.

**Syntax:** `router.get('/', getBooks);`

**Example:**
```javascript
// controllers/bookController.js
const books = [{ id: 1, title: 'JavaScript Basics' }];
const getBooks = (req, res) => res.json(books);
module.exports = { getBooks };
```

**My mistakes:** None recorded in the example-based controller refactor; independent assessment pending.

## 2. Importing controllers

**What:** Import exported handlers into a router and pass them as function references.

**Why:** Make each route's responsibility clear.

**Syntax:** `const { getBooks } = require('../controllers/bookController');`

**Example:**
```javascript
const router = require('express').Router();
const { getBooks } = require('../controllers/bookController');
router.get('/', getBooks);
module.exports = router;
```

**My mistakes:** None recorded yet.
