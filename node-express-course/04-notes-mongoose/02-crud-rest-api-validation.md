# Mongoose CRUD, REST API and Validation — Placement Revision Notes

## 1. Replace JSON Storage with Models

```text
Request → Express Router → Controller → Mongoose Model → MongoDB
```

| Old approach | Mongoose |
|---|---|
| await getBooks() | await Book.find() |
| find array by numeric id | await Book.findById(id) |
| push + saveBooks | await Book.create(data) |
| filter + rewrite file | await Book.findByIdAndDelete(id) |

Model queries are awaitable; remember to invoke methods and await them. ObjectIds replace our numeric ID system.

## 2. Route Setup

routes/bookRoutes.js (controller exports must match):

```js
const router = require("express").Router();
const c = require("../controllers/bookController");

router.get("/", c.list);
router.get("/:id", c.getOne);
router.post("/", c.create);
router.patch("/:id", c.update);
router.delete("/:id", c.remove);

module.exports = router;
```

Mount app.use("/api/books", require("./routes/bookRoutes")) after express.json() and before 404/error middleware.

## 3. CRUD Controller Reference

controllers/bookController.js:

```js
const mongoose = require("mongoose");
const Book = require("../models/Book");

function fail(status, message) {
    return Object.assign(new Error(message), { status });
}

function validId(id) {
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw fail(400, "Invalid book ID");
    }
}

function bookInput(body, partial = false) {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        throw fail(400, "Invalid body");
    }
    const out = {};
    for (const key of Object.keys(body)) {
        if (!["title", "price", "available"].includes(key)) {
            throw fail(400, "Unknown field");
        }
    }
    if (!partial || "title" in body) {
        if (typeof body.title !== "string" ||
            !body.title.trim() || body.title.trim().length > 200) {
            throw fail(400, "Invalid title");
        }
        out.title = body.title.trim();
    }
    if (!partial || "price" in body) {
        if (!Number.isFinite(body.price) || body.price < 0.01) {
            throw fail(400, "Invalid price");
        }
        out.price = body.price;
    }
    if ("available" in body) {
        if (typeof body.available !== "boolean") {
            throw fail(400, "Invalid availability");
        }
        out.available = body.available;
    }
    if (partial && !Object.keys(out).length) throw fail(400, "Empty update");
    return out;
}

exports.list = async (req, res, next) => {
    try {
        res.json(await Book.find().sort({ _id: 1 }).limit(100));
    } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
    try {
        validId(req.params.id);
        const book = await Book.findById(req.params.id);
        if (!book) throw fail(404, "Book not found");
        res.json(book);
    } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
    try {
        const book = await Book.create(bookInput(req.body));
        res.status(201).json(book);
    } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
    try {
        validId(req.params.id);
        const changes = bookInput(req.body, true);
        const book = await Book.findByIdAndUpdate(
            req.params.id, { $set: changes },
            { returnDocument: "after", runValidators: true }
        );
        if (!book) throw fail(404, "Book not found");
        res.json(book);
    } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
    try {
        validId(req.params.id);
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) throw fail(404, "Book not found");
        res.status(204).end();
    } catch (err) { next(err); }
};
```

This lesson implements PATCH, not PUT replacement. Implement PUT separately if the API needs it. List pagination follows in the next file.

---

## 4. Schema Validation vs Request Validation

Schema options include required, min, max, enum, minlength, maxlength and custom validate. Mongoose can cast types, so validate raw HTTP values separately. A unique index is not a validator; duplicates cause MongoDB error code 11000. Update validators are not enabled by default; enable runValidators, noting they validate updated paths and have limitations. Document save() provides full document validation and save middleware.

## 5. Centralized Errors

After all routes:

```js
app.use((req, res) => res.status(404).json({ msg: "Route not found" }));
app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    let status = Number.isInteger(err.status) && err.status >= 400 &&
        err.status <= 599 ? err.status : 500;
    if (err.name === "ValidationError" || err.name === "CastError") status = 400;
    if (err.code === 11000) status = 409;
    if (status >= 500) console.error(err);
    res.status(status).json({
        msg: status >= 500 ? "Internal server error" :
             status === 409 ? "Resource conflict" :
             status === 400 ? "Invalid request" : err.message
    });
});
```

Application-generated 4xx messages should be safe to reveal.

## 6. Postman Practice

| Request | Expect |
|---|---|
| POST valid title/price | 201 and new _id |
| POST negative/string price | 400 |
| GET invalid ID | 400 |
| GET valid but missing ID | 404 |
| PATCH price only | 200, title unchanged |
| PATCH unknown field | 400 |
| DELETE existing ID | 204, no body |
| DELETE again | 404 |

Write your own controllers before comparing with the reference.

## 7. Interview Questions

- Why use request validation in addition to schema validation?
- Why check ObjectId format before querying?
- What does runValidators do?
- Difference between save() and findByIdAndUpdate()?
- Why return 204 without JSON?

**My mistakes:** Earlier JSON API had missing await, wrong return variable and reversed error-message ternary. New Mongoose assignment pending.

References: https://mongoosejs.com/docs/validation.html ; https://mongoosejs.com/docs/tutorials/findoneandupdate.html
